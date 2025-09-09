module.exports = app => {
    const canciones = require("../controllers/cancion.controller.js");
    var router = require("express").Router();
    // Create a new Client
    router.post("/create/", canciones.create);
    // Retrieve all Client
    router.get("/", canciones.findAll);
    // Retrieve all published Client
    router.get("/status", canciones.findAllStatus);
    // Retrieve a single Client with id
    router.get("/:nombre_cancion", canciones.findOne);
    // Update a Client with id
    router.put("/update/:id", canciones.update);
    // Delete a Client with id
    router.delete("/delete/:id", canciones.delete);
    // Delete all Cliente
    router.delete("/delete/", canciones.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/song", router);
};