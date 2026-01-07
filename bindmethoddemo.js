const movieInfo = {
    movieDetails:function() {
        return this.heroname+" "+this.villanname;
    }
};
const pushpa = {
    heroname:"alluarjun",
    villanname:"fahad fassil",
};
let res = movieInfo.movieDetails.bind(pushpa);
console.log(res());