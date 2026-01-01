use steven
db.mybases.find().pretty()
db.elements.find().pretty()

// expr
db.mybases.find({$expr : {$gte: ["$edad", "$direccion.numero"]}}).pretty()



