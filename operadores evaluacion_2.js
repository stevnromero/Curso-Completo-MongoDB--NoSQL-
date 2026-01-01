
use tech
// jsonSchema
db.singer.find().pretty()

db.createCollection("singer ", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "cancion", "estatura"],
      properties: {
          nombre: {
          bsonType: "string",
          description: "Debe ser un string y es obligatorio"
        },
        cancion: {
          bsonType: "string",
          description: "Debe ser un string y es obligatorio"
        },
        estatura: {
          bsonType: "number",
          description: "Debe ser numérica y es obligatoria"
        }
      }
    }
  }
})

db.singer.insertOne({
    "nombre" : "karol g",
    "cancion" : "ay dios mio",
    "estatura" : 1.60
})


// mod
db.users.find().pretty()
db.users.find({
    edad : {$mod : [3, 0]}
})


// text
db.users.createIndex({ "nombre" : "Usiario1"})
db.users.find({
    $text : {$search : "Usuario2"}
})


// where
db.users.find({
    $where : "this.edad > 29"
})

db.users.find({
  $where: function () {
    return this.edad > 29;
  }
})
