# 📌 QRCode & Password Generator (Node.js)

Este projeto é uma aplicação **Node.js** de linha de comando que permite:

- ✅ Gerar **QR Codes** diretamente no terminal.  
- 🔑 Criar **senhas seguras e aleatórias** com base em permissões de caracteres definidas.  

---

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)  
- [prompt](https://www.npmjs.com/package/prompt) – entrada de dados no terminal  
- [qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal) – geração de QR Codes  
- [chalk](https://www.npmjs.com/package/chalk) – estilização de mensagens no terminal  

---

## 📂 Estrutura do Projeto

```
qrcode-nodejs/
├── package.json
├── .env
└── src/
    ├── index.js
    ├── Prompts-schemes/
    │   └── prompts-main.js
    ├── services/
    │   ├── qrcode/
    │   │   └── create.js
    │   └── password/
    │       └── create.js
    └── utils/
        └── permisions.js
```

---

## ⚙️ Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/FranciscoVitorNunes/qrcode-nodejs.git
   cd qrcode-nodejs
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o arquivo `.env`:
   ```env
   LENGTH=12
   ```

   > `LENGTH` define o tamanho da senha gerada.

---

## ▶️ Como Usar

Execute o projeto com:

```bash
npm start
```

No terminal você poderá escolher entre:

1. **Gerar QR Code** – insira o link ou texto, e o QR será exibido no terminal.  
2. **Gerar Senha** – será criada uma senha forte com base nas permissões configuradas.  

---

## 📖 Exemplo de Uso

### 🔲 Gerar QR Code
```bash
? O que deseja fazer? (1 - QRCode | 2 - Password): 1
Digite o link: https://github.com/
```

Saída:
```
QR Code gerado com sucesso:

████████████████████████████████████████████
████ ▄▄▄▄▄ █▀▄▀█ ▄▄▄▄▄ ██ ▄▄▄▄▄ ████████████
████ █   █ █▀█▄█ █   █ ██ █   █ ████████████
████ █▄▄▄█ █ ▀ ▄ █▄▄▄█ ██ █▄▄▄█ ████████████
████▄▄▄▄▄▄▄█▄█▄█▄▄▄▄▄▄▄██▄▄▄▄▄▄▄████████████
```

---

### 🔑 Gerar Senha
```bash
? O que deseja fazer? (1 - QRCode | 2 - Password): 2
```

Saída:
```
Senha gerada: k9!RmX#2@fZp
```

---

## 👤 Autor

Feito por **Vitor**  
 
---


