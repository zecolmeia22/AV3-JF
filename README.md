# Sistema de Calculadora de Frequência - Bolsa Presença

## 1. Descrição do Projeto
Este é um sistema web completo para calcular a frequência de alunos e verificar sua elegibilidade para o benefício escolar "Bolsa Presença". A aplicação permite inserir os dados do aluno, como dias letivos e faltas, e salva um histórico de cada verificação em um banco de dados.

O sistema foi desenvolvido utilizando Node.js com Express para o back-end, MongoDB como banco de dados, e HTML, CSS e JavaScript puro para o front-end. Toda a aplicação é containerizada com Docker e Docker Compose, garantindo um ambiente de desenvolvimento e execução padronizado e fácil de configurar.

## 2. Tecnologias Utilizadas
* **Front-end:** HTML5, CSS3, JavaScript (ES6+)
* **Back-end:** Node.js, Express.js, Mongoose
* **Banco de Dados:** MongoDB
* **Ambiente:** Docker, Docker Compose

## 3. Pré-requisitos
Para executar este projeto, você precisará ter apenas uma ferramenta instalada na sua máquina:

* **Docker Desktop:** Certifique-se de que ele esteja instalado e **em execução** no seu sistema.

## 4. Instruções de Instalação e Execução
Com o **Docker Desktop** aberto e rodando, siga os passos abaixo no seu terminal (como o PowerShell ou CMD):

#### Clone ou baixe o projeto:
Certifique-se de que todos os arquivos do projeto (`server.js`, `Dockerfile`, `docker-compose.yml`, etc.) estejam em uma única pasta no seu computador.

#### Navegue até a pasta do projeto:
Use o comando `cd` para entrar no diretório onde os arquivos do projeto estão salvos.
```bash
# Exemplo:
cd C:\Users\Felipe\OneDrive\Documentos\sistema_bolsa_presenca
```

#### Construa e inicie os contêineres:
Execute o comando abaixo. Na primeira vez, ele fará o download das imagens necessárias (pode demorar um pouco). Nas vezes seguintes, será quase instantâneo.
```bash
docker-compose up --build
```

#### Aguarde a inicialização:
O terminal exibirá os logs dos serviços. Aguarde até que as seguintes mensagens apareçam, confirmando que tudo está funcionando:
```
Conexão com o banco de dados estabelecida com sucesso!
Servidor rodando em http://localhost:5000
```
O sistema agora está 100% online e pronto para uso!

## 5. Como Usar a Aplicação
#### Acesse a calculadora:
Abra o seu navegador de internet (Chrome, Firefox, etc.) e acesse o seguinte endereço:
[http://localhost:5000](http://localhost:5000)

#### Preencha os dados do aluno:
* Insira o nome completo do aluno.
* Informe o total de dias letivos do período.
* Selecione a turma (EJA ou Regular).
* Informe o total de faltas e o número de faltas justificadas.

#### Calcule e Salve:
* Clique no botão "**Calcular**".
* O resultado (se o aluno está elegível ou não e sua frequência) será exibido abaixo do formulário.
* Ao mesmo tempo, um registro dessa verificação será salvo automaticamente no banco de dados.

## 6. Como Parar a Aplicação
Quando terminar de usar o sistema, volte ao terminal onde os logs estão sendo exibidos e pressione as teclas `Ctrl + C`. Em seguida, para garantir que todos os contêineres e redes sejam removidos, execute o comando:
```bash
docker-compose down
```
Isso desligará o sistema completamente. Seus dados no banco de dados serão mantidos e estarão disponíveis da próxima vez que você iniciar a aplicação com `docker-compose up`.