db.registro_ventas.find()

//updateMany()

db.registro_ventas.updateMany(
  { usuario_email: "usuario1@correo.com" }, 
  {
    $inc: {
      "productos.$[].cantidad": 2
    },
    $inc: {
        "total" : 10
    }
  }
)
