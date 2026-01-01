db.embedded_movies.find().pretty()
db.movies.find().pretty()

// or, nor
db.embedded_movies.find({$or : [{year : 1970}, {rated : "R"}]},{year : 1, rated : 1 })
db.embedded_movies.find({$nor : [{year : 1936}, {rated : "APPROVED"}]},{year : 1, rated : 1 })


// null



// and
db.embedded_movies.find({$and : [{rated : "PASSED"}, {runtime : {$gt : 120}}]}, {rated : 1, runtime : 1})


// not
db.embedded_movies.find({num_mflix_comments : {$not :{$gt : {num_mflix_comments : 2}}}}, {num_mflix_comments : 1})


use steven
db.servers.find().pretty()

// null
db.servers.find({backup : null})
db.servers.find({backup : {$ne : null}})
db.servers.find({backup : {$exists : true}}, {backup: 1, puerto : 1, ram : 1})
db.servers.find({backup : {$exists : false}}, {puerto : 1, ram : 1})
db.servers.find({$and : [{backup : null}, {activo : {$exists : true}}]}, {activo : 1, backup : 1})