//functions in js
function showMessage() {
    console.log("hi");
}
showMessage()
//function with parameters
function sumofNumbers(a,b) {
    console.log(a+b);
}
sumofNumbers(10,20)
//return a value from function
function mulofNumbers(a,b){
    return a*b;

}
let X=mulofNumbers(10,20);
console.log(X);
//ES 6 new functons(arrow function)
const arrowDemo = () => {
    console.log("arrow function demo");

}
arrowDemo();
//arrow function with parameters
const addNumbers=(a,b)=>{
    console.log(a+b);
}
addNumbers(10,70);
//arrow functon in a simple way
const addNums1 = (a=13,b=78) => a+b;
let ans=addNums1(17,90);
console.log(ans);
//with return
const mulNums1 = (a,b) => {return a*b}
console.log(mulNums1(34,78));
//without parameters
const divNums=(a,b)=>a/b
console.log(divNums(60,3));
let printnumbers=(a,b,...c)=>
{
console.log(a);
console.log(b);
console.log(...c);
}
printnumbers(10,20,30,40,50);
//default parameters
let sumnumbers = (a=10,b) =>
{
    console.log(a+b);
}
sumnumbers(40);
