// console.log("Hello World, This is JavaScript Again!!");

// Variables

// let x = 10;
// console.log(x);
// x = 20;
// console.log(x);
// let y = null;
// console.log(y);

// Strings
// let name = "Min Min";
// console.log(name);

// Numbers
// let num = 10;
// console.log(num);

// let int = 10; // integer
// let float = 10.5; // float
// console.log(int + float);

// booleans
// let age = 30;
// let isGratuated = true;
// let isMarried = false;

// conditional statements

// if(age >= 18 && isGratuated === true && isMarried === false){
//     console.log("You are eligible to vote");
// }else{
//     console.log("You are not eligible to vote");
// }

// if(age >= 17 && !isGratuated && isMarried){
//     console.log("You are eligible to vote");
// }else{
//     console.log("You are not eligible to vote");
// }

// truthy, falsy -> o, null, underfied, false, NaN

// if(0){
//     console.log("truthy")
// }else {
//     console.log("falsy")
// }

// if([]){
//     console.log("truthy")
// }else {
//     console.log("falsy")
// }

// if(!100 + null){
//     console.log("truthy")
// }else {
//     console.log("falsy")
// }

// additional

// let a = "I am a string";
// let b = 10.5086e10;
// let c = 8650;
// let d = null;
// let e;
// let f = a + b + c + d + e;
// console.log(f);

// let g = 100;
// let h = null;
// console.log(g + h);

// NaN (Not a Number)

// Operators

// Assignment Operator

// let z = 50; // value assign in variable z
// console.log(z);

// // Arithmetic Operators (+  * / %)
// let i = 10;
// let j = 20;
// console.log(i + j);

// let k = 10;
// let l = 20;
// console.log(k - l);

// let m = 10;
// let n = 20;
// console.log(m * n);

// let o = 20;
// let p = 20;
// console.log(o / p); //စားလဒ်ကိုယူတာ

// let q = 20;
// let r = 20;
// console.log(q % r); //အကြွင်းကို ယူတာ

// task

// let num1 = 100;
// let num2 = 10;
// let num3 = 5;
// let num4 = 3;
// let num5 = 2;
// let num6 = num1 / num2 + num3 - num4 * num5;

// console.log(num6); // ??

// Comparison Operators (< > <= >= == === != !==)

// let a = 10;
// let b = 20;
// console.log(a < b);
// console.log(a > b);
// console.log(a <= b);
// console.log(a >= b);
// console.log(a == b);
// console.log(a === b);

// let c = 20;
// let d = 20;
// console.log(c == d);

// let c = "20";
// let d = 20;
// console.log(c == d); // value only, not data type

// let e = 20;
// let f = 20;
// console.log(e === f);

// let e = "20";
// let f = 20;
// console.log(e === f); // both value and data type

// ! (not)

// let g = "30";
// let h = 30;
// console.log( g != h);
// console.log( g !== h);

// Operator Precendence Table

// console.log((10*10)/10 + 9 - 2 * 3); // ??

// Logical Operators

// let age = 25;
// let isStudent = true;
// let isGraduate = true;

// AND Gate (&&) >> All true -> true, One flase -> false

// if( age >= 16 && isStudent === true && isGraduate === true){
//     console.log("You can apply job.")
// }else {
//     console.log("You cannot apply job.")
// }

// if( age >= 16 && isStudent === true && isGraduate === false){
//     console.log("You can apply job.")
// }else {
//     console.log("You cannot apply job.")
// }

// OR Gate (||) One true -> true, All false -> false

// if( age >= 18 || isStudent === true || isGraduate === true){
//     console.log("You can apply job.")
// }else {
//     console.log("You cannot apply job.")
// }

// if( age >= 20 || isStudent === true || isGraduate === false){
//     console.log("You can apply job.")
// }else {
//     console.log("You cannot apply job.")
// }

// if( age <= 25 || isStudent ===false || isGraduate === false){
//     console.log("You can apply job.")
// }else {
//     console.log("You cannot apply job.")
// }

// if( age >= 30 || isStudent === false || isGraduate === false){
//     console.log("You can apply job.")
// }else {
//     console.log("You cannot apply job.")
// }

// Not Gate (!) !true -> false, !false -> true

// if( age >= 25 || !isStudent && isGraduate){
//     console.log("You can apply this job.")
// }else {
//     console.log("You cannot apply this job.")
// }

