//arrays in js
//ways to create array
let p_names = ["realme","redmi","vivo","samsung"];//literal syntax
let prices = new Array(20000,30000,40000,50000);//object syntax
//to get array values
console.log(p_names[3]);
for (let names of p_names)
{
    console.log(names);
}
//using for each method
let names = p_names.forEach(
    (val) => {
    console.log(val);
}
)
//to add elements
//push method,unshift method and splice method
p_names.push("oneplus");
for (let names of p_names) 
    {
        console.log(p_names);
    }
p_names.unshift("poco");
for (let names of p_names) {
     console.log(p_names);
}
p_names.splice(2,0,"oppo","moto")
for (let names of p_names) 
    {
        console.log(p_names);
    }
    //to remove elements methods are pop method,shify,splice
    p_names.pop();
    for(let names of p_names)
    {

        console.log(names)
    }

    p_names.shift();
    for (let names of p_names) {
      console.log(names);
    }

    p_names.splice(2,1);
    for (let names of p_names) {
      console.log(names);
    }

   // delete p_names[3]
    //for (let names of p_names) {
      //console.log(names);
    //}
    //portin of an array
    //slice method
    console.log(p_names.slice(2,4))
    console.log(p_names.slice(-4,-2));
//to search
//indexof,last indexof,includes,find
console.log(p_names.indexOf("realme"));
//sort
console.log(p_names.sort());
console.log(p_names.reverse())
//array advacements methods(ES6)
//reduce method
let sum=prices.reduce((total,value)=>{
    return total+value;

});
console.log(sum);
//map method is used for reduce the price
let offerprice = prices.map((value)=>{
    return value-5000;
});
console.log(offerprice);
//to concate
let pnames1=["moto","poco"];
console.log(p_names.concat(pnames1));
//spread operator
let brands=[...p_names,...pnames1];
