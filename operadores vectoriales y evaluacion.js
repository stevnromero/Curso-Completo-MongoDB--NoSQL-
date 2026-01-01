use sample_mflix
use steven
db.getCollection("movies").find({})

//regex
db.movies.find({"awards.text": {$regex : /^Won.*/}}, {"awards.text" :1 })


// all
db.movies.find({genres: {$all : ["Drama", "Crime"]}}, {genres : 1})


// size
db.movies.find({"cast" : {$size : 3}}, {genres : 1, cast : 1, runtime : 1})



// elemMatch
db.getCollection("elements").find({})
db.elements.find({embedding : {$elemMatch : {"value": {$gt : 0.90}, "dim": {$eq : NumberInt(1)}}}})