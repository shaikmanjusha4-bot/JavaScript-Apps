//apply method
const sInfo = {
  sDetails: function (qualificatoin, mobilenumber) {
    return (this.rollno + " " + this.name + " " + qualification+ " " + mobilenumber);
  }
};
const stu ={
     rollnumber:90,
     name:"manjusha",

};
console.log(sInfo.sDetails.apply(stu["btech",1234567890]));