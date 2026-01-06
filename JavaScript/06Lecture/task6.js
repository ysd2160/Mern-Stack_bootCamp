
//         # JavaScript Loop Practice Tasks 

// ## 1–5: Basic `for` loop tasks
// 1. Print numbers from 1 to 10. 
// for (let i = 1; i <=10; i++) {
//     console.log(i);


// } 
// 2. Print even numbers between 1 and 20.
// for (let i = 1; i <=20; i++) {
//     if(i%2==0){
//         console.log(i);

//     }


// } 

// 3. Print odd numbers between 1 and 20. 
//  for (let i = 1; i <=20; i++) {
//     if(i%2!==0){
//         console.log(i);

//     } 
// } 

// 4. Print numbers from 10 to 1 in reverse order.
//  for (let i = 10; i >=1; i--) {
//         console.log(i);
// }   
// 5. Calculate the sum of numbers from 1 to 50. 
// let sum=0; 
//  for (let i = 1; i <=50; i++) {
//      sum=sum+i;
//     } 
//     console.log(sum);

// ## 6–10: `while` loop tasks
// 6. Print numbers from 1 to 15 using `while`.  
// let i=1;
// while(i<=15){
//     console.log(i);
//     i++
// }
// 7. Print all multiples of 3 between 1 and 30 using `while`. 
// let i=1;
// while(i<=30){
// if(i%3==0){
//     console.log(i);
// }
// i++;
// } 
// 8. Calculate the factorial of a number using `while`.
// let i=1; 
// let fact=1;
// while(i<=5){
// fact*=i++
// }
// console.log(fact);

// 9. Print Fibonacci series up to 50 using `while`.  


// 10. Print numbers from 50 down to 1 using `while`.
// let i=50
// while(i>=1){
// console.log(i);
// i--;

// }  

// ## 11–15: `do...while` loop tasks

// 11. Print numbers from 1 to 10 using `do...while`. 
// let i=1;
// do {
//     console.log(i);
//     i++;

// } while (i<=10);
// 12. Print even numbers between 2 and 20 using `do...while`.
// let i=1;
// do {
//     if(i%2==0){
//    console.log(i);
//     }
//     i++;

// } while (i<=20);

// 13. Calculate the sum of numbers from 1 to 20 using `do...while`.
// let i=1;
// let sum =0;
// do {
//     sum+=i
//     i++;

// } while (i<=20);
// console.log(sum);


// 14. Print all odd numbers from 1 to 15 using `do...while`. 

// let i=1;
// do {
//     if(i%3==0){
//    console.log(i);
//     }
//     i++;

// } while (i<=15);
// 15. Print numbers from 10 down to 1 using `do...while`.  

// ## 16–20: `for...of` loop tasks
// 16. Iterate over an array of numbers `[1, 2, 3, 4, 5]` and print each number. 
// let arr = [1,2,3,4,5]
// for (const element of arr) {
//     console.log(element);

// } 
// 17. Iterate over an array of names `["Alice", "Bob", "Charlie"]` and print a greeting. 
// let arr = [1,2,3,4,5]
// for (const element of arr) {
//     console.log('hello!',element); 
// } 
// 18. Calculate the sum of numbers in an array `[5, 10, 15, 20]`. 
// let arr = [5, 10, 15, 20]
// let sum=0;
// for (const element of arr) {
//    sum = sum + element;

// } 
// console.log(sum);

// 19. Print only the even numbers from an array `[3, 4, 7, 10, 12]`. 
// let arr = [3, 4, 7, 10, 12]

// for (const element of arr) {
//   if(element%2==0){
//     console.log(element);

//   }
// } 


// 20. Concatenate all strings in an array `["Hello", " ", "World"]`. 
// let str = "" 
// let arr = ["Hello", " ", "World"]
// for (const element of arr) {
//     str+=element;
// }
// console.log(str);



// ## 21–24: `for...in` loop tasks
// 21. Iterate over an object `{name: "Alice", age: 25, city: "Delhi"}` and print keys and values. 

// let obj={name: "Alice", age: 25, city: "Delhi"}
// for (const key in obj) {   
//    console.log(obj[key]);

// } 
// 22. Sum all numeric values of an object `{a: 10, b: 20, c: 30}`.  
// let obj={a: 10, b: 20, c: 30}
// let sum=0;
// for (const key in obj) {   
//   sum+=obj[key]

// }
// console.log(sum);

// 23. Print all keys of an object `{x: 1, y: 2, z: 3}`. 
// let obj ={x: 1, y: 2, z: 3}
// for (const key in obj) {
//    console.log(obj[obj]);

// }

// 24. Print all values of an object `{fruit: "Apple", color: "Red"}`.
// let obj=  {fruit: "Apple", color: "Red"}
// for (const key in obj) {
//     console.log(obj[key]);  
// }

// ## 25–27: `forEach` loop tasks

// 25. Use `forEach` to print all elements of `[1, 2, 3, 4, 5]`.
// let arr =  [1, 2, 3, 4, 5]
// arr.forEach(e=>{
//     console.log(e);

// })
// 26. Use `forEach` to calculate the sum of `[10, 20, 30]`. 
// let sum =0;
// let arr =[10,20,30] 
// arr.forEach(e=>{
//     sum+=e
// })
// console.log(sum);

// 27. Use `forEach` to print each name in `["John", "Jane", "Jim"]` with its index.
// let arr = ["John", "Jane", "Jim"] 
// arr.forEach((e,i)=>{
//     console.log(e,i);

// })

// ## 28. Print 10 types of pattern on your own and explain during the lecture 
// for (let i = 1; i < 5; i++) {
//   for (let j =1 ; j <= i; j++) {
//    console.log('hello');
//   }

  
// }




        // greet()


        // function greet() {
        //     console.log("Hello");
            
        // }
        


        // greetArr()
        // const greetArr = function () {
        //     console.log("Namaste");
            
        // }