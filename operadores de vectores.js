use tech
db.restaurantes.find()

// addToSet
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$addToSet: {"comidas" : "mojarra frita"}}
)


//push
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$push: {"sedes" : "Tunal"}}
)


// pop
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$pop: {"sedes" : 1}}
)


//pull
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$pull: {"sedes": "Suba"}}
)


// pullAll
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$pullAll: {"sedes": ["Suba", "Bosa"]}}
)



// MODIFICADORES

//each

db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$push : {"sedes": {$each : ["Tunal", "Chapinero"]}}}
)


// position
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    {$push: {"comidas": {$each : ["la trucha"], $position : 0}}}
)



//slice
db.restaurantes.find(
    {"cliente" : "Santiago Lopez"},
    {"sedes": {$slice : 3}}
)


// sort
db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    { $push: {"sedes": { $each : [], $sort : 1}}}
)

db.restaurantes.updateOne(
    {"cliente" : "Santiago Lopez"},
    { $push: {"comidas": { $each : [], $sort : -1}}}
)

db.restaurantes.find()