//async
//await logic
let movie_rating =() =>{
return new Promise((resolve,reject) => {
      let rating = 4.5;
      if(rating >4){
        resolve("good movie");
      }
      else {
        resolve("waste of our time");
      }
    });
}
    //how to call promise with asyncawait
    const movie_result = async() => {
        try {
            const result = await movie_rating();
            console.log(result)
        }
        catch(error) {
            console.log(error);
        }
        
    }
    movie_result();