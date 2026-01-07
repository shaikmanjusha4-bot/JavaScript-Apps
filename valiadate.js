//validation logic
function valiadate(){
    //request data gathering logic
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;
    let regex = /[a-z][A-Z]/;
    //validaton logic
    if(username == ""){
        alert("please enter username.");
        return false;
    }
    if(password == ""){
        alert("please enter password");
        return false;
    }
    if(password.length<8 || password.length>12){
        alert("password should be minimum 8 characters and maximum 12 charcters");
        return false;
    }  
    if(!regex.test(password)){
        alert("password should be combination of small and capital letters");
        return false;
    }  
    return true;

}