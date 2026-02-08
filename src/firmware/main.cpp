#include <WiFi.h>
#include <time.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <HTTPUpdate.h>
#include <nvs_flash.h>
#include <nvs.h>
#include <esp_err.h>
#include <cstring>
#include "AWSConnector.h"
#include "secrets.h"

// ===== CONFIGURAÇÃO NTP =====
const char* NTP_SERVER = "pool.ntp.org";
const long GMT_OFFSET_SEC = -3 * 3600;  // Brasília: UTC-3
const int DAYLIGHT_OFFSET_SEC = 0;       // Sem horário de verão
bool ntpSincronizado = false;

// ===== PINOS =====
constexpr int PIN_SENSOR = 14;
constexpr int PIN_LED_POWER = 27;
constexpr int PIN_LED_CONECTIVITY_ERROR = 26;

constexpr size_t DEVICE_ID_BUFFER_SIZE = 96;
char deviceId[DEVICE_ID_BUFFER_SIZE] = {0};
String serialCommandBuffer;
bool nvsReady = false;

// ===== CONSTANTES DE TEMPO =====
constexpr unsigned long INTERVALO_LEITURA_MS = 600000;   // 10 minutos entre leituras
constexpr int BATCH_SIZE = 3;                            // 3 leituras por envio
constexpr int MAX_BUFFER_SIZE = 10;                      // Buffer maior para falhas de conexão

// Sensor de temperatura
OneWire oneWire(PIN_SENSOR);
DallasTemperature sensor(&oneWire);

// Pino do LED de erro (ponteiro para uso na biblioteca)
int ledErrorPin = PIN_LED_CONECTIVITY_ERROR;

// Conector AWS IoT Core
AWSConnector* awsConnector = nullptr;

// Buffer circular para batch de leituras (maior que BATCH_SIZE para tolerar falhas)
float leituras[MAX_BUFFER_SIZE];
unsigned long timestamps[MAX_BUFFER_SIZE];
int indiceLeitura = 0;
unsigned long timestampBase = 0;  // Timestamp Unix da primeira leitura do batch

// Controle de tempo
unsigned long ultimaLeitura = 0;
bool primeiraExecucao = true;

void setDeviceIdBuffer(const char *source)
{
    if (source == nullptr)
    {
        deviceId[0] = '\0';
        return;
    }

    size_t length = strlen(source);
    if (length >= DEVICE_ID_BUFFER_SIZE)
    {
        length = DEVICE_ID_BUFFER_SIZE - 1;
    }

    memcpy(deviceId, source, length);
    deviceId[length] = '\0';
}

bool initializeNVS()
{
    esp_err_t err = nvs_flash_init();
    if (err == ESP_ERR_NVS_NO_FREE_PAGES || err == ESP_ERR_NVS_NEW_VERSION_FOUND)
    {
        nvs_flash_erase();
        err = nvs_flash_init();
    }

    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Erro ao iniciar: %s\n", esp_err_to_name(err));
        return false;
    }

    return true;
}

bool loadDeviceIdFromNVS()
{
    if (!nvsReady)
    {
        return false;
    }

    nvs_handle_t handle;
    esp_err_t err = nvs_open("provision", NVS_READWRITE, &handle);
    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao abrir namespace: %s\n", esp_err_to_name(err));
        return false;
    }

    size_t requiredSize = 0;
    err = nvs_get_str(handle, "device_id", nullptr, &requiredSize);
    if (err == ESP_ERR_NVS_NOT_FOUND)
    {
        nvs_close(handle);
        return false;
    }

    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao verificar device_id: %s\n", esp_err_to_name(err));
        nvs_close(handle);
        return false;
    }

    size_t bufferSize = DEVICE_ID_BUFFER_SIZE;
    err = nvs_get_str(handle, "device_id", deviceId, &bufferSize);
    nvs_close(handle);

    if (err == ESP_ERR_NVS_NOT_ENOUGH_SPACE)
    {
        Serial.println(F("[ID] ID no NVS excede o limite do buffer."));
        deviceId[0] = '\0';
        return false;
    }

    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao carregar device_id: %s\n", esp_err_to_name(err));
        deviceId[0] = '\0';
        return false;
    }

    Serial.print(F("[ID] Carregado do NVS: "));
    Serial.println(deviceId);
    return true;
}

