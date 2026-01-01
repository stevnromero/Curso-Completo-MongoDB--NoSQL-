use tech

// Set 
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$set: {"comidas": ["mojarra frita", "ceviches"], "total a pagar" : 150000}, },
    {
        upsert : true
    }
)
db.restaurantes.find()


// unset

db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez" },
    {$unset: {
        "telefono" : "3125792468"
    }}
)

db.restaurantes.find()

//inc
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez" },
    {$inc: {
        "total a pagar" : 30000
    }}
)
db.restaurantes.find()


//mul

db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$mul: {
        "total a pagar" : 1.21
    }}
)
db.restaurantes.find()