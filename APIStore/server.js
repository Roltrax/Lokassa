const express = require("express");
const app = express();

app.use(express.json());

// rutas
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productsRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

app.use("/api", authRoutes);
app.use("/api", productRoutes);
app.use("/api", categoryRoutes);

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});