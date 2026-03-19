let users = [];

exports.register = (req, res) => {

    const { username, password } = req.body;

    const userExists = users.find(u => u.username === username);

    if (userExists) {
        return res.json({
            message: "El usuario ya existe"
        });
    }

    users.push({ username, password });

    res.json({
        message: "Usuario registrado correctamente"
    });
};

exports.login = (req, res) => {

    const { username, password } = req.body;

    const user = users.find(u => u.username === username);

    if (!user || user.password !== password) {
        return res.status(401).json({
            message: "Error en la autenticación"
        });
    }

    res.json({
        message: "Autenticación satisfactoria"
    });
};