db.users.find().pretty()

// insertMany()
db.users.insertMany([
    {
    "_id" : "40f4a883-c5d7-467c-8083-6fb707bb27c0",
    "nombre" : "Usuario2",
    "email" : "usuario2@correo.com",
    "activo" : true,
    "edad" : NumberInt(29),
    "roles" : [
        "user"
    ],
    "direccion" : {
        "calle" : "Av. Principal",
        "numero" : NumberInt(677),
        "ciudad" : "CDMX",
        "pais" : "MX"
    },
    "telefonos" : [
        "555-1234",
        "555-5678"
    ],
    "fecha_registro" : "2025-12-25T03:19:43.465148"
},
{
    "_id" : "8ad3b9d0-e481-4e77-8e47-08ed329f9014",
    "nombre" : "Usuario3",
    "email" : "usuario3@correo.com",
    "activo" : true,
    "edad" : NumberInt(49),
    "roles" : [
        "user"
    ],
    "direccion" : {
        "calle" : "Av. Principal",
        "numero" : NumberInt(210),
        "ciudad" : "CDMX",
        "pais" : "MX"
    },
    "telefonos" : [
        "555-1234",
        "555-5678"
    ],
    "fecha_registro" : "2025-12-25T03:19:43.465218"
},
{
    "_id" : "db970d03-2eac-4497-a4cf-93d311788a77",
    "nombre" : "Usuario4",
    "email" : "usuario4@correo.com",
    "activo" : true,
    "edad" : NumberInt(45),
    "roles" : [
        "user"
    ],
    "direccion" : {
        "calle" : "Av. Principal",
        "numero" : NumberInt(858),
        "ciudad" : "CDMX",
        "pais" : "MX"
    },
    "telefonos" : [
        "555-1234",
        "555-5678"
    ],
    "fecha_registro" : "2025-12-25T03:19:43.465275"
},
{
    "_id" : "3f0ac556-a589-4437-a295-a1d584ffef3e",
    "nombre" : "Usuario5",
    "email" : "usuario5@correo.com",
    "activo" : true,
    "edad" : NumberInt(20),
    "roles" : [
        "user"
    ],
    "direccion" : {
        "calle" : "Av. Principal",
        "numero" : NumberInt(717),
        "ciudad" : "CDMX",
        "pais" : "MX"
    },
    "telefonos" : [
        "555-1234",
        "555-5678"
    ],
    "fecha_registro" : "2025-12-25T03:19:43.465422"
}]
)


// deleteOne()
db.users.deleteOne({nombre : "Usuario5"})

// deleteMany()
db.users.deleteMany({activo : true})