const sqlite3 = require("sqlite3");

const { open } = require("sqlite");

const conectarBanco = async () => {

    const db = await open({
        filename: "./database.db",
        driver: sqlite3.Database,
    });

    await db.exec(

        `
            CREATE TABLE IF NOT EXISTS pacientes (

                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT,
                idade INTEGER,
                data_nascimento TEXT,
                nome_responsavel TEXT,
                nivel_autonomia TEXT
            );
        `
    );

    const pacientes = await db.get(`SELECT COUNT(*) as total FROM pacientes`);

    if (pacientes.total === 0) {

        await db.exec(

            `
                INSERT INTO pacientes (nome, idade, data_nascimento, nome_responsavel, nivel_autonomia) VALUES
                
                ("Maria Aparecida Souza", 78, "1947-03-15", "Carlos Souza", "Dependente"),
                ("José Ferreira Lima", 82, "1943-11-02", "Ana Lima", "Parcial"),
                ("Antônia Silva Santos", 75, "1950-07-21", "Marcos Santos", "Independente"),
                ("João Batista Oliveira", 80, "1945-01-10", "Fernanda Oliveira", "Dependente"),
                ("Francisca Mendes Rocha", 77, "1948-09-05", "Paulo Rocha", "Parcial")
            `
        );
    }

    return db;
}

module.exports = { conectarBanco };
