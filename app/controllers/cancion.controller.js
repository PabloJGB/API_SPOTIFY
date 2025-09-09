// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Cancion = db.canciones;
const Op = db.Sequelize.Op;

// Create and Save a new song
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre_cancion, de lo contrario returna error
    if (!req.body.nombre_cancion) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a song, definiendo una variable con la estructura del request para luego solo ser enviada como parametro mas adelante. 
    const cancion = {
        nombre_cancion: req.body.nombre_cancion,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extencion: req.body.extencion,
        album: req.body.album,
        year: req.body.year,
        // utilizando ? nos ayuda a indicar que el paramatro puede ser opcional dado que si no viene, le podemos asignar un valor default
    };

    // Save a new song into the database
    Cancion.create(cancion)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the song."
            });
        });
};

// Retrieve all song from the database.
exports.findAll = (req, res) => {
    const nombre_cancion = req.query.nombre_cancion;
    var condition = nombre_cancion ? { nombre_cancion: { [Op.iLike]: `%${nombre_cancion}%` } } : null;

    Cancion.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving products."
            });
        });
};

// Find a single Cancion by nombre_cancion
exports.findOne = (req, res) => {
    const nombre_cancion = req.params.nombre_cancion;

    Cancion.findOne({
        where: { nombre_cancion: nombre_cancion }
    })
    .then(data => {
        if (data) {
            res.send(data);
        } else {
            res.status(404).send({
                message: `No se encontró la canción con nombre: ${nombre_cancion}`
            });
        }
    })
    .catch(err => {
        res.status(500).send({
            message: "Error al recuperar la canción con nombre_cancion=" + nombre_cancion
        });
    });
};



// Update a Tutorial by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Cancion.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "song was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update song with id=${id}. Maybe song was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating song with id=" + id
            });
        });
};

// Delete a song with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Cancion.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "song was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete song with id=${id}. El cancion no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete song with id=" + id
            });
        });
};

// Delete all Clients from the database.
exports.deleteAll = (req, res) => {
    Cancion.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Products were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all products."
            });
        });
};

// find all active Products, basado en el atributo status vamos a buscar que solo los productos activos
exports.findAllStatus = (req, res) => {
    Cancion.findAll({ where: { status: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving products."
            });
        }); 
};