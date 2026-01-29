// question 1
// let count = 0;
// let num = 5483;
// while(num>0){
// num = Math.floor(num/10)
// count++
// }
// console.log(count)


// question 2
// let sum = 0;
// let num = 54893;
// while(num>0){
//   let digit = num % 10;
//     sum = sum + digit;
//     num = Math.floor(num/10);
// }
// console.log(sum)


// // question 1 important
// for(let i = 1; i<=15;i++){
//     console.log(i)
// }
// // 2
// for(let i = 20; i>=1;i--){
//     console.log(i)
// }

// //3
// for(let i = 0; i<=30; i++){
//     if(i%2===0){
//         console.log(i)
//     }
// }
// //4
// for(let i = 1; i<=25;i++){
//     console.log(i)
// }
// //5
// for(let i = 0; i<=50; i++){
//     if(i%5===0){
//         console.log(i)
//     }
// }


// paractic 1
// let sum = 0;
// for(let i = 1; i<=30;i++){
//     sum = sum + i;
// }
// console.log(sum);

// 2
// let count = 0;
// for(let i = 1; i<=30;i++){
// if(i % 2 !==0){
// count++;
// }
// }
// console.log(count)


// question 1
// let sum = 0;
// for(let i =1; i<=50;i++){
// sum = sum + i;
// }
// console.log(sum);

// question 2
// let count = 0;
// for(let i = 1; i<=100; i++){
//     if(i%2===0){
//         count++;
//     }
// }
// console.log(count);

// question 3
// let sumOdd= 0;
// for(let i = 1; i<=30; i++){
//     if(i%2!==0){
//         sumOdd = sumOddsssss+i
//     }
// }
// console.log(sumOdd)

// question 4
// let count = 0;
// for(let i = 1; i<=100; i++){
//     if(i%5===0){
//         count++;
//     }
// }
// console.log(count)

// question 5
// let sum = 0;
// for(let i = 1; i<=60; i++){
//     if(i%3===0){
//         sum = sum+i
//     }
// }
// console.log(sum)

// for(let i = 1; i<=1000; i++){
//     console.log("Good morning🐼")
// }

// 

// for(let i = 0; i<=100; i++){
//     if(i%2===0){
//         console.log(i)
//     }
// }

// while loop
// let i = 0;
// while(i<=100){
//     if(i%2===0){
//         console.log(i);
//     }
//         i++

// }
let game = 50;
let userNumber = prompt("Enter the number");
while(userNumber!=game){
    userNumber = prompt("your value is not same return try again")
}
alert("congratulation your number is same ")