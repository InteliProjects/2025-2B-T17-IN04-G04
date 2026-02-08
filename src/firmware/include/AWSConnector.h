#ifndef AWS_CONNECTOR_H
#define AWS_CONNECTOR_H

#include <Arduino.h>
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <HTTPUpdate.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <mbedtls/md.h>
#include <time.h>

/**
 * @brief Classe para gerenciar conexão WiFi e MQTT com AWS IoT Core
 * 
 * Esta classe encapsula toda a lógica de conexão com a nuvem,
 * utilizando certificados X.509 para autenticação segura.
 * Conecta apenas quando necessário.
 * 
 * Fluxo OTA:
 * 1. ESP se inscreve em termosense/{signature}/ota ao conectar
 * 2. Dashboard publica OTA com retained=true quando há update
 * 3. ESP recebe a retained message e verifica versão
 * 4. Se versão diferente, baixa e aplica firmware
 */
class AWSConnector {
private:
    WiFiClientSecure* _wifiClient;
    PubSubClient* _mqttClient;
    
    const char* _ssid;
    const char* _password;
    const char* _broker;
    const int _port;
    const char* _deviceId;
    const char* _caCert;
    const char* _clientCert;
    const char* _privateKey;
    const char* _currentFirmwareVersion;
    
    // AWS S3 credentials for OTA
    const char* _s3AccessKey;
    const char* _s3SecretKey;
    const char* _s3Region;
    
    int* _connectivityErrorLed;
    
    bool _lastConnectionFailed;
    
    // Flags para OTA via tópico MQTT
    static bool _otaMessageReceived;
    static bool _otaPending;
    static String _otaUrl;
    static String _otaVersion;
    
    static constexpr int MAX_CONNECT_ATTEMPTS = 5;
    static constexpr unsigned long WIFI_CONNECT_TIMEOUT_MS = 15000;
    static constexpr unsigned long MQTT_CONNECT_DELAY_MS = 2000;
    static constexpr unsigned long OTA_WAIT_TIMEOUT_MS = 3000;

    /**
     * @brief Converte bytes para string hexadecimal
     */
    static String bytesToHex(const uint8_t* data, size_t len) {
        String hex = "";
        for (size_t i = 0; i < len; i++) {
            if (data[i] < 0x10) hex += "0";
            hex += String(data[i], HEX);
        }
        return hex;
    }
    
    /**
     * @brief Calcula HMAC-SHA256
     */
    static void hmacSha256(const uint8_t* key, size_t keyLen, const char* data, uint8_t* output) {
        mbedtls_md_context_t ctx;
        mbedtls_md_init(&ctx);
        mbedtls_md_setup(&ctx, mbedtls_md_info_from_type(MBEDTLS_MD_SHA256), 1);
        mbedtls_md_hmac_starts(&ctx, key, keyLen);
        mbedtls_md_hmac_update(&ctx, (const unsigned char*)data, strlen(data));
        mbedtls_md_hmac_finish(&ctx, output);
        mbedtls_md_free(&ctx);
    }
    
    /**
     * @brief Calcula SHA256
     */
    static String sha256(const String& data) {
        uint8_t hash[32];
        mbedtls_md_context_t ctx;
        mbedtls_md_init(&ctx);
        mbedtls_md_setup(&ctx, mbedtls_md_info_from_type(MBEDTLS_MD_SHA256), 0);
        mbedtls_md_starts(&ctx);
        mbedtls_md_update(&ctx, (const unsigned char*)data.c_str(), data.length());
        mbedtls_md_finish(&ctx, hash);
        mbedtls_md_free(&ctx);
        return bytesToHex(hash, 32);
    }
    
    /**
     * @brief URL encode para AWS Signature
     */
    static String urlEncode(const String& str) {
        String encoded = "";
        for (size_t i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (isalnum(c) || c == '-' || c == '_' || c == '.' || c == '~') {
                encoded += c;
            } else {
                char buf[4];
                sprintf(buf, "%%%02X", (unsigned char)c);
                encoded += buf;
            }
        }
        return encoded;
    }
    
