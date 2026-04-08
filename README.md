# Health Tech

# Pessoas Cuidadoras de Idosos

## 📌 Sobre o Projeto

## 📸 Captura de Tela

<img
    src="./screenshot.png"
    alt="Captura de Tela (HealthTech)"
/>

## 🚀 Tecnologias Utilizadas

<p align="left">
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/express.png"
        title="Express"
    />
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/node_js.png"
        title="Nodejs"
    />
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/postman.png"
        title="Postman"
    />
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/sqlite.png"
        title="SQLite/SQLite3"
    />
</p>

## ▶️ Como Rodar o Projeto

Siga os passos abaixo para rodar a aplicação localmente:

1. **Clone esse repositório:**

   ```
   git clone https://github.com/jonatasoliveiradasilva/health-tech-cuidadores-idosos

   cd health-tech-cuidadores-idosos
2. **Instale as dependências:**

   ```
   npm install
3. **Inicie o servidor de desenvolvimento:**

   ```
   npm run dev   
**Acesse a aplicação no navegador:** http://localhost:3000/

## 🗄️ Banco de Dados

O banco de dados é criado automaticamente ao inicar o projeto

```
database.db
```

## 📋 Estrutura da Tabela (pacientes)

| Campo            | Descrição                           |
| ---------------- | ----------------------------------- |
| id               | Idenficador único                   |
| nome             | nome da pessoa                      |
| idade            | Quantos anos tem                    |
| data_nascimento  | Data do nascimento                  |
| nome_responsavel | Pessoa responsável                  |
| nivel_autonomia  | Dependente, Independente ou Parcial |

## 🔗 Endpoints

### 📍 Rota inicial

```
GET /
```
Retorna uma página HTML com informações da API

### 📄 Listar pacientes

```
GET /pacientes
```

### 🔍 Buscar paciente (id)

```
GET /pacientes/:id
```

Ex: <code>/pacientes/1</code>

### ➕ Criar paciente

```
POST /pacientes
```

### ✏️ Atualizar paciente

```
PUT /pacientes/:id
```

### ❌ Deletar paciente

```
DELETE /pacientes/:id
```
