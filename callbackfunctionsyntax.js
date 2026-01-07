//call back functon as anonmonous function
let prices = [20000,30000,50000,40000];
const newprices = prices.map((val)=>{
    return val-5000;
});
console.log(newprices);
//callback function with name
function sample(){
    console.log("Hi");
}
function demo(callback){
    return callback;
}
demo(sample());
