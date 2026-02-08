# Arquitetura AWS - TermoSense

## Visão Geral

Sistema de monitoramento de temperatura de transformadores de energia elétrica, com coleta via ESP32, processamento na AWS e visualização em dashboard Next.js.

**Características:**

- Coleta de temperatura a cada 10 minutos
- Envio em batch de 3 leituras (a cada 30 minutos)
- OTA (Over-The-Air) via tópico MQTT com retained messages
- Dashboard Next.js hospedado na Vercel (Free Tier)
- DynamoDB Provisioned com auto-scaling

---

## Fluxo Completo: Do Sensor ao Dashboard

```text
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                    DISPOSITIVO (ESP32)                                   │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                         │
│   ┌──────────────┐      ┌──────────────┐      ┌──────────────┐      ┌──────────────┐   │
│   │   DS18B20    │      │   Buffer     │      │  WiFiSecure  │      │    MQTT      │   │
│   │   Sensor     │─────>│   Circular   │─────>│  + Certs     │─────>│   Client     │   │
│   │  (Pino 14)   │      │  (3 leit.)   │      │   X.509      │      │  (TLS 8883)  │   │
│   └──────────────┘      └──────────────┘      └──────────────┘      └──────┬───────┘   │
│                                                                             │           │
│   ┌──────────────────────────────────────────────────────────────────────┐  │           │
│   │                         CICLO DE OPERAÇÃO                            │  │           │
│   │                                                                      │  │           │
│   │   Leitura 1 (10 min) ──> Buffer[0]                                  │  │           │
│   │   Leitura 2 (20 min) ──> Buffer[1]                                  │  │           │
│   │   Leitura 3 (30 min) ──> Buffer[2] ──> ENVIO BATCH ─────────────────┼──┘           │
│   │                                                                      │              │
│   └──────────────────────────────────────────────────────────────────────┘              │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                                                                              │
                                                                              │ MQTT/TLS
                                                                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                      AWS IoT CORE                                        │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                         │
│   ┌────────────────────────────────────────────────────────────────────────────────┐   │
│   │                              MESSAGE BROKER                                     │   │
│   │                                                                                 │   │
│   │   Tópico Dados: termosense/{signature}/data                                    │   │
│   │   Payload (BATCH):                                                             │   │
│   │   {                                                                            │   │
│   │     "readings": [                                                              │   │
│   │       {"temperature": 45.50, "timestamp": 1732550400000},                      │   │
│   │       {"temperature": 45.80, "timestamp": 1732551000000},                      │   │
│   │       {"temperature": 46.10, "timestamp": 1732551600000}                       │   │
│   │     ]                                                                          │   │
│   │   }                                                                            │   │
│   │                                                                                 │   │
│   │   Tópico OTA: termosense/{signature}/ota  (retained=true)                      │   │
│   │   Payload: {"firmware_version": "2.0.0", "firmware_url": "https://s3..."}      │   │
│   │                                                                                 │   │
│   └────────────────────────────────────┬───────────────────────────────────────────┘   │
│                                        │                                                │
│   ┌────────────────────────────────────┼───────────────────────────────────────────┐   │
│   │                           IoT RULES ENGINE                                      │   │
│   │                                    │                                            │   │
│   │   SQL (processa batch):                                                        │   │
│   │   SELECT topic(2) AS signature,                                                │   │
│   │          readings,                                                             │   │
│   │          timestamp() AS received_at                                            │   │
│   │   FROM 'termosense/+/data'                                                     │   │
│   │                                    │                                            │   │
│   │                   ┌────────────────┴────────────────┐                          │   │
│   │                   │                                 │                          │   │
│   │                   ▼                                 ▼                          │   │
│   │          ┌──────────────┐                 ┌──────────────┐                     │   │
│   │          │   Lambda     │                 │  DynamoDB    │                     │   │
│   │          │  (Expande    │                 │  (Alertas    │                     │   │
│   │          │   batch)     │                 │   críticos)  │                     │   │
│   │          └──────┬───────┘                 └──────────────┘                     │   │
│   │                 │                                                               │   │
│   └─────────────────┼───────────────────────────────────────────────────────────────┘   │
│                     │                                                                   │
└─────────────────────┼───────────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                       DYNAMODB                                           │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                         │
│   ┌─────────────────────────────────┐     ┌─────────────────────────────────┐          │
│   │     termosense_data             │     │     termosense_alerts           │          │
│   │     (Todos os dados)            │     │     (Alertas críticos)          │          │
│   ├─────────────────────────────────┤     ├─────────────────────────────────┤          │
│   │ PK: signature                   │     │ PK: signature                   │          │
│   │ SK: sample_time                 │     │ SK: sample_time                 │          │
│   ├─────────────────────────────────┤     ├─────────────────────────────────┤          │
│   │ Billing: PROVISIONED            │     │ {                               │          │
│   │ WCU Base: 3,000                 │     │   "signature": "abc123",        │          │
│   │ WCU Max: 10,000                 │     │   "sample_time": "2025-11-25..",│          │
│   │ Auto-scaling: 70%               │     │   "temperature": 72.30,         │          │
│   │                                 │     │   "ttl": 1733000000             │          │
│   │                                 │     │ }                               │          │
│   └─────────────────────────────────┘     │ TTL: 7 dias                     │          │
│                                           └─────────────────────────────────┘          │
│   ┌─────────────────────────────────┐                                                  │
│   │     termosense_transformers     │     ┌─────────────────────────────────┐          │
│   │     (Cadastro + localização)    │     │     termosense_histogram        │          │
│   ├─────────────────────────────────┤     │     (Pontos de alerta precário) │          │
│   │ PK: signature                   │     ├─────────────────────────────────┤          │
│   ├─────────────────────────────────┤     │ PK: signature                   │          │
│   │ {                               │     ├─────────────────────────────────┤          │
│   │   "signature": "abc123",        │     │ {                               │          │
│   │   "address": "Rua X, 123",      │     │   "signature": "abc123",        │          │
│   │   "latitude": -23.5505,         │     │   "warning_points": 7           │          │
│   │   "longitude": -46.6333,        │     │ }                               │          │
│   │   "installed_at": "2025-01-15"  │     │ +1 ponto/dia se média 50-60°C   │          │
│   │ }                               │     └─────────────────────────────────┘          │
│   └─────────────────────────────────┘                                                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ Query via AWS SDK
                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                            DASHBOARD (Next.js na Vercel Free)                            │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                         │
│   ┌─────────────────────────────────────────────────────────────────────────────────┐   │
│   │                              API Routes (Server-Side)                            │   │
│   │                                                                                  │   │
│   │   /api/transformers          → Lista todos com última temperatura               │   │
│   │   /api/transformers/[sig]    → Detalhes + histórico de um transformador         │   │
│   │   /api/alerts/critical       → Alertas críticos (temp > 60°C)                   │   │
│   │   /api/alerts/warning        → Alertas precários (>= 7 pontos)                  │   │
│   │   /api/ota/trigger           → Publica OTA via MQTT (retained)                  │   │
│   │                                                                                  │   │
│   └─────────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                         │
│   ┌─────────────────────────────────────────────────────────────────────────────────┐   │
│   │                              Frontend (React)                                    │   │
│   │                                                                                  │   │
│   │   ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐                 │   │
│   │   │   Mapa          │  │   Dashboard     │  │   Detalhes      │                 │   │
│   │   │   (Leaflet)     │  │   (Cards)       │  │   (Gráficos)    │                 │   │
│   │   │                 │  │                 │  │                 │                 │   │
│   │   │ • Marcadores    │  │ • Total transf. │  │ • Histórico     │                 │   │
│   │   │   por status    │  │ • Alertas       │  │   temperatura   │                 │   │
│   │   │ • Popup info    │  │ • Status geral  │  │ • Ações OTA     │                 │   │
│   │   └─────────────────┘  └─────────────────┘  └─────────────────┘                 │   │
│   │                                                                                  │   │
│   └─────────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Componentes Detalhados

### 1. ESP32 (Firmware)

**Arquivos:**

- `main.cpp` - Loop principal com buffer circular
- `AWSConnector.h` - Biblioteca de conexão AWS IoT
- `secrets.h` - Credenciais e certificados

**Fluxo de execução (batch a cada 30 minutos):**

```cpp
// Ciclo de leitura (a cada 10 minutos)
1. lerTemperatura()              // DS18B20 → float
2. buffer[indice++] = temp       // Armazena no buffer circular

