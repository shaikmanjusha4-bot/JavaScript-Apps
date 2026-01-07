//without closure
let counter = 1;//local vaiable
const counterResult = () => {
    let counter = 0; //global variable
    counter+=1;
    return counter;
};

console.log(counterResult());
console.log(counterResult());
console.log(counterResult());