    /**
     * @brief Gera URL pré-assinada para S3 (AWS Signature v4)
     * 
     * @param s3Url URL original do S3 (https://bucket.s3.region.amazonaws.com/key)
     * @param expiresIn Tempo de validade em segundos (default: 3600)
     * @return URL pré-assinada
     */
    String generatePresignedUrl(const String& s3Url, int expiresIn = 3600) {
        // Parse S3 URL
        // Formato esperado: https://bucket.s3.region.amazonaws.com/path/to/file.bin
        // ou: https://bucket.s3.amazonaws.com/path/to/file.bin (us-east-1)
        
        String url = s3Url;
        url.replace("https://", "");
        
        int firstSlash = url.indexOf('/');
        String host = url.substring(0, firstSlash);
        String path = url.substring(firstSlash);
        
        // Extrai bucket do host
        String bucket;
        String region = String(_s3Region);
        
        if (host.indexOf(".s3.") > 0) {
            bucket = host.substring(0, host.indexOf(".s3."));
        } else if (host.indexOf(".s3-") > 0) {
            bucket = host.substring(0, host.indexOf(".s3-"));
        } else {
            bucket = host.substring(0, host.indexOf("."));
        }
        
        // Obtém timestamp atual
        time_t now;
        time(&now);
        struct tm timeinfo;
        gmtime_r(&now, &timeinfo);
        
        char amzDate[17];
        char dateStamp[9];
        strftime(amzDate, sizeof(amzDate), "%Y%m%dT%H%M%SZ", &timeinfo);
        strftime(dateStamp, sizeof(dateStamp), "%Y%m%d", &timeinfo);
        
        // Credencial scope
        String credentialScope = String(dateStamp) + "/" + region + "/s3/aws4_request";
        String credential = String(_s3AccessKey) + "/" + credentialScope;
        
        // Query string canônica (em ordem alfabética)
        String queryString = "X-Amz-Algorithm=AWS4-HMAC-SHA256";
        queryString += "&X-Amz-Credential=" + urlEncode(credential);
        queryString += "&X-Amz-Date=" + String(amzDate);
        queryString += "&X-Amz-Expires=" + String(expiresIn);
        queryString += "&X-Amz-SignedHeaders=host";
        
        // Request canônico
        String canonicalRequest = "GET\n";
        canonicalRequest += path + "\n";
        canonicalRequest += queryString + "\n";
        canonicalRequest += "host:" + host + "\n";
        canonicalRequest += "\n";  // Headers terminam com linha vazia
        canonicalRequest += "host\n";
        canonicalRequest += "UNSIGNED-PAYLOAD";
        
        // String to sign
        String hashedRequest = sha256(canonicalRequest);
        String stringToSign = "AWS4-HMAC-SHA256\n";
        stringToSign += String(amzDate) + "\n";
        stringToSign += credentialScope + "\n";
        stringToSign += hashedRequest;
        
        // Calcula a signing key
        uint8_t kDate[32], kRegion[32], kService[32], kSigning[32];
        String kSecret = "AWS4" + String(_s3SecretKey);
        
        hmacSha256((uint8_t*)kSecret.c_str(), kSecret.length(), dateStamp, kDate);
        hmacSha256(kDate, 32, region.c_str(), kRegion);
        hmacSha256(kRegion, 32, "s3", kService);
        hmacSha256(kService, 32, "aws4_request", kSigning);
        
        // Calcula a assinatura
        uint8_t signature[32];
        hmacSha256(kSigning, 32, stringToSign.c_str(), signature);
        String signatureHex = bytesToHex(signature, 32);
        
        // Monta URL final
        String presignedUrl = "https://" + host + path;
        presignedUrl += "?" + queryString;
        presignedUrl += "&X-Amz-Signature=" + signatureHex;
        
        Serial.println(F("[S3] URL pré-assinada gerada"));
        
        return presignedUrl;
    }

