# Dockerfile com passo de DEBUG
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# --- PASSO DE DEBUG ---
# O comando abaixo vai listar todos os arquivos e pastas que o Docker está vendo.
RUN ls -la
# --- FIM DO PASSO DE DEBUG ---

# Copia TODO o conteúdo da sua pasta 'src' para dentro do contêiner
COPY src/ .

CMD ["node", "server.js"]