bool saveDeviceIdToNVS(const char *newId)
{
    if (!nvsReady)
    {
        Serial.println(F("[NVS] NVS indisponível, não é possível salvar."));
        return false;
    }

    if (newId == nullptr || strlen(newId) == 0)
    {
        Serial.println(F("[ID] Valor inválido para armazenamento."));
        return false;
    }

    nvs_handle_t handle;
    esp_err_t err = nvs_open("provision", NVS_READWRITE, &handle);
    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao abrir namespace: %s\n", esp_err_to_name(err));
        return false;
    }

    err = nvs_set_str(handle, "device_id", newId);
    if (err == ESP_OK)
    {
        err = nvs_commit(handle);
    }
    nvs_close(handle);

    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao salvar device_id: %s\n", esp_err_to_name(err));
        return false;
    }

    setDeviceIdBuffer(newId);
    Serial.print(F("[ID] Novo ID salvo: "));
    Serial.println(deviceId);
    return true;
}

bool eraseDeviceIdFromNVS()
{
    if (!nvsReady)
    {
        Serial.println(F("[NVS] NVS indisponível, não é possível apagar."));
        return false;
    }

    nvs_handle_t handle;
    esp_err_t err = nvs_open("provision", NVS_READWRITE, &handle);
    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao abrir namespace: %s\n", esp_err_to_name(err));
        return false;
    }

    err = nvs_erase_key(handle, "device_id");
    if (err == ESP_ERR_NVS_NOT_FOUND)
    {
        Serial.println(F("[ID] Nenhum ID armazenado para apagar."));
        nvs_close(handle);
        return false;
    }

    if (err == ESP_OK)
    {
        err = nvs_commit(handle);
    }
    nvs_close(handle);

    if (err != ESP_OK)
    {
        Serial.printf("[NVS] Falha ao apagar device_id: %s\n", esp_err_to_name(err));
        return false;
    }

    deviceId[0] = '\0';
    Serial.println(F("[ID] ID removido do NVS."));
    return true;
}

void processSerialCommand(const String &command)
{
    if (command.startsWith("SETID="))
    {
        String newId = command.substring(6);
        newId.trim();

        if (newId.length() == 0)
        {
            Serial.println(F("[ID] Informe um valor após SETID="));
            return;
        }

        if (newId.length() >= DEVICE_ID_BUFFER_SIZE)
        {
            Serial.println(F("[ID] Valor muito longo para o buffer."));
            return;
        }

        if (saveDeviceIdToNVS(newId.c_str()))
        {
            Serial.println(F("[ID] Reiniciando para aplicar novo ID..."));
            delay(500);
            ESP.restart();
        }
        return;
    }

    if (command.equalsIgnoreCase("GETID"))
    {
        Serial.print(F("[ID] Atual: "));
        if (strlen(deviceId) == 0)
        {
            Serial.println(F("<vazio>"));
        }
        else
        {
            Serial.println(deviceId);
        }
        return;
    }

    if (command.equalsIgnoreCase("ERASEID"))
    {
        if (eraseDeviceIdFromNVS())
        {
            Serial.println(F("[ID] Configure novo ID com SETID=<valor>."));
        }
        return;
    }

    Serial.println(F("[CLI] Comandos: GETID, SETID=<valor>, ERASEID"));
}

void handleSerialCommands()
{
    while (Serial.available())
    {
        char incoming = Serial.read();

        if (incoming == '\n' || incoming == '\r')
        {
            serialCommandBuffer.trim();
            if (serialCommandBuffer.length() > 0)
            {
                processSerialCommand(serialCommandBuffer);
            }
            serialCommandBuffer = "";
            continue;
        }

        if (incoming >= 32 && incoming <= 126)
        {
            serialCommandBuffer += incoming;
        }
    }
}

void ensureDeviceIdProvisioned()
{
    if (!nvsReady)
    {
        Serial.println(F("[ID] NVS indisponível, usando valor padrão em RAM."));
        setDeviceIdBuffer(POWER_TRANSFORMER_SIGNATURE);
        return;
    }

    if (loadDeviceIdFromNVS())
    {
        return;
    }

    Serial.println(F("[ID] Nenhum ID encontrado no NVS."));
    setDeviceIdBuffer(POWER_TRANSFORMER_SIGNATURE);

    if (strlen(deviceId) == 0)
    {
        Serial.println(F("[ID] Defina um ID com SETID=<valor> pelo monitor serial."));
    }
    else if (saveDeviceIdToNVS(deviceId))
    {
        Serial.println(F("[ID] Valor padrão gravado no NVS. Use SETID=<valor> para alterar."));
    }

    if (strlen(deviceId) == 0)
    {
        Serial.println(F("[ID] Aplicando fallback temporário: unprovisioned-device"));
        setDeviceIdBuffer("unprovisioned-device");
    }
}

/**
 * @brief Sincroniza o relógio com servidor NTP
 * 
 * @return true se sincronizou com sucesso
 */
