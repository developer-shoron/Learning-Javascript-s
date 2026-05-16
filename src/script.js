// Learn Javascript Var Let Const 

// On there Var ES5 varriable action 

// and Let and const Es6 action varriable 


// a=12; //This way is like bug never use this 
// var a;
// var a =12; 
// let a =12;
// const a =12;



// Declaretion and Initialization 


// var a; // declaretion 
// a=12; Initialization 
// var a =12; declaretion and initialization 



// let b =12; // declaretion and initialization 
//  b = 14; // redeclaretion
//  console.log(b) // print method




// Temprorary red one 
// console.log(a);
//  let a =12;








 
// Hoisting Impact Per Type 
  // its controversial topic and hoisting 3 varabble ei hoy


//   let a= 10;
//   {
//     let a =20;
//     console.log("Insdie :",a);
//   }


//   console.log("Outside",a)




// arrays Object Function   er mane holo brackats er modhe jekono value er mne eta holo refernce
//  []     {}      ()




// Type of Primitive




// TType  Of Arith Matic Oparetor 

// + - / * % **



// Comparesion 

// == not strict comparison 
// === strict comparison 
// != not strict comparison 
// !== strict comparison 
// < 
// >
// <= >=


// Assigment Oparetor 
// = means assigments oparetor 
// =
// +=
// -=
// *=
// /=
// %=


// Logical Oparetor 
// && || ! 


// Unary Oparetor 
// + - ! typeof ++ -- 

// Ternary Oparetor 
// ?:



// Typeof Null er value bhul bole 
// typeof array ke object bole jeta kina bhul || jar karone tomake Instanceof use korbe sudu array and bull er jno 
// instanceof alaway's use kora hoy refrance value te 
// typeof use kora hoy premitive value te 
// refrence value ki ? ans holo brackts (){}[] arkm sokol value ke refrence value bole 


// practise question 


// let x=10;
// let y=20;

// if(x> 5 && y<25){
//   console.log("True")
// }else{
//   console.log("False")
// }
// Ans True 



// 2nd practise 

// let isadmin =true;
// let isloggedIn = false;

// if(isadmin || isloggedIn){
//   console.log("Access Granted")
// }else{
//   console.log("Access Denied")
// }
// Ans: Access Granted 


// 3rd practise 
// let temp=33;

// if(!(temp<30)){
//   console.log("Hot")
// }else{
//   console.log("Cold")
// }
// // Ans: Hot 



// 4th practice 
// let a =0;
// if(a){
//   console.log("Truthy")
// }else{
//   console.log("Flasy")
// }
// // Ans : Falsy | Karon 0 holo false value 



// 4th practice 
// let scroe = 78;

// let grade = scroe >=98 ? "A" : scroe >=75 ? "B" : scroe >= 60 ? 'C' : 'Fail';
// console.log(grade)
// Ans:B


// let loggedIn = true;
// let hastoken = false; 

// let login = loggedIn && hastoken ? "Access" : "Denay False"
// console.log(login)
// Ans : Denay False


// let a = 11
// a++
// console.log(a)
// ans : 12


// let a = 11;
// ++a
// console.log(a)
// ans : 11


// let a= 12;
// let b = a++;
// console.log(a,b)
// ans: 13 12

// let a= 12;
// let b = ++a;
// console.log(a,b)
// ans: 13 13



// let m =10
// console.log(m--); ans: 10
// console.log(m) ans: 9


// let n =5

// let result = n++ + ++n
// console.log(result)
// ans : 12 




// let likes =6000;

// function likepost (){
//   return ++likes
// }
// console.log(likepost()) ans : 6001
// console.log(likes) ans : 6001



// let count =5;

// if(count -- === 5){
//   console.log("Matched")
// }else{
//   console.log("Not Same ")
// }
// Ans is: Matched



// Control Flow Decision Making 
// if else else-if
// switch case 
// early return pattern 

 
// practise without early return 

// function getGrade(scroe){
//   if(scroe >=90 && scroe <= 100){
//     return 'A+'
//   }else if (scroe >= 80 && scroe <= 89){
//     return 'A'
//   }else if (scroe >= 70 && scroe <= 79){
//     return 'B'
//   }
//   else if (scroe >= 60 && scroe <= 69){
//     return 'c'
//   }else if (scroe >= 50 && scroe <= 59){
//     return 'D'
//   }else if (scroe >= 40 && scroe <= 49){
//     return 'E'
//   }else if (scroe >= 33 && scroe <= 39){
//     return 'F+'
//   }else if (scroe >= 0 && scroe <= 33){
//     return 'Fail'
//   }else{
//     return 'Enter Worng Number'
//   }
// }




// practise with early return || All Time Us This System When You Use If else in Fucntion ITs Easy To Understand And Provide Best and clean code 

// function getGrade(scroe){
//   if (scroe >= 90 && scroe <=100) return 'A+';
//   if (scroe >= 80 && scroe <= 89) return 'A';
//   if (scroe >= 70 && scroe <= 79) return 'B';
//   if (scroe >= 60 && scroe <= 69) return 'c' ;
//   if (scroe >= 50 && scroe <= 59) return 'D';
//   if (scroe >= 40 && scroe <= 49) return 'E';
//   if (scroe >= 33 && scroe <= 39) return 'F+';
//   if (scroe >= 0  && scroe <= 33) return 'Fail';
//   else return 'Enter Worng Number';
// }
// console.log(getGrade(80))





// No I make Rock Peaper Sezar logic || This IS the ay But It's Too long

// function rps (user, computer){
//   if(user === 'rock' && computer === 'sessor') return 'User';
//   if(user === 'sessor' && computer === 'rock') return 'Computer';
//   if(user === 'peaper' && computer === 'sessor') return 'Computer';
//   if(user === 'sessor' && computer === 'Peaper') return 'User';
//   if(user === 'peaper' && computer === 'rock') return 'User';
//   if(user === 'rock' && computer === 'Peaper') return 'Computer';
// }

// console.log(rps('rock', 'sessor'))




// Noww We are using some shorcut's to do this wwork 

function rps (user, computer){
  if(user === computer) return 'Equal Play Again'
    if(user === 'rock' && computer === 'sessor') return 'User';
    if(user === 'sessor' && computer === 'Peaper') return 'User';
    if(user === 'peaper' && computer === 'rock') return 'User';
    return "computer";
}
console.log(rps('sessor','rock'))








