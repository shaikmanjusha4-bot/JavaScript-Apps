//loops in javascript
//for loop
for(let i=1;i<=10;i++)
    console.log(i)
//while loop
let j=1;
while(j<=10) {
    console.log(j);
j++;
}
//do while loop
let k=1;
do{
    console.log(k);
    k++
}
while(k<=10)
//new loops in ES6
//"for in"and "for of" are new loops
//these loops are used to retrive data from iterables(used to handle multiple of data examples are strings,arrays)
let p_names=["samsung","redmi","vivo","realme"]
for(let names in p_names)
    console.log(p_names[names])
let empinfo={eid:1001,ename:"kamal",esalary:60000}
for(let info in empinfo)
    console.log(empinfo[info])
//hoe to retrive from strings
let clgname="vignan";
for(let name in clgname)
    console.log(clgname[name])