    /**
     * @brief Callback estático para mensagens MQTT recebidas
     * 
     * Processa mensagens do tópico OTA dedicado (termosense/{sig}/ota)
     * Formato esperado: {"firmware_version": "2.0.0", "firmware_url": "https://..."}
     */
    static void mqttCallback(char* topic, byte* payload, unsigned int length) {
        Serial.print(F("[MQTT] Mensagem recebida em: "));
        Serial.println(topic);
        
        // Converte payload para string
        char message[length + 1];
        memcpy(message, payload, length);
        message[length] = '\0';
        
        // Verifica se é o tópico de OTA
        if (strstr(topic, "/ota") != nullptr) {
            Serial.println(F("[OTA] Processando mensagem de atualização..."));
            
            // Payload vazio significa que não há OTA pendente
            if (length == 0 || strcmp(message, "{}") == 0) {
                Serial.println(F("[OTA] Nenhuma atualização pendente"));
                _otaMessageReceived = true;
                _otaPending = false;
                return;
            }
            
            JsonDocument doc;
            DeserializationError error = deserializeJson(doc, message);
            
            if (error) {
                Serial.print(F("[OTA] Erro ao parsear JSON: "));
                Serial.println(error.c_str());
                _otaMessageReceived = true;
                return;
            }
            
            // Verifica se há firmware_url e firmware_version
            if (doc["firmware_version"].is<const char*>() && doc["firmware_url"].is<const char*>()) {
                _otaVersion = doc["firmware_version"].as<String>();
                _otaUrl = doc["firmware_url"].as<String>();
                _otaPending = true;
                
                Serial.println(F("[OTA] Atualização disponível!"));
                Serial.print(F("[OTA] Versão: "));
                Serial.println(_otaVersion);
                Serial.print(F("[OTA] URL: "));
                Serial.println(_otaUrl);
            } else {
                Serial.println(F("[OTA] Mensagem sem dados de firmware válidos"));
            }
            
            _otaMessageReceived = true;
        }
    }

public:
    /**
     * @brief Construtor da classe AWSConnector
     * 
     * @param ssid Nome da rede WiFi
     * @param password Senha da rede WiFi
     * @param broker Endpoint do AWS IoT Core
     * @param port Porta MQTT (geralmente 8883 para TLS)
     * @param deviceId ID único do dispositivo (Thing Name)
     * @param caCert Certificado CA da Amazon
     * @param clientCert Certificado do dispositivo
     * @param privateKey Chave privada do dispositivo
     * @param currentFirmwareVersion Versão atual do firmware
     * @param connectivityErrorLedPin Ponteiro para o pino do LED de erro de conectividade
     * @param s3AccessKey AWS Access Key ID para S3 (OTA)
     * @param s3SecretKey AWS Secret Access Key para S3 (OTA)
     * @param s3Region Região do bucket S3 (ex: "us-east-1")
     */
    AWSConnector(const char* ssid, const char* password, 
                 const char* broker, int port, const char* deviceId,
                 const char* caCert, const char* clientCert, const char* privateKey,
                 const char* currentFirmwareVersion,
                 int* connectivityErrorLedPin,
                 const char* s3AccessKey = nullptr,
                 const char* s3SecretKey = nullptr,
                 const char* s3Region = "us-east-1")
        : _ssid(ssid), _password(password), 
          _broker(broker), _port(port), _deviceId(deviceId),
          _caCert(caCert), _clientCert(clientCert), _privateKey(privateKey),
          _currentFirmwareVersion(currentFirmwareVersion),
          _connectivityErrorLed(connectivityErrorLedPin),
          _s3AccessKey(s3AccessKey),
          _s3SecretKey(s3SecretKey),
          _s3Region(s3Region),
          _lastConnectionFailed(false) {
        
        _wifiClient = new WiFiClientSecure();
        _mqttClient = new PubSubClient(*_wifiClient);
    }
    
    /**
     * @brief Destrutor - libera memória alocada
     */
    ~AWSConnector() {
        delete _mqttClient;
        delete _wifiClient;
    }
    
    /**
     * @brief Inicializa o conector configurando certificados
     */
    void begin() {
        _wifiClient->setCACert(_caCert);
        _wifiClient->setCertificate(_clientCert);
        _wifiClient->setPrivateKey(_privateKey);
        _mqttClient->setServer(_broker, _port);
        _mqttClient->setBufferSize(1024);  // Buffer para JSON de batch
        _mqttClient->setCallback(mqttCallback);
        
        // Reseta flags
        _otaMessageReceived = false;
        _otaPending = false;
        _otaUrl = "";
        _otaVersion = "";
    }
    
