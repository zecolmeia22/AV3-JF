const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const PORT = 5000;


app.use(express.static(path.join(__dirname, 'web')));


app.use(express.json());


mongoose.connect('mongodb://mongodb:27017/bolsa-presenca')
  .then(() => {
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
  })
  .catch((error) => {
    console.error('Erro ao conectar com o banco de dados:', error);
  });


const alunoSchema = new mongoose.Schema({
  nome: String,
  diasLetivos: Number,
  totalFaltas: Number,
  faltasJustificadas: Number,
  frequencia: Number,
  elegivel: Boolean,
  dataVerificacao: { type: Date, default: Date.now }
});

const Aluno = mongoose.model('Aluno', alunoSchema);


app.post('/api/alunos', async (req, res) => {
  console.log('Recebida requisição para salvar aluno. Dados:', req.body);

  try {
    const { nome, diasLetivos, totalFaltas, faltasJustificadas, frequencia, elegivel } = req.body;
    const novoAluno = new Aluno({
      nome,
      diasLetivos,
      totalFaltas,
      faltasJustificadas,
      frequencia,
      elegivel
    });
    await novoAluno.save();
    console.log('Aluno salvo com sucesso no banco de dados!'); 
    res.status(201).send({ message: 'Dados do aluno salvos com sucesso!' });
  } catch (error) {
    console.error('ERRO AO SALVAR NO BANCO DE DADOS:', error);
    res.status(500).send({ message: 'Erro ao salvar os dados do aluno.', error: error.message });
  }
});


app.get('/', (req, res) => {
    res.redirect('/index.html');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
