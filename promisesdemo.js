//promises logic
const movie_rating = new Promise((resolve,reject) => {
    let rating = 3;
    if(rating>3){
        resolve("good movie");
    }
    else {
        reject("waste of our time");
    }
});
//call promises
movie_rating.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
});