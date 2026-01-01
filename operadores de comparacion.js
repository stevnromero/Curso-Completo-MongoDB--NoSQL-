use tech
db.registro_ventas.find().pretty()
db.users.find().pretty()
db.ventas.find().pretty()

// igual que
db.registro_ventas.find({usuario_email: {$eq : "usuario1@correo.com"}})

// desigual de 
db.registro_ventas.find({estado: {$ne : "pagado"}})

// mayor que
db.users.find({edad: {$gt: 30}})

// mayor o igual que
db.users.find({edad: {$gte: 45}})

// menor que
db.users.find({"direccion.numero" : {$lt : 600}})

// menor o igual que
db.users.find({"direccion.numero" : {$lte : 677}},{direccion : 1})

// combinacion
db.users.find({"direccion.numero" : {$lt : 600, $gt : 300}},{direccion : 1})

// in
db.ventas.find({"sku" : {$in : ['SKU-1', "SKU-3"]}})

// nin
db.ventas.find({"sku" : {$nin : ["SKU-1", "SKU-3"]}})