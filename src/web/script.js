document.addEventListener('DOMContentLoaded', () => {
    const nomeInput = document.getElementById('nome');
    const diasLetivosInput = document.getElementById('diasLetivos');
    const tipoTurmaSelect = document.getElementById('tipoTurma');
    const totalFaltasInput = document.getElementById('totalFaltas');
    const faltasJustificadasInput = document.getElementById('faltasJustificadas');
    const calcularBtn = document.getElementById('calcular');
    const resultadoDiv = document.getElementById('resultado');
    const statusLine = document.getElementById('status-line');
    const frequenciaLine = document.getElementById('frequencia-line');
    const listaHistorico = document.getElementById('lista-historico');

    function exibirResultado(statusText, frequenciaText, classe) {
        resultadoDiv.className = classe;
        statusLine.textContent = statusText;
        frequenciaLine.textContent = frequenciaText;
    }

    function adicionarAoHistorico(statusText, frequenciaText, classe) {
        const novoItem = document.createElement('li');
        novoItem.textContent = `${statusText} - ${frequenciaText}`;
        novoItem.className = classe;
        listaHistorico.appendChild(novoItem);
    }

    calcularBtn.addEventListener('click', () => {
        const nome = nomeInput.value.trim();
        const diasLetivos = parseInt(diasLetivosInput.value);
        const tipoTurma = tipoTurmaSelect.value;
        const totalFaltas = parseInt(totalFaltasInput.value);
        const faltasJustificadas = parseInt(faltasJustificadasInput.value);
        
        let aulasPorDia = 0;
        if (tipoTurma === 'eja') {
            aulasPorDia = 4;
        } else if (tipoTurma === 'regular') {
            aulasPorDia = 5;
        }

        if (nome === '' || tipoTurma === '') {
            exibirResultado('Por favor, preencha o nome do aluno e selecione a turma.', '', 'mensagem-erro');
            return;
        }

        if (isNaN(diasLetivos) || diasLetivos <= 0) {
            exibirResultado('O número de dias letivos deve ser um valor válido e maior que zero.', '', 'mensagem-erro');
            return;
        }

        if (isNaN(totalFaltas) || totalFaltas < 0) {
            exibirResultado('O número de faltas deve ser um valor válido e não pode ser negativo.', '', 'mensagem-erro');
            return;
        }
        
        if (isNaN(faltasJustificadas) || faltasJustificadas < 0) {
            exibirResultado('O número de faltas justificadas deve ser um valor válido e não pode ser negativo.', '', 'mensagem-erro');
            return;
        }

        if (faltasJustificadas > totalFaltas) {
            exibirResultado('O número de faltas justificadas não pode ser maior que o total de faltas.', '', 'mensagem-erro');
            return;
        }
        
        const totalAulas = diasLetivos * aulasPorDia;
        const faltasReais = totalFaltas - faltasJustificadas;

        if (faltasReais > totalAulas) {
            exibirResultado(`O número de faltas reais (${faltasReais}) não pode ser maior que o total de aulas (${totalAulas}).`, '', 'mensagem-erro');
            return;
        }

        const presenca = totalAulas - faltasReais;
        const porcentagem = (presenca / totalAulas) * 100;

        const elegivel = porcentagem >= 75;

        const statusText = `${nome} ${elegivel ? 'está elegível!' : 'não está elegível.'}`;
        const frequenciaText = `Frequência: ${porcentagem.toFixed(2)}%.`;

        const classe = elegivel ? 'elegivel' : 'nao-elegivel';
        
        exibirResultado(statusText, frequenciaText, classe);
        adicionarAoHistorico(statusText, frequenciaText, classe);

        const dadosDoAluno = {
            nome,
            diasLetivos,
            totalFaltas,
            faltasJustificadas,
            frequencia: porcentagem,
            elegivel
        };

        fetch('http://localhost:5000/api/alunos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosDoAluno)
        })
        .then(response => response.json())
        .then(data => {
            console.log('Dados salvos no back-end:', data);
        })
        .catch(error => {
            console.error('Erro ao enviar dados para o back-end:', error);
        });
    });

    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            statusLine.textContent = '';
            frequenciaLine.textContent = '';
            resultadoDiv.className = '';
        });
    });
});