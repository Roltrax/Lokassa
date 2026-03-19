const db = require("../config/db");

/*
 Obtener categorías
*/
exports.getCategories = (req, res) => {

    const sql = "SELECT * FROM categories";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

/*
 Crear categoría
*/
exports.createCategory = (req, res) => {

    const { nombre, descripcion } = req.body;

    const sql = `
        INSERT INTO categories (nombre, descripcion)
        VALUES (?, ?)
    `;

    db.query(sql, [nombre, descripcion], (err, result) => {

        if (err) {
            console.log(err); // 👈 debug
            return res.status(500).json(err);
        }

        res.json({
            message: "Categoría creada correctamente",
            id: result.insertId
        });
    });
};