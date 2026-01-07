//validation logic
function valiadate() {
  //request data gathering logic
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let confirmpassword = document.getElementById("confpass").value;
  let mobile_no = document.getElementById("mobile").value;
  let email=document.getElementById(email).value;
  let regex = /[a-z][A-Z]/;
  let mbregex = /[0-19]{10}/
  //validaton logic
  if (username == "") {
    alert("please enter username.");
    return false;
  }

  if (password == "") {
    alert("please enter password");
    return false;
  }

  if (password.length < 8 || password.length > 12) {
    alert("password should be minimum 8 characters and maximum 12 charcters");
    return false;
  }

  if (!regex.test(password)) {
    alert("password should be combination of small and capital letters");
    return false;
  }

  if(confirmpassword != password){
    alert("please confirm the password")
  }

  if(mobile_no =""){
    alert("mobile number should contain 10 numbers")
    return false;
  }

  if(!mbregex.test(mobile_no)){
    alert("mobile number contain 10 numbers");
    return false;
  }

  if(email=""){
    alert("enter your email");
    return false;
  }
  if(!email.include(".com")){
    alert("email is inavlid");
    return false;
  }
  
  return true;
}