// Ciclo de envio (quando buffer cheio - 3 leituras)
3. awsConnector->connect()       // WiFi + MQTT + Subscribe OTA
4. publishBatch(topico, buffer)  // Envia 3 leituras de uma vez
5. checkForOTA()                 // Verifica retained message
6. performOTA() se necessário    // Download + Flash
7. disconnect()                  // Desconecta para próximo ciclo
```

**Formato de envio (batch):**

```json
{
  "readings": [
    {"temperature": 45.50, "timestamp": 1732550400000},
    {"temperature": 45.80, "timestamp": 1732551000000},
    {"temperature": 46.10, "timestamp": 1732551600000}
  ]
}
```

---

### 2. AWS IoT Core

**Tópicos MQTT:**

| Tópico | Direção | Descrição |
|--------|---------|-----------|
| `termosense/{sig}/data` | ESP → AWS | Batch de temperaturas |
| `termosense/{sig}/ota` | AWS → ESP | OTA (retained message) |

### 3. Fluxo de OTA via MQTT

```text
┌─────────────┐     ┌──────────────┐     ┌─────────────┐     ┌─────────────┐
│  Dashboard  │     │  AWS IoT     │     │    ESP32    │     │     S3      │
│  (Admin)    │     │   Broker     │     │             │     │  (Firmware) │
└──────┬──────┘     └──────┬───────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                    │                   │
       │ 1. POST /api/ota  │                    │                   │
       │ {version, url,    │                    │                   │
       │  signatures:[]}   │                    │                   │
       │──────────────────>│                    │                   │
       │                   │                    │                   │
       │                   │ 2. Publish MQTT    │                   │
       │                   │ retained=true      │                   │
       │                   │ termosense/abc/ota │                   │
       │                   │                    │                   │
       │                   │ ...................(ESP pode estar offline)
       │                   │                    │                   │
       │                   │                    │ 3. ESP conecta    │
       │                   │                    │    Subscribe OTA  │
       │                   │                    │                   │
       │                   │ 4. Retained msg    │                   │
       │                   │───────────────────>│                   │
       │                   │                    │                   │
       │                   │                    │ 5. Compara versão │
       │                   │                    │    1.0.0 ≠ 2.0.0  │
       │                   │                    │                   │
       │                   │                    │ 6. Download .bin  │
       │                   │                    │──────────────────>│
       │                   │                    │                   │
       │                   │                    │ 7. Flash + Reboot │
       │                   │                    │                   │
       │                   │ 8. Limpa retained  │                   │
       │                   │ (payload vazio)    │                   │
       │<──────────────────│                    │                   │
