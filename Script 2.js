// Busqueda principal
db.ventas.find()

// min 
db.ventas.updateOne(
    {"sku" : "SKU-1"},
    {$min: {
        "stock": 15
    }}
)
db.ventas.findOne()



//max
db.ventas.updateOne(
    {"sku" : "SKU-1"},
    {$max: {
        "stock": 150
    }}
)
db.ventas.findOne()


//currentDate
db.ventas.updateOne(
    {"sku" : "SKU-1"},
    {$currentDate: {"fecha" : true}}
)
db.ventas.findOne()



// rename

db.ventas.updateOne(
    {"sku" : "SKU-1"},
    {$rename: {"proveedor.nombre" : "nombre_proveedor"}}
)
db.ventas.findOne()