    /**
     * @brief Conecta ao WiFi com timeout
     * 
     * @return true se conectou com sucesso, false caso contrário
     */
    bool connectWiFi() {
        // Desconecta antes de tentar nova conexão para limpar estado
        if (WiFi.status() != WL_CONNECTED) {
            WiFi.disconnect(true);
            delay(100);
        } else {
            return true;
        }
        
        Serial.print(F("Conectando ao WiFi: "));
        Serial.println(_ssid);
        
        WiFi.begin(_ssid, _password);
        
        unsigned long startAttempt = millis();
        while (WiFi.status() != WL_CONNECTED) {
            if (millis() - startAttempt > WIFI_CONNECT_TIMEOUT_MS) {
                Serial.println(F("\n[ERRO] Timeout ao conectar WiFi"));
                return false;
            }
            delay(300);
            Serial.print('.');
        }
        
        Serial.println(F("\nWiFi conectado!"));
        Serial.print(F("IP: "));
        Serial.println(WiFi.localIP());
        return true;
    }
    
    /**
     * @brief Conecta ao broker MQTT da AWS IoT Core
     * 
     * @return true se conectou com sucesso, false caso contrário
     */
    bool connectMQTT() {
        for (int attempt = 1; attempt <= MAX_CONNECT_ATTEMPTS; attempt++) {
            Serial.print(F("Conectando MQTT (tentativa "));
            Serial.print(attempt);
            Serial.print(F("/"));
            Serial.print(MAX_CONNECT_ATTEMPTS);
            Serial.print(F(")..."));
            
            if (_mqttClient->connect(_deviceId)) {
                Serial.println(F(" conectado!"));
                return true;
            }
            
            Serial.print(F(" falhou, rc="));
            Serial.println(_mqttClient->state());
            
            if (attempt < MAX_CONNECT_ATTEMPTS) {
                delay(MQTT_CONNECT_DELAY_MS);
            }
        }
        
        Serial.println(F("[ERRO] Falha ao conectar MQTT após todas tentativas"));
        return false;
    }
    
    /**
     * @brief Estabelece conexão completa (WiFi + MQTT) e inscreve no tópico OTA
     * 
     * Ao conectar, automaticamente se inscreve no tópico de OTA para
     * receber atualizações pendentes (retained messages)
     * 
     * @return true se conexão e inscrição foram bem-sucedidas
     */
    bool connect() {
        bool success = false;
        
        if (connectWiFi()) {
            if (connectMQTT()) {
                // Inscreve no tópico de OTA ao conectar
                String otaTopic = String("termosense/") + _deviceId + "/ota";
                if (subscribe(otaTopic.c_str())) {
                    success = true;
                    Serial.println(F("[OTA] Inscrito no tópico de atualizações"));
                } else {
                    Serial.println(F("[AVISO] Falha ao inscrever no tópico OTA"));
                    success = true;  // Conexão OK, OTA não é crítico
                }
            }
        }
        
        // Atualiza LED de erro de conectividade
        if (_connectivityErrorLed != nullptr) {
            if (success) {
                digitalWrite(*_connectivityErrorLed, LOW);
                _lastConnectionFailed = false;
            } else {
                digitalWrite(*_connectivityErrorLed, HIGH);
                _lastConnectionFailed = true;
            }
        }
        
        return success;
    }
    
    /**
     * @brief Desconecta do MQTT e WiFi
     */
    void disconnect() {
        if (_mqttClient->connected()) {
            _mqttClient->disconnect();
            Serial.println(F("MQTT desconectado"));
        }
        
        if (WiFi.status() == WL_CONNECTED) {
            WiFi.disconnect(true);
            Serial.println(F("WiFi desconectado"));
        }
    }
    
    /**
     * @brief Publica uma mensagem em um tópico MQTT
     * 
     * @param topic Tópico para publicar
     * @param payload Conteúdo da mensagem
     * @return true se publicou com sucesso
     */
    bool publish(const char* topic, const char* payload) {
        if (!_mqttClient->connected()) {
            Serial.println(F("[ERRO] MQTT não conectado para publicar"));
            return false;
        }
        
        bool result = _mqttClient->publish(topic, payload);
        
        if (result) {
            Serial.print(F("Publicado em "));
            Serial.print(topic);
            Serial.print(F(": "));
            Serial.println(payload);
        } else {
            Serial.println(F("[ERRO] Falha ao publicar MQTT"));
        }
        
        return result;
    }
    
