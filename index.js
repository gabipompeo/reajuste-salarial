const express = require('express');
const app = express();

const PORT = 3000;

// ROTA PRINCIPAL
app.get('/', (req, res) => {

    const { idade, sexo, salario_base, anoContratacao, matricula } = req.query;

    // Se não enviou parâmetros, mostra instruções
    if (!idade || !sexo || !salario_base || !anoContratacao || !matricula) {
        return res.send(`
            <html>
            <head>
                <title>Reajuste Salarial</title>
                <style>
                    body {
                        font-family: Arial;
                        text-align: center;
                        margin-top: 50px;
                    }
                    .box {
                        border: 1px solid #ccc;
                        padding: 20px;
                        width: 60%;
                        margin: auto;
                        border-radius: 10px;
                    }
                </style>
            </head>
            <body>
                <div class="box">
                    <h1>Sistema de Reajuste Salarial</h1>
                    <p>Informe na URL os seguintes dados:</p>
                    <p>
                    http://localhost:3000/?idade=18&sexo=F&salario_base=1700&anoContratacao=2014&matricula=12345
                    </p>
                </div>
            </body>
            </html>
        `);
    }

    // Conversões
    const idadeNum = parseInt(idade);
    const salarioNum = parseFloat(salario_base);
    const anoNum = parseInt(anoContratacao);
    const matriculaNum = parseInt(matricula);
    const sexoUpper = sexo.toUpperCase();

    // ================= VALIDAÇÕES =================

    if (isNaN(idadeNum) || idadeNum <= 16) {
        return res.send("<h2>Erro: A idade deve ser maior que 16 anos.</h2>");
    }

    if (sexoUpper !== "M" && sexoUpper !== "F") {
        return res.send("<h2>Erro: O sexo deve ser 'M' ou 'F'.</h2>");
    }

    if (isNaN(salarioNum) || salarioNum <= 0) {
        return res.send("<h2>Erro: O salário base deve ser um número válido.</h2>");
    }

    if (isNaN(anoNum) || anoNum <= 1960) {
        return res.send("<h2>Erro: O ano de contratação deve ser maior que 1960.</h2>");
    }

    if (isNaN(matriculaNum) || matriculaNum <= 0) {
        return res.send("<h2>Erro: A matrícula deve ser maior que zero.</h2>");
    }

    // ================= CÁLCULO =================

    const anoAtual = new Date().getFullYear();
    const anosEmpresa = anoAtual - anoNum;

    let percentual = 0;
    let valorTempo = 0;

    // Faixa 18-39
    if (idadeNum >= 18 && idadeNum <= 39) {
        if (sexoUpper === "M") {
            percentual = 0.10;
            valorTempo = anosEmpresa <= 10 ? -10 : 17;
        } else {
            percentual = 0.08;
            valorTempo = anosEmpresa <= 10 ? -11 : 16;
        }
    }

    // Faixa 40-69
    else if (idadeNum >= 40 && idadeNum <= 69) {
        if (sexoUpper === "M") {
            percentual = 0.08;
            valorTempo = anosEmpresa <= 10 ? -5 : 15;
        } else {
            percentual = 0.10;
            valorTempo = anosEmpresa <= 10 ? -7 : 14;
        }
    }

    // Faixa 70-99
    else if (idadeNum >= 70 && idadeNum <= 99) {
        if (sexoUpper === "M") {
            percentual = 0.15;
            valorTempo = anosEmpresa <= 10 ? -15 : 13;
        } else {
            percentual = 0.17;
            valorTempo = anosEmpresa <= 10 ? -17 : 12;
        }
    }

    let novoSalario = salarioNum + (salarioNum * percentual);
    novoSalario += valorTempo;

    // ================= RESPOSTA =================

    res.send(`
        <html>
        <head>
            <title>Resultado</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    margin-top: 40px;
                    background-color: #f4f4f4;
                }
                .card {
                    background: white;
                    padding: 20px;
                    width: 60%;
                    margin: auto;
                    border-radius: 10px;
                    box-shadow: 0px 0px 10px #ccc;
                }
                .novo {
                    color: green;
                    font-size: 22px;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Resultado do Reajuste</h1>
                <p><strong>Idade:</strong> ${idadeNum}</p>
                <p><strong>Sexo:</strong> ${sexoUpper}</p>
                <p><strong>Anos na empresa:</strong> ${anosEmpresa}</p>
                <p><strong>Salário base:</strong> R$ ${salarioNum.toFixed(2)}</p>
                <h2 class="novo">Novo salário: R$ ${novoSalario.toFixed(2)}</h2>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});