//objects in js
const movieinfo = {
    title:"Akhanda2",
    hero:"Balayya",
    director:"Boyapati"
}
//how to get
console.log(movieinfo.director)
console.log(movieinfo["hero"])
//for in 
for( let info in movieinfo){
    console.log(movieinfo[info]);
}
//advanced methods
//Object.keys is new method
Object.keys(movieinfo).forEach((key)=>{
    console.log(key)
})
//Object.values
Object.values(movieinfo).forEach((val) => {
    console.log(val)
})
//object.entries
Object.values(movieinfo).forEach((entry) => {
    console.log(entry[0] + " " + entry[1])
});
for(let[info,infovalue] of Object.entries(movieinfo)){
    console.log(info
     + " " + infovalue);
}
//nested object
const myObj ={
    name:"jonh",
    age:30,
    cars: [
        {name:"Ford",models:["fiesta","focus","mustang"]},
        {name:"gmw",models:["320","X3","X5"]},
        {name:"flat",modles:["500","panda"]}
    ]
        }
    
  console.log(myObj.cars[0].models);  
//cart object
const cartitems={
    product:[{pid:1001,pname:"drome",price:2000}
        ,{pid:1002,pnmae:"Ac",price:30000}
    ],
    shippingaddress:
    {street:"gandistreet",area:"guntur",pincode:522007},
    userinfo: {name:"sana",id:675},
};
console.log(cartitems.userinfo.name)



