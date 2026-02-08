# Frontend (Next.js)

## Requisitos

- Node.js (recomendado: 20+)
- npm (recomendado) **ou** yarn
- Conta AWS com acesso ao DynamoDB (para modo produção)

> Observação: este projeto contém `package-lock.json` e `yarn.lock`. Para evitar conflitos de dependências, use **apenas um** gerenciador (preferencialmente `npm`).

## Instalação

1. Entre na pasta do frontend:

```bash
cd src/frontend
```

2. Instale as dependências:

### Com npm (recomendado)

```bash
npm install
```

### Com yarn

```bash
yarn
```

3. Configure variáveis de ambiente:

```bash
cp .env.example .env.local
```

---

## Configuração AWS (DynamoDB)

Para rodar o frontend com dados reais, é necessário configurar o DynamoDB na AWS. Siga os passos abaixo:

### 1. Criar as tabelas no DynamoDB

Acesse o console da AWS em **DynamoDB > Tables** e crie as 4 tabelas abaixo:

| Nome da Tabela           | Partition Key     | Sort Key           |
|--------------------------|-------------------|--------------------|
| `termosense_alerts`      | `id` (String)     | -                  |
| `termosense_data`        | `id` (String)     | `sample_time` (Number) |
| `termosense_histogram`   | `id` (String)     | `warning_points` (Number) |
| `termosense_transformers`| `signature` (String) | -               |

> **Dica:** Use as configurações padrão (On-demand capacity) para desenvolvimento.

### 2. Criar credenciais IAM

1. No console AWS, vá em **IAM > Users > Create user**
2. Crie um usuário com acesso programático
3. Anexe a policy `AmazonDynamoDBFullAccess` (ou crie uma policy customizada mais restritiva)
4. Salve o **Access Key ID** e **Secret Access Key**

### 3. Configurar variáveis de ambiente

Edite o arquivo `.env.local` com suas credenciais:

```env
# Desabilita modo mock para usar AWS real
MOCK_MODE=false

# Credenciais AWS
AWS_REGION=us-east-2
DYNAMODB_ACCESS_KEY_ID=sua_access_key_aqui
DYNAMODB_SECRET_ACCESS_KEY=sua_secret_key_aqui

# Nomes das tabelas (mantenha os padrões)
DYNAMODB_TRANSFORMERS_TABLE=termosense_transformers
DYNAMODB_DATA_TABLE=termosense_data
DYNAMODB_ALERTS_TABLE=termosense_alerts
DYNAMODB_HISTOGRAM_TABLE=termosense_histogram
```

---

## Rodar local (sem AWS, com dados mockados)

Este modo evita qualquer chamada ao DynamoDB e responde com dados simulados nas rotas `/api/*`.

```bash
npm run dev:local
```

Acesse: <http://localhost:3000>

---

## Rodar com AWS (DynamoDB real)

1. Certifique-se de ter configurado a AWS conforme a seção acima
2. No `.env.local`, confirme que `MOCK_MODE=false`
3. Suba o frontend:

```bash
npm run dev
```

Acesse: <http://localhost:3000>

---

## Troubleshooting

| Problema | Solução |
|----------|---------|
| Erro de dependências | Apague `node_modules` e reinstale com **um** gerenciador (npm ou yarn) |
| Erro de conexão com AWS | Verifique se as credenciais no `.env.local` estão corretas |
| Modo mock ativado indesejado | Use `npm run dev:local` ou confirme `MOCK_MODE=true` |
| Tabelas não encontradas | Verifique se os nomes das tabelas no `.env.local` correspondem às criadas na AWS |
