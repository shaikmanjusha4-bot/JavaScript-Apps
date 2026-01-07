//multilines strings
// back tick

let desc =`Location: Vadlamudi, Guntur District, Andhra Pradesh.
Affiliation & Affiliated to JNTU Kakinada, approved by NAAC A+ Grade, 
ISO 9001:2015 certified, NBA accredited for several programs`
console.log(desc);
//string interpolation

let firstname = "Manjusha"
let lastname = "Shaik"
console.log (`${firstname} ${lastname}`);
// array destructing
let pnames=["realme","vivo","lg"];
let [brand1,brand2,brand3]= pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieinfo={
    moviename:"bahubali",
    director:"rajamoli",
    producer:"shobu",
};
let{moviename,director,producer}=movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);









