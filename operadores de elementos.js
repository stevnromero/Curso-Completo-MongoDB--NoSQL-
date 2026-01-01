// exists
db.servers.find().pretty()
db.servers.find({backup : {$exists : true}})
db.servers.find({backup : {$exists : false}})
db.servers.find({backup: null, puerto : 27018},{backup : 1, nombre : 1})
db.servers.find({backup : {$exists : true, $ne : false}})
db.servers.find().count()



// type
db.getCollection("mybases").find()
db.mybases.find({edad : {$type: "int"}, email : {$type : "string"}}, {edad : 1, email : 1})