    /**
     * @brief Publica batch de leituras de temperatura
     * 
     * Envia múltiplas leituras em uma única mensagem MQTT
     * 
     * Formato do payload:
     * {
     *   "readings": [
     *     {"temperature": 45.50, "timestamp": 1732550400000},
     *     {"temperature": 45.80, "timestamp": 1732551000000},
     *     {"temperature": 46.10, "timestamp": 1732551600000}
     *   ]
     * }
     * 
     * @param topic Tópico para publicar
     * @param readings Array de temperaturas
     * @param timestamps Array de timestamps relativos (ms desde boot)
     * @param count Número de leituras no batch
     * @param baseTimestamp Timestamp Unix da primeira leitura (ms)
     * @return true se publicou com sucesso
     */
    bool publishBatch(const char* topic, float* readings, unsigned long* timestamps, 
                      int count, unsigned long baseTimestamp) {
        if (!_mqttClient->connected()) {
            Serial.println(F("[ERRO] MQTT não conectado para publicar batch"));
            return false;
        }
        
        // Monta o JSON do batch
        JsonDocument doc;
        JsonArray readingsArray = doc["readings"].to<JsonArray>();
        
        for (int i = 0; i < count; i++) {
            JsonObject reading = readingsArray.add<JsonObject>();
            reading["temperature"] = serialized(String(readings[i], 2));
            reading["timestamp"] = timestamps[i];
        }
        
        String payload;
        serializeJson(doc, payload);
        
        Serial.print(F("Enviando batch de "));
        Serial.print(count);
        Serial.println(F(" leituras..."));
        
        return publish(topic, payload.c_str());
    }
    
    /**
     * @brief Inscreve em um tópico MQTT
     * 
     * @param topic Tópico para inscrever
     * @return true se inscreveu com sucesso
     */
    bool subscribe(const char* topic) {
        if (!_mqttClient->connected()) {
            Serial.println(F("[ERRO] MQTT não conectado para inscrever"));
            return false;
        }
        
        bool result = _mqttClient->subscribe(topic);
        
        if (result) {
            Serial.print(F("Inscrito em: "));
            Serial.println(topic);
        } else {
            Serial.println(F("[ERRO] Falha ao inscrever no tópico"));
        }
        
        return result;
    }
    
    /**
     * @brief Verifica se há OTA pendente via tópico MQTT
     * 
     * Aguarda mensagem retained do tópico OTA e verifica se há
     * versão diferente da atual disponível
     * 
     * @return true se há OTA pendente com versão diferente da atual
     */
    bool checkForOTA() {
        // Reseta flags
        _otaMessageReceived = false;
        _otaPending = false;
        
        Serial.println(F("[OTA] Aguardando mensagens de atualização..."));
        
        // Aguarda mensagem retained (se houver)
        unsigned long startWait = millis();
        while (!_otaMessageReceived && (millis() - startWait < OTA_WAIT_TIMEOUT_MS)) {
            _mqttClient->loop();
            delay(50);
        }
        
        if (!_otaMessageReceived) {
            Serial.println(F("[OTA] Nenhuma mensagem de OTA recebida"));
            return false;
        }
        
        // Verifica se há OTA e se a versão é diferente da atual
        if (_otaPending && _otaVersion.length() > 0) {
            if (_otaVersion != String(_currentFirmwareVersion)) {
                Serial.print(F("[OTA] Nova versão disponível! Atual: "));
                Serial.print(_currentFirmwareVersion);
                Serial.print(F(" -> Nova: "));
                Serial.println(_otaVersion);
                return true;
            } else {
                Serial.println(F("[OTA] Versão já está atualizada"));
                _otaPending = false;
                return false;
            }
        }
        
        return false;
    }
    