```

**Características:**

| Aspecto | Valor |
|---------|-------|
| Custo | $0 (incluso no publish) |
| Complexidade | Baixa |
| Latência | Direto na conexão |

---

## Classificação de Temperatura

| Faixa | Status | Cor | Ação |
|-------|--------|-----|------|
| ≤ 50°C | ADEQUADO | 🟢 Verde | Nenhuma |
| 50.1°C - 60°C | PRECÁRIO | 🟡 Amarelo | +1 ponto/dia no histogram |
| > 60°C | CRÍTICO | 🔴 Vermelho | +3 pontos/dia no histogram |
| > 80°C | CRÍTICO | 🔴 Vermelho | Alerta imediato na tabela alerts |

---

## Bucket S3 para Firmwares

```text
s3://termosense-firmware/
├── v1.0.0/
│   └── firmware.bin
├── v2.0.0/
│   └── firmware.bin
└── latest/
    └── firmware.bin
```

---

## Custos Estimados (180k dispositivos)

### Premissas

| Parâmetro | Valor |
|-----------|-------|
| Dispositivos ESP32 | 180.000 |
| Leituras por dispositivo/dia | 48 (1 a cada 30 min) |
| Envios por dispositivo/dia | 48 (batch de 3 leituras) |
| Mensagens totais/mês | **259.200.000** |

### Detalhamento de Custos

| Serviço | Item | Custo/mês |
|---------|------|-----------|
| **AWS IoT Core** | | |
| | Conectividade (48 conexões/dia × 180k) | $10.37 |
| | Mensagens Publish (259.2M) | $259.20 |
| | OTA via MQTT | $0.00 |
| | Rules Engine | $38.88 |
| | **Subtotal IoT Core** | **$308.45** |
| **DynamoDB** | | |
| | Write (Provisioned 3k WCU) | $129.60 |
| | Storage (~23GB) | $5.75 |
| | Alertas + Histogram | $19.25 |
| | **Subtotal DynamoDB** | **$154.60** |
| **Lambda** | Expansão de batch | $5.00 |
| **S3** | Firmwares OTA | $5.00 |
| **CloudWatch** | Logs + Métricas | $15.00 |
| **Vercel** | Dashboard (Free Tier) | **$0.00** |
| | | |
| **TOTAL** | | **$488.05/mês** |

### Custo por Dispositivo

| Métrica | Valor |
|---------|-------|
| Custo mensal total | $488.05 |
| **Custo/dispositivo/mês** | **$0.0027** |
| Custo/dispositivo/ano | $0.0324 |
| Custo anual total | $5,856.60 |