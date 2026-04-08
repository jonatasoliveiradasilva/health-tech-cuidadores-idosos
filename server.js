const express = require("express");

const { conectarBanco } = require("./database");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send(

        `
            <body style="font-family: Arial, sans-serif">
                <h1>HealthTech</h1>
                <h2>Pessoas Cuidadoras de Idosos</h2>
                <p>
                    Endpoint que leva aos pacientes cadastrados:
                    <code>/pacientes</code>
                </p>
            </body>
        `
    );
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});

app.get("/pacientes", async (req, res) => {

    const db = await conectarBanco();

    const pacientes = await db.all(`SELECT * FROM pacientes`);

    res.json(pacientes);
});

app.get("/pacientes/:id", async (req, res) => {

    const { id } = req.params;

    const db = await conectarBanco();

    const pacienteEspecifico = await db.all(`SELECT * FROM pacientes WHERE id = ?`, [id]);

    res.json(pacienteEspecifico);
});

app.post("/pacientes", async (req, res) => {

    const { nome, idade, data_nascimento, nome_responsavel, nivel_autonomia } = req.body;

    const db = await conectarBanco();

    await db.run(

        `
            INSERT INTO pacientes (nome, idade, data_nascimento, nome_responsavel, nivel_autonomia) VALUES
            
            (?, ?, ?, ?, ?)

        `, [nome, idade, data_nascimento, nome_responsavel, nivel_autonomia]
    );
});

app.put("/pacientes/:id", async (req, res) => {

    const { id } = req.params;

    const { nome, idade, data_nascimento, nome_responsavel, nivel_autonomia } = req.body;

    const db = await conectarBanco();

    await db.run(
        
        `
            UPDATE pacientes SET nome = ?, idade = ?, data_nascimento = ?, nome_responsavel = ?, nivel_autonomia = ?, WHERE id = ?
        `,

        [nome, idade, data_nascimento, nome_responsavel, nivel_autonomia, id]
    );
});

app.delete("/pacientes/:id", async (req, res) => {

    const { id } = req.params;

    const db = await conectarBanco();

    await db.run(`DELETE FROM pacientes WHERE id = ?`, [id]);
});