    /**
     * @brief Executa o OTA via HTTPS
     * 
     * Baixa o firmware da URL e aplica a atualização.
     * Se credenciais S3 estiverem configuradas, gera URL pré-assinada.
     * 
     * @return true se OTA foi bem-sucedido (dispositivo irá reiniciar)
     */
    bool performOTA() {
        if (!_otaPending || _otaUrl.length() == 0) {
            Serial.println(F("[OTA] Nenhuma URL de OTA disponível"));
            return false;
        }
        
        Serial.println(F("\n========================================"));
        Serial.println(F("[OTA] Iniciando atualização de firmware..."));
        Serial.print(F("[OTA] Versão atual: "));
        Serial.println(_currentFirmwareVersion);
        Serial.print(F("[OTA] Nova versão: "));
        Serial.println(_otaVersion);
        Serial.print(F("[OTA] URL original: "));
        Serial.println(_otaUrl);
        
        // Se credenciais S3 estão configuradas, gera URL pré-assinada
        String downloadUrl = _otaUrl;
        if (_s3AccessKey != nullptr && _s3SecretKey != nullptr && 
            strlen(_s3AccessKey) > 0 && strlen(_s3SecretKey) > 0) {
            Serial.println(F("[OTA] Gerando URL pré-assinada para S3 privado..."));
            downloadUrl = generatePresignedUrl(_otaUrl, 3600);  // Válida por 1 hora
        } else {
            Serial.println(F("[OTA] Usando URL pública (sem credenciais S3)"));
        }
        
        Serial.println(F("========================================\n"));
        
        // Configura cliente HTTPS para download do firmware
        WiFiClientSecure otaClient;
        otaClient.setInsecure();  // Para S3 - aceita qualquer certificado SSL
        otaClient.setTimeout(30);  // Timeout de 30 segundos para download
        
        // Configura HTTPUpdate
        httpUpdate.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);  // Segue redirects do S3
        httpUpdate.rebootOnUpdate(false);  // Controle manual do reboot
        
        // Configura callbacks de progresso
        httpUpdate.onStart([]() {
            Serial.println(F("[OTA] Download iniciado..."));
        });
        
        httpUpdate.onEnd([]() {
            Serial.println(F("[OTA] Download concluído!"));
        });
        
        httpUpdate.onProgress([](int cur, int total) {
            Serial.printf("[OTA] Progresso: %d/%d bytes (%.1f%%)\n", cur, total, (cur * 100.0) / total);
        });
        
        httpUpdate.onError([](int error) {
            Serial.printf("[OTA] Erro: %d\n", error);
        });
        
        // Executa o update com a URL (pré-assinada se S3 privado)
        t_httpUpdate_return result = httpUpdate.update(otaClient, downloadUrl);
        
        switch (result) {
            case HTTP_UPDATE_OK:
                Serial.println(F("[OTA] Atualização bem-sucedida! Reiniciando..."));
                Serial.flush();  // Garante que mensagens foram enviadas
                delay(1000);
                ESP.restart();
                return true;  // Nunca chega aqui
                
            case HTTP_UPDATE_FAILED:
                Serial.printf("[OTA] Falha na atualização. Erro (%d): %s\n", 
                    httpUpdate.getLastError(), 
                    httpUpdate.getLastErrorString().c_str());
                Serial.println(F("[OTA] Verifique: URL válida, S3 público, firmware correto"));
                break;
                
            case HTTP_UPDATE_NO_UPDATES:
                Serial.println(F("[OTA] Nenhuma atualização disponível"));
                break;
        }
        
        // Reseta flags
        _otaPending = false;
        _otaUrl = "";
        _otaVersion = "";
        
        return false;
    }
    
    /**
     * @brief Verifica se há OTA pendente
     * 
     * @return true se há OTA aguardando execução
     */
    bool isOTAPending() const {
        return _otaPending;
    }
    
    /**
     * @brief Retorna a versão atual do firmware
     * 
     * @return String com a versão do firmware
     */
    const char* getFirmwareVersion() const {
        return _currentFirmwareVersion;
    }
    
    /**
     * @brief Verifica se a última conexão falhou
     * 
     * @return true se a última tentativa de conexão falhou
     */
    bool hasConnectionError() const {
        return _lastConnectionFailed;
    }
    
    /**
     * @brief Retorna ponteiro para o cliente MQTT (para callbacks customizados)
     * 
     * @return Ponteiro para PubSubClient
     */
    PubSubClient* getMQTTClient() {
        return _mqttClient;
    }
    
    /**
     * @brief Processa loop do cliente MQTT
     */
    void loop() {
        if (_mqttClient->connected()) {
            _mqttClient->loop();
        }
    }
};

// Inicialização das variáveis estáticas
bool AWSConnector::_otaMessageReceived = false;
bool AWSConnector::_otaPending = false;
String AWSConnector::_otaUrl = "";
String AWSConnector::_otaVersion = "";

#endif