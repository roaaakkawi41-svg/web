let name = "malak";
let age = 18;

//console.log(name);
//console.log(age);

//if(age >= 18){
  //  console.log("true");
//}else{
 //   console.log("false");
//}

//for(let i = 1; i <= 10; i++) {
//    console.log("hello");
//}

//let y = "malak";
//console.log(`hello ${y}`);

//let x = "arabiat";
//console.log(`hello ${x}`);

//let ur1 = "hello " + name;
//console.log(ur1);
 //let search = "aqaba ";
//let ur2 = `https://nominatim.openstreetmap.org/search?q=${search}&format=jsonv2`;
//let ur3 = "https://nominatim.openstreetmap.org/search?q=" +search+ "$format=jsonv2";

//console.log(ur2);
//console.log(ur3);

//function printWelcome(){
//console.log("malak")
//console.log("hello")
//console.log("jordan")
//}
//printWelcome()
//printWelcome()
//printWelcome()

//function printWelcomeMassage(){
//console.log("hello" + name)
//console.log("Welcome to tarmeez channel")
//console.log("How are you ?")
//}

//printWelcomeMassage("malak")
 //   printWelcomeMassage("sarah")

//var name1 = ""
//var students = [
//["azooz","sarah","malak"],
//[15,16,17,18]
//["2000","2001","2002","2003"]
//]

//alert("Welcome to Weather Website");
//function myFun (num1,num2){
//console.log(num1,num2);


//myFun(2,4);

let x=9;
let student1={

    fname:"Malak",
    lname:"arabiat",
age:"18",
printname : function(){
    console.log(this.fname+this.lname)
}

}
    console.log(student1);
    console.log(student1.printname());

    btn1.addEventListener("click",fun);
    function fun(){

        alert("hello");
    }

    input1.addEventListener("input",function2);
    function function2(){

    }
    input1.addEventListener("input",function2);
    function function2(){


        let a = document.getElementById("input1").value
        console.log(a);
        document.getElementById("btn1").innerText=a;
    }