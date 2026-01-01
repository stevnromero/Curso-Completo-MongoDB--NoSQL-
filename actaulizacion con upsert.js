db.deportes.find()

db.deportes.updateOne(
  {
    marca: "umbro",
    producto: "tennis",
    cliente: "steven",
    lugar : "Bogotá D.C.",
    precio : 300000
  },
  {
    $set: { telefono: "3012933055" },
    $setOnInsert: { creadoEn: new Date() }
  },
  { upsert: true }
)


// replaceOne
db.deportes.replaceOne(
    {cliente : "facundo"},
    {cliente : "Facundo", producto : "sudaderas", marca : "Nike", creadoEn : new Date(), telefono : "3120346234"},
    {upsert: true}
)


// con variables

var filter = {"producto" : "maletas grandes"};
var document = {
    "cliente" : "Alejandra", 
    "ciudad" : "Bogotá D.C.",
    "producto" : "maletas grandes",
    "marca" : ["velez", "gucci", "totto"],
    "precio" : 250000
};
db.deportes.replaceOne(filter, document);

