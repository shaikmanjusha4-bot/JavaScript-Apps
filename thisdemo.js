//this keyword
const empInfo = {
    efirstName : "manjusha",
    elastName : "shaik",
    fullName : function() {
        return this.efirstName + " "+ this.elastName;
    }
};
console.log(empInfo.fullName());