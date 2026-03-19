const db = require("../config/db");

/*
 Obtener todos los productos
*/
exports.getProducts = (req, res) => {

    const sql = "SELECT * FROM products";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

/*
 Crear producto
*/
exports.createProduct = (req, res) => {

    const {
        nombre,
        descripcion,
        colores,
        tallas,
        estado,
        existencia,
        categoria_id
    } = req.body;

    const sql = `
        INSERT INTO products 
        (nombre, descripcion, colores, tallas, estado, existencia, categoria_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        nombre,
        descripcion,
        colores,
        tallas,
        estado,
        existencia,
        categoria_id
    ], (err, result) => {

        if (err) {
            console.log(err); // 👈 para debug
            return res.status(500).json(err);
        }

        res.json({
            message: "Producto creado correctamente",
            id: result.insertId
        });
    });
};

/*
 Actualizar producto
*/
exports.updateProduct = (req, res) => {

    const { id } = req.params;
    const {
        nombre,
        descripcion,
        colores,
        tallas,
        estado,
        existencia,
        categoria_id
    } = req.body;

    const sql = `
        UPDATE products 
        SET nombre=?, descripcion=?, colores=?, tallas=?, estado=?, existencia=?, categoria_id=?
        WHERE id=?
    `;

    db.query(sql, [
        nombre,
        descripcion,
        colores,
        tallas,
        estado,
        existencia,
        categoria_id,
        id
    ], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({ message: "Producto actualizado correctamente" });
    });
};

/*
 Eliminar producto
*/
exports.deleteProduct = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM products WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({ message: "Producto eliminado correctamente" });
    });
};