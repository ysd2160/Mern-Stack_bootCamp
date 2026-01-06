// / Create a normal function that takes two numbers and returns their sum.
//  function sum(a,b){
//     return a+b;
//  }
//  console.log(sum(1,2));
 

// Write a normal function that checks whether a given number is even or odd.
//    function evenOrOdd(a){
//     if(a%2==0){
//         console.log('even');
        
//     }else{
//         console.log('odd');
        
//     }
//  }
// console.log(evenOrOdd(4));


// Create a normal function that takes an array of numbers and returns the largest value.
//   const returnLargestValue = function(arr){
// let largest=arr[0];
// for (let i = 1; i < arr.length; i++) {
//     if(arr[i]>largest){
//         largest=arr[i]
//     }
    
// }
// return largest;
//   }
// console.log(returnLargestValue([23,56,34]));

// Write a normal function that counts how many vowels are present in a given string.


// function countVowel(str){
// let count = 0;
// for (let i = 0; i < str.length; i++) {
//    if(str[i] =='a' || str[i] =='e' || str[i] =='i' || str[i] =='o' || str[i] =='u' ){
//     count++;
//    }
    
// }
// return count;
// }
// console.log(countVowel('shivam'));

// Create a normal function that prints numbers from 1 to N using a loop.
// function printNum(n){
//     for (let i = 1; i <= n; i++) {
//        console.log(i);
       
        
//     }
// }
// console.log(printNum(9));

// Create an arrow function that returns the square of a number.
// let squareNum = (n)=>{
// return n*n
// }
// console.log(squareNum(5));


// Write an arrow function that checks if a string is a palindrome.
// let palidrooneStr = (str)=>{
//     if(str===str.split('').reverse().join('')){
// console.log('yes');

//     }else{
//         console.log('no');
        
//     }
// }
// console.log(palidrooneStr('madam'));


// Create an arrow function that takes an array and returns the total sum of its elements.
// let sum=0;
// let sumArr = (array)=>{
// for (let i = 0; i < array.length; i++) {
//     sum+=array[i]
    
// }
// return sum
// }
// console.log(sumArr([1,2,3]));


// Write an arrow function that returns the length of the longest word in a sentence
// 
// let WordLength=(str)=>{
// let strArr = str.split(" ")
// let longestWordLength = 0
// for (const str of strArr) {
//    if(str.length>longestWordLength){
//     longestWordLength=str.length;
//    }
    
// }
// return longestWordLength
// }
// console.log(WordLength("this is a javascripts basics"));


// Create an arrow function that filters out negative numbers from an array.
// function removeNegativeNum(arr){
//     let newArr=[]
//     for (let i = 0; i < arr.length; i++) {
//        if(arr[i]>=0){
// newArr.push(arr[i])       }
        
//     }
//     return newArr;
// }
// console.log(removeNegativeNum([-4,6,4,-7,-1]));


// Write an anonymous function assigned to a variable that converts Celsius to Fahrenheit.
// function celciusToFarenhit(num){
//  return (num *(9/5)) + 32
// }
// console.log(celciusToFarenhit(32));

// Create an anonymous function that checks whether a number is prime.
// function isprime(num){
// if(num <=1)return false;
// for (let i = 2; i < num; i++) {
//     if(num%i==0){
//         return false
//     }
//    return true 
// }
// }
// console.log(isprime(9));


// Write an anonymous function that reverses a given string.
// function revreseString(str){
//     let reverseStr='';
//     for (let i = (str.length-1); i >= 0; i--) {
//       reverseStr+=str[i]
//     }
//     return reverseStr;
// }
// console.log(revreseString('shivam'));


// // Create an anonymous function that finds the factorial of a number using a loop.
// function factorial (num){
//     let fact=1;
//     for (let i = 1; i <= num; i++) {
//         fact*=i
        
//     }
//     return fact;
// }
// console.log(factorial(4));


// Write an anonymous function that counts how many times a specific value appears in an array.
// function valueCount(arr){
//     let count=0;
//     for (let i = 0; i < arr.length; i++) {
//        for (let j = 0; j < arr.length; j++) {
       
        
//        }
        
//     }
// }
// Write an IIFE that prints "JavaScript Functions Started" to the console.
// (function(){
//     console.log("JavaScript Functions Started" );
    
// })()

// Create an IIFE that calculates and logs the sum of numbers from 1 to 10.
// (function sumNum(n){
//     let sum=0;
//     for (let i = 1; i <= n; i++) {
//      sum+=i;  
//     }
//    console.log(sum);
   
// })(11)

// Write an IIFE that checks whether a hardcoded number is positive, negative, or zero.
// (function checkNum(n){
//    if(n>0){
//     console.log('num is positive');
//    }else if(n<0){
//     console.log('num is negative');
//    }else{
//     console.log('num is zero');
    
//    }
   
// })(11)

// Create an IIFE that reverses a hardcoded string and logs the result.
// (function revreseString(str){
//     let reverseStr='';
//     for (let i = (str.length-1); i >= 0; i--) {
//       reverseStr+=str[i]
//     }
//     console.log(reverseStr);
    
// })('deepak')

// Write an IIFE that creates an array, loops through it, and prints only even numbers.
// (function evenNum(arr){
// for (let i = 0; i < arr.length; i++) {
//  if(arr[i]%2==0){
//     console.log(arr[i]);
    
//  }
    
// }
// })([1,2,3,4])
