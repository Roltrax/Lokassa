const mysql = require("mysql2");

// crear conexión
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "store"
});

// conectar
connection.connect((err) => {
    if (err) {
        console.error("Error conectando a la base de datos:", err);
        return;
    }

    console.log("Conectado a MySQL");
});

module.exports = connection;