bool sincronizarNTP() {
    if (WiFi.status() != WL_CONNECTED) {
        return false;
    }
    
    Serial.println(F("[NTP] Sincronizando relógio..."));
    configTime(GMT_OFFSET_SEC, DAYLIGHT_OFFSET_SEC, NTP_SERVER);
    
    // Aguarda até 5 segundos pela sincronização
    struct tm timeinfo;
    int tentativas = 0;
    while (!getLocalTime(&timeinfo) && tentativas < 10) {
        delay(500);
        tentativas++;
    }
    
    if (tentativas >= 10) {
        Serial.println(F("[NTP] Falha na sincronização"));
        return false;
    }
    
    Serial.print(F("[NTP] Hora atual: "));
    Serial.println(&timeinfo, "%d/%m/%Y %H:%M:%S");
    ntpSincronizado = true;
    return true;
}

/**
 * @brief Obtém o timestamp Unix atual (segundos desde 1970)
 * 
 * @return Timestamp Unix ou 0 se NTP não estiver sincronizado
 */
unsigned long obterTimestampUnix() {
    if (!ntpSincronizado) {
        return 0;
    }
    
    time_t now;
    time(&now);
    return (unsigned long)now;
}

/**
 * @brief Lê a temperatura do sensor DS18B20
 * 
 * @return Temperatura em graus Celsius ou NAN em caso de falha
 */
float lerTemperatura() {
    sensor.requestTemperatures();
    float temperatura = sensor.getTempCByIndex(0);
    
    if (temperatura == DEVICE_DISCONNECTED_C || isnan(temperatura)) {
        Serial.println(F("[ERRO] Falha na leitura do sensor!"));
        return NAN;
    }
    
    return temperatura;
}

/**
 * @brief Envia batch de leituras para AWS IoT Core e verifica OTA
 * 
 * Fluxo:
 * 1. Conecta ao WiFi e MQTT (auto-subscribe no tópico OTA)
 * 2. Envia batch de temperaturas no tópico termosense/{signature}/data
 * 3. Verifica se há OTA pendente via retained message
 * 4. Se há OTA com versão diferente, baixa e aplica
 * 5. Desconecta
 * 
 * @return true se enviou com sucesso
 */
bool enviarBatchEVerificarOTA() {
    // Monta o tópico de dados com ID provisionado
    String topicoData = String("termosense/") + deviceId + "/data";

    Serial.println(F("\n=== Iniciando ciclo de comunicação (BATCH) ==="));
    Serial.print(F("Firmware: v"));
    Serial.println(FIRMWARE_VERSION);
    Serial.print(F("Leituras no batch: "));
    Serial.println(indiceLeitura);
    
    for (int i = 0; i < indiceLeitura; i++) {
        Serial.print(F("  ["));
        Serial.print(i + 1);
        Serial.print(F("] "));
        Serial.print(leituras[i], 2);
        Serial.println(F(" °C"));
    }
    
    // Conecta ao WiFi e MQTT (auto-subscribe no tópico OTA)
    if (!awsConnector->connect()) {
        Serial.println(F("[ERRO] Falha na conexão. Mantendo dados para próximo ciclo."));
        return false;
    }
    
    // Sincroniza NTP se ainda não foi feito
    if (!ntpSincronizado) {
        sincronizarNTP();
    }
    
    // Publica o batch de leituras
    bool sucesso = awsConnector->publishBatch(
        topicoData.c_str(), 
        leituras, 
        timestamps, 
        indiceLeitura,
        timestampBase
    );
    
    if (sucesso) {
        Serial.println(F("Batch enviado com sucesso!"));
        
        // Verifica se há OTA pendente
        Serial.println(F("\n--- Verificando OTA ---"));
        if (awsConnector->checkForOTA()) {
            // Há OTA pendente com versão diferente - executa atualização
            Serial.println(F("[OTA] Iniciando atualização..."));
            
            // Se bem-sucedido, o ESP reinicia automaticamente
            if (awsConnector->performOTA()) {
                // Nunca chega aqui se OTA deu certo
            }
            // Se chegou aqui, OTA falhou - continua normalmente
            Serial.println(F("[OTA] Atualização falhou, continuando operação normal"));
        }
        
        // Limpa o buffer após envio bem-sucedido
        indiceLeitura = 0;
    } else {
        Serial.println(F("[ERRO] Falha ao enviar batch - mantendo dados"));
    }
    
    awsConnector->disconnect();
    
    Serial.println(F("=== Ciclo de comunicação finalizado ===\n"));
    
    return sucesso;
}