// if( age = 15 && isStudent || !isGraduate){
//     console.log("You can apply this job.")
// }else {
//     console.log("You cannot apply this job.")
// }

// if( age = 15 && isStudent && !isGraduate){
//     console.log("You can apply this job.")
// }else {
//     console.log("You cannot apply this job.")
// }

// Ternary Operator

// let name = "Ye Min Htet";
// let age = 25;

// name === "Ye Min Htet" && age >=20 ? console.log(true) : console.log(false);
// name === "Min Min" || age < 20 ? console.log(true) : console.log(false);

// Array

// let arr = [1 , 2, 3,];

// console.log(arr);
// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);

// arr[3] = 4;
// console.log(arr);

// let names = ["Min Min", "Yair Yair", "Htet Htet"]
// let nameWithMg = names.map((name)=>{
//     return "Mg" + name;
// });
// console.log(nameWithMg);

// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let evenNumber = numbers.filter((num) => {
//     return num > 5;
// });
// console.log(evenNumber);

// Array of Objects (JSON - JavaScript Object Notation)

// let people = [
//   {
//     name: "Min Min",
//     age: 24,
//     isFA: true,
//   },

//   {
//     name: "Yair Yair",
//     age: 24,
//     isFA: false,
//   },

//   {
//     name: "Htet Htet",
//     age: 24,
//     isFA: true,
//   },
// ];

// console.log(people);

// let json = JSON.stringify(people);
// console.log(json);

// let arrOfObj = JSON.parse(
//   `[{"name":"Min Min","age":24,"isFA":true},{"name":"Yair Yair","age":24,"isFA":false},{"name":"Htet Htet","age":24,"isFA":true}]`,
// );
// console.log(arrOfObj);

// let isNotFA = people.filter((person) => {
//     return !person.isFA;
// });
// console.log(isNotFA);

// Object >> very important (Everything is Object in JavaScript)

// let obj = {
//     name: "Liam",
//     age: 22,
//     isStudent: true,
//     isMarried: false,
//     isSkill: {
//         skill1: "HTML",
//         skill2: "CSS",
//         skill3: "JavaScript"
//     },
//     fruits: [
//         "Mango", "Apple", "Banana"
//     ],
//     walk() {
//         console.log("I am walking.");
//     }
// }

// console.log(obj);
// console.log(obj.name);
// console.log(obj.age);
// console.log(obj.isStudent);
// console.log(obj.isMarried);
// console.log(obj.isSkill);
// console.log(obj.isSkill.skill1);
// console.log(obj.isSkill.skill2);
// console.log(obj.isSkill.skill3);
// console.log(obj.fruits.length);
// console.log(obj.fruits[0]);
// console.log(obj.fruits[1]);
// console.log(obj.fruits[2]);

// obj.walk();

// let myName = "YE MIN HTET";
// console.log(myName);
// console.log(myName.length);

// console.log(window.String("Liam").length);
// console.log(myName.toLocaleUpperCase());

// Function

// Function Statement

// function number(num1, num2){
//     return result = num1 + num2
// }
// let answer = number(30, 20);
// console.log(answer)

// function fun(){
//     console.log(age);
// }
// fun();

// function value(age, isStudent, isSkill, isMarried){
//     let result = age >= 18 && isStudent && isSkill && !isMarried;
//     return "Liam"
// }
// result = value(25, true, true, false);
// console.log(result);

// const name = "Mg Mg";
// const age = 25;
// const isStudent = true;
// const isProfessional = true;
// const isMarried = false;

// function giveAway(name, age, isStudent, isProfessional, isMarried){
//     return age >= 18 && !isStudent && !isProfessional && !isMarried;
// }
// const value1 = giveAway("Mg Mg", 26, true, true, false);
// const value2 = giveAway("Kyaw Kyaw", 26, true, false, false);
// const value3 = giveAway("Aung Aung", 26, true, true, false);

// if(value1){
//     console.log("Congratulations Mg Mg, You are a winner.");
// } else if(value2){
//     console.log("Well done Kyaw Kyaw, you are 1st runner up.");
// }else{
//     console.log("I am sorry Aung Aung, you are not select for this time.")
// };

// Arrow Function

// const fullScholarship = (age, examPassed, isGraduated) => {
//     return age >= 16 && examPassed && isGraduated;
// }
// const result = fullScholarship(20, true, false);
// if(result){
//     console.log("Congrtualtions, you got Full Scholarship.");
// }else {
//     console.log("We are sorry, you are not eligible.");
// }

// Callback Function

// function testing(fun){
//     let value = fun();
//     console.log(value);
// }
// testing(function(){
//     return "Hello There!"
// });

// function mutiplyAfterTwo(value){
//     let result = value();
//     return result * 2;
// };
// console.log(mutiplyAfterTwo(function(){
//     return (100/10) + 5 - 2 * 3;
// }));

// function calculate(number1, number2) {
//     let result = number2(num);
//     return result * 2;
// };
// console.log(calculate(100, function(num){
//     return num - 5;
// }));

// this() method -> window

// console.log(this);

// let person = {
//     name: "Liam",
//     age: 24,
// studying(){
// console.log(person.name + " is studying.")
//     console.log(this.name + " is studying.")
// },

// playing: () =>{
// console.log(this);
//     console.log(this.name + " is playing.")
// }
//     walk(){
//         console.log(this);
//         setTimeout(() => {
//             console.log(this)
//         }, 3000)
//     }
// };
// person.studying();
// person.walk();

// Conditional Statement
//if, else if, else

// let name = "Liam";
// let age = 24;

// if(age >= 18 && name === "Liam"){
//     console.log("You can vote.");
// }else if(age <= 18 && name === "Min Min"){
//     console.log("You can choose option.");
// }else{
//     console.log("You cannot vote.")
// }

// let name = "Min Min";
// let age = 24;

// if(age >= 18 && name === "Liam"){
//     console.log("You can vote.");
// }else if(age <= 18 && name === "Min Min"){
//     console.log("You can choose option.");
// }else{
//     console.log("You cannot vote.")
// }

// let name = "Min Min";
// let age = 24;

// if(age >= 18 && name === "Liam"){
//     console.log("You can vote.");
// }else if(age <= 18 || name === "Min Min"){
//     console.log("You can choose option.");
// }else{
//     console.log("You cannot vote.")
// }

// sync Vs Async

// Synchronus Way

// console.log(1);

// for(let i = 0; i < 10; i++){
//     console.log(i)
// }

// let result = 0;
// for(let i = 0; i < 100000; i++){
//     result = result + i;
// }
// console.log(result);

// console.log(3)

// function synchronus(){
//     let result = 0;
//     for(let i = 0; i < 100000000; i++){
//         result = result + i
//     }
//     console.log(result);
// }

// console.log(1)
// synchronus();
// console.log(3);

// Asynchronous Way

// function asynchronous(){
//     return new Promise((resolve, reject) => {
//         try{
//             let result = 0;
//             for(let i = 0; i < 1000000000; i++){
//             result = result + i;
//     }

//         resolve(result);

//         }

//         catch(e){
//             reject(e);
//         }
//     })
    
// }

// console.log(1);

// asynchronous().then((result) =>{
//     console.log(result);
// }).catch((e) => {
//     console.log(e);
// })

// console.log(3);

// function delay(ms) {
//     return new Promise((resolve) => {
//       setTimeout(resolve, ms);
//     });
//   }
  
//   function getCourse(id) {
//     return delay(600).then(() => {
//       const courses = {
//         1: { id: 1, name: "Laravel Basics", price: 49, seats: 3 },
//         2: { id: 2, name: "React Basics", price: 39, seats: 0 },
//       };
  
//       const course = courses[id];
//       if (!course) {
//         throw new Error("Course not found");
//       }
//       return course;
//     });
//   }
  
//   function chargeCard(amount) {
//     return delay(800).then(() => {
//       return { paid: true, amount, transactionId: "txn_1842" };
//     });
//   }
  
//   // Promise chain
//   function checkout(courseId) {
//     return getCourse(courseId).then((course) => {
//       if (course.seats < 1) {
//         throw new Error(course.name + " is full");
//       }
//       return chargeCard(course.price).then((payment) => {
//         return {
//           course: course.name,
//           total: payment.amount,
//           transactionId: payment.transactionId,
//         };
//       });
//     });
//   }
  
//   // Same steps with async/await. The function still returns a Promise.
//   async function checkoutAsync(courseId) {
//     const course = await getCourse(courseId);
  
//     if (course.seats < 1) {
//       throw new Error(course.name + " is full");
//     }
  
//     const payment = await chargeCard(course.price);
  
//     return {
//       course: course.name,
//       total: payment.amount,
//       transactionId: payment.transactionId,
//     };
//   }
  
//   console.log("1. Student clicked Pay");
  
//   checkoutAsync(1)
//     .then((order) => {
//       console.log("3. Enrolled:", order);
//     })
//     .catch((error) => {
//       console.log("3. Checkout failed:", error.message);
//     });
  
//   console.log("2. Page is still usable");

// function wait(ms) {
//     return new Promise((resolve) => {
//       setTimeout(resolve, ms);
//     });
//   }
  
//   function getCourse(id) {
//     return wait(600).then(() => {
//       const courses = {
//         1: { id: 1, name: "Laravel Basics", price: 49, seats: 3 },
//         2: { id: 2, name: "React Basics", price: 39, seats: 0 },
//       };
  
//       const course = courses[id];
  
//       if (!course) {
//         throw new Error("Course not found");
//       }
  
//       return course;
//     });
//   }
  
//   function chargeCard(amount) {
//     return wait(800).then(() => {
//       return {
//         paid: true,
//         amount: amount,
//         transactionId: "txn_1842",
//       };
//     });
//   }
  
  // async/await is the same sequence, written in a straight line.
  // checkout() still returns a Promise.
  // async function checkout(courseId) {
  //   const course = await getCourse(courseId);
  
  //   if (course.seats < 1) {
  //     throw new Error(course.name + " is full");
  //   }
  
  //   const payment = await chargeCard(course.price);
  
  //   return {
  //     course: course.name,
  //     total: payment.amount,
  //     transactionId: payment.transactionId,
  //   };
  // }
  
  // console.log("1. Student clicked Pay");
  
  // checkout(1)
  //   .then((order) => {
  //     console.log("3. Enrolled:", order);
  //   })
  //   .catch((error) => {
  //     console.log("3. Checkout failed:", error.message);
  //   });
  
  // console.log("2. Page is still usable");

  // function checkoutWithThen(courseId) {
  //   return getCourse(courseId).then((course) => {
  //     if (course.seats < 1) {
  //       throw new Error(course.name + " is full");
  //     }
  
  //     return chargeCard(course.price).then((payment) => {
  //       return {
  //         course: course.name,
  //         total: payment.amount,
  //         transactionId: payment.transactionId,
  //       };
  //     });
  //   });
  // }

  function fetchUser(id){
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if(id <= 0)
          return reject(new Error("Invalid User id"));
        resolve({
          id: id,
          name: "Liam",
          address: "Yangon"
        })
      },1000); // 1 second network delay
    });
  };

  // function fetchMenu(){
  //   return new Promise((resolve) => {
  //     setTimeout(() => {
  //       resolve(["Mohinga", "Shan Noddle", "Burgur"])
  //     },1500);
  //   });
  // }

  function placeHolder(user, dish){
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if(dish === "Sold out Dish")
          return reject(new Error("Dish sold out"));
        resolve(`Order confimr by ${dish} for ${user.name} in ${user.address}.`)
      }, 1000)
    })
  };

  // promise chain (.then)

  // fetchUser(1)
  // fetchUser(0)
  // .then((user) => placeHolder(user, "Mohinga"))
  // .then((mssg) => console.log("[then]", mssg))
  // .catch((err) => console.log("[then] error:", err.message))
  // .finally(() => console.log("[then] done"));

  // Async Await

  // async function runner() {
  //   try{
  //     let user = await fetchUser(1);
  //     let message = await placeHolder(user, "Mohinga");
  //     console.log(message)
  //   } catch(e) {
  //     console.log(e)
  //   }
  // }
  // runner();

  // let async fun = () => {
  //   try{
  //     let user = await fetchUser(1);
  //     let message = await placeHolder(user, "Shan Noddle");
  //     console.log(message);
  //   } catch(e){
  //     console.log(e);
  //   }
  // }
  // ();

  async (fun) => {
    try{
      let user = await fetchUser(1);
      let message = await placeHolder(user, "Shan Noddle");
      console.log(message);
    } catch(e){
      console.log(e);
    }
  }

  async(fun);


