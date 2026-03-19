const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");

// obtener productos
router.get("/products", productController.getProducts);

// crear producto
router.post("/products", productController.createProduct);

// actualizar producto
router.put("/products/:id", productController.updateProduct);

// eliminar producto
router.delete("/products/:id", productController.deleteProduct);

module.exports = router;