// ------------------------------------------------------
// SETUP
// ------------------------------------------------------
void setup() {
    delay(1000);  // Aguarda estabilização do sistema
    Serial.begin(115200);
    Serial.println(F("\n\n========================================"));
    Serial.println(F("      TermoSense - Inteli 2025"));
    Serial.println(F("========================================"));

    nvsReady = initializeNVS();
    ensureDeviceIdProvisioned();

    Serial.print(F("Transformador: "));
    if (strlen(deviceId) == 0)
    {
        Serial.println(F("<vazio>"));
    }
    else
    {
        Serial.println(deviceId);
    }
    Serial.print(F("Firmware: v"));
    Serial.println(FIRMWARE_VERSION);
    
    // Configura LEDs
    pinMode(PIN_LED_POWER, OUTPUT);
    pinMode(PIN_LED_CONECTIVITY_ERROR, OUTPUT);
    
    // Liga LED de power (dispositivo ligado)
    digitalWrite(PIN_LED_POWER, HIGH);
    // LED de erro inicia desligado
    digitalWrite(PIN_LED_CONECTIVITY_ERROR, LOW);
    
    // Inicializa sensor de temperatura
    sensor.begin();
    Serial.println(F("Sensor DS18B20 inicializado"));

    // Cria o conector AWS com versão do firmware para controle de OTA
    // Inclui credenciais S3 para acesso a buckets privados
    awsConnector = new AWSConnector(
        WIFI_SSID, WIFI_PASSWORD,
        AWS_IOT_ENDPOINT, AWS_IOT_PORT,
        deviceId,
        AWS_CERT_CA, AWS_CERT_CRT, AWS_CERT_PRIVATE,
        FIRMWARE_VERSION,
        &ledErrorPin,
        AWS_S3_ACCESS_KEY,
        AWS_S3_SECRET_KEY,
        AWS_S3_REGION);
    awsConnector->begin();
    Serial.println(F("AWSConnector inicializado"));
    
    // Sincroniza NTP no boot (conecta WiFi apenas para isso)
    Serial.println(F("\n--- Sincronizando relógio ---"));
    if (awsConnector->connectWiFi()) {
        sincronizarNTP();
        WiFi.disconnect(true);
        Serial.println(F("WiFi desconectado (sincronização concluída)"));
    } else {
        Serial.println(F("[AVISO] Não foi possível sincronizar NTP no boot. Tentará novamente ao enviar dados."));
    }
    
    Serial.println(F("\nSistema pronto!"));
}

// ------------------------------------------------------
// LOOP PRINCIPAL
// ------------------------------------------------------
void loop() {
    handleSerialCommands();

    unsigned long agora = millis();
    
    // Verifica se é hora de fazer uma leitura (a cada 10 minutos)
    // Na primeira execução, lê imediatamente
    if (primeiraExecucao || (agora - ultimaLeitura >= INTERVALO_LEITURA_MS)) {
        primeiraExecucao = false;
        ultimaLeitura = agora;
        
        // Lê temperatura
        float temperatura = lerTemperatura();
        
        if (!isnan(temperatura)) {
            // Proteção contra overflow do buffer
            if (indiceLeitura >= MAX_BUFFER_SIZE) {
                Serial.println(F("[AVISO] Buffer cheio! Descartando leitura mais antiga."));
                // Move todas as leituras uma posição para trás
                for (int i = 0; i < MAX_BUFFER_SIZE - 1; i++) {
                    leituras[i] = leituras[i + 1];
                    timestamps[i] = timestamps[i + 1];
                }
                indiceLeitura = MAX_BUFFER_SIZE - 1;
            }
            
            // Armazena no buffer
            leituras[indiceLeitura] = temperatura;
            
            // Usa timestamp Unix real se NTP sincronizado, senão usa millis()
            if (ntpSincronizado) {
                timestamps[indiceLeitura] = obterTimestampUnix();
            } else {
                timestamps[indiceLeitura] = agora;
            }
            
            // Se é a primeira leitura do batch, captura timestamp base
            if (indiceLeitura == 0) {
                timestampBase = timestamps[indiceLeitura];
            }
            
            indiceLeitura++;
            
            Serial.print(F("[Buffer] Leitura "));
            Serial.print(indiceLeitura);
            Serial.print(F("/"));
            Serial.print(BATCH_SIZE);
            Serial.print(F(": "));
            Serial.print(temperatura, 2);
            Serial.println(F(" °C"));
            
            // Se o buffer atingiu o tamanho do batch, envia
            if (indiceLeitura >= BATCH_SIZE) {
                enviarBatchEVerificarOTA();
            }
        } else {
            Serial.println(F("[AVISO] Sensor desconectado, pulando leitura"));
        }
    }
    
    // Delay para não sobrecarregar o loop
    delay(1000);
}