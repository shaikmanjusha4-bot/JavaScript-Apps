const student_details= () => {
    console.log("studentinfo");
    setTimeout(()=>{
        let roll_no=[1,2,3,4];
        console.log(roll_no);
        setTimeout((roll_num)=>{
            const data = {
                "sname":"manju",
                "qualification":"btech",

            }
            console.log(`name is ${data.sname} 
                qualification is ${data.qualification}
            rollnumber ${roll_num}`);
        },2000,roll_no[1]);
    },2000);

}
student_details();