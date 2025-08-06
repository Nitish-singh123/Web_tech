// fullName="Nitish singh"
// console.log(fullName);
// isFollow="true"
// console.log(isFollow);

// const student={
//     fullName:"Maahi",
//     age:20,
//     cgpa:9.5,
//     isPass:false
// };

// const product={
//     title:"Ball pen",
//     rating:4,
//     offer:5,
//     price:434,
// };
// console.log(product["title"]);

// const profile={
//     username:"Nitish Singh",
//     isFollow:true,
//     followers:233,
//     following:435435
// };

// console.log(typeof profile["username"]);

//ternary operators
// let age=23;
// let result=(age>=23?"adult":"not adult");
// console.log(result);

//practise question
// let num=prompt("Enter a number:");
// if(num%5===0){
//     console.log(num,"is multiple of 5");
// }
// else{
//     console.log(num,"is not multiple of 5");
// }

//WAC which can give grades to stds according to their scores
// let score=78;
// if(score>=90 && score<=100){
//     console.log("Grade is A");
// }
// else if(score>=70 && score<=89){
//     console.log("Grade is B");
// }
// else if(score>=60 && score<=69){
//     console.log("Grade is C");
// }
// else if(score>=50 && score<=59){
//     console.log("Grade is D");
// }
// else if(score=0 && score<=49){
//     console.log("Fail");
// }


// for loop
// for(let i=1;i<=5;i++){
//     console.log("Nitish Singh");
// }

//sum of 1 to n numbers
//  let sum=0;
//  let n=100;
// for(let i=1;i<=n;i++){
//      sum=sum+i;
// }
// console.log("sum=",sum);

//while loop
// let i=1;
// while(i<=5){
//     console.log("Nitish");
//     i++;
//}

//do while loop
// let i=1;
// do{
//     console.log("Nitish");
//     i++;
// }while(i<=5);

//for of loop array and strings

// let str="Nitish";
// let count=0;
// for(let val of str){
//     console.log("val=",val);
//     count++;
// }
// console.log("size=",count);


//for in loop this is only for objects

// let std={
//     name:"Nitish",
//     age:25,
//     cgpa:9.5,
//     isPass:true
// };
// for(let key in std){
//     console.log("key=", key,"value=",std[key]);
// }

//print all even numbers from 1 to 100
// for(let i=0;i<=100;i+=2){
//     console.log(" Even Numbers=",i);
// }


//print all even no.s using if condition
// for(let num=0;num<=100;num+=2){
//     if(num%2==0)
//         console.log("Even no.s=",num);
//     else
//     console.log("Odd no.s=",num);
// }

//practise qs
// let gameNum=50;
// let userNum=prompt("Guess the number[1-100]");
// while(userNum!=gameNum){
//     userNum=prompt("You entered wrong num, guess again");
// }
// console.log("congratulations, you entered the right number");


/** Strings and their methods */
//practise qs
// let fullName=prompt("Enter your fullName");
// userName="@"+fullName+fullName.length;
// console.log(userName);

// let str="Nitish";
// str=str.length;
// console.log(str);//str lenght

// let str="maahi"
// console.log(str[0]);

// let std={
//     name:"Nitish",
//     age:25,
//     cgpa:9.5,
//     isPass:true
// };
// for(let key in std){   //for key in object
//     console.log("key=", key,"value=",std[key]);
// }

// console.log(`Name is ${std.name}\nage is ${std.age}`); //template literals

// let str1="Nitish";
// let str2="sonali";
// let newStr=str1.trim();
// console.log(newStr);
// console.log(str1.slice(2,5));
// console.log(str1 + str2);
// console.log(str1.concat(str2));
// console.log("N","S");
// console.log(str2.charAt(4));

//practise QS1 OF ARRAYS
// let marks=[85,97,44,37,76,60];
// sum=0;
// for (let val of marks) {
//     sum+=val;
// }
// let avg=sum/marks.length;
// // console.log(avg);
// console.log(`Average marks of the class is ${avg}`);

//practise qs
// let items=[250,645,300,900,50];
// let i=0;
// for(let val of items){
//     let offer=val/10;
//     items[i] =items[i]-offer;
// console.log(`Item's value after applying offer is ${items[i]}`);
// i++;
// }

// Alternative using for loop
// let items=[250,645,300,900,50];
// for(let i=0;i<items.length;i++){
//     let offer=items[i]/10;
//     items[i]-=offer;
//     console.log(`Item's value after applying offer is ${items[i]}`);
// }


//arrays methods
// let arr=[1,2,3,4,5];
// arr.push(6);
// let del=arr.pop(5);
// console.log("deleted no.=",del);

// let food_items=["apple,orange,mango"];
// let vegetables=["chips,tomato,potato"];
// let res=food_items.concat(vegetables);

// let food_items=["apple,orange,mango"];
// // food_items.unshift("Banana");
// let val=food_items.shift();
// console.log("deleted item",val);

// let num=[1,2,3,4,5,6,7]; //splice



//practice qs
// let companies=["bloomberg","Microsoft","uber","google","ibm","netflix"];
// companies.shift();
// companies.splice(2,1,"ola");
// companies.push("Amazon");

/** functions in js */
// function vol(str){
    // let i=0;
    // for(const char of str){
    //     if(char==="a"|| char==="e" ||char==="i" ||char==="o" ||char==="u")  
    // i++;             
    // }   
    // console.log(i);
//}

//same question by arrow function
// const volw=(str)=> {
//     let i=0;
//     for(const char of str){
//         if(char==="a"|| char==="e" ||char==="i" ||char==="o" ||char==="u")  
//     i++;             
//     }   
//     return i;
// }

// sum of two no.s by arrow function
//  const sum=(a,b)=>{
//     return a+b;
// }


// for each loop
// const nums=[1,2,3,4,5];
// nums.forEach((val)=> {
// console.log(val*val);    
// })

// let nums=[1,2,3,4,5,6];
// let sque=(val)=>{
//     console.log(val*val);
// };
// nums.forEach(sque);



//map method
// let nums=[1,2,3,4,9];
//  const newnum=nums.map((val)=>{
//     return val*2;
// });
// console.log(newnum);

//filter method
// const nums=[5,6,7,8];
// const newnums=nums.filter((val)=>{
//     return val%2===0;
// });
// console.log(newnums);

//reduce method
// let s=[2,3,4,6,7,6,4,44,766];
// const sum=s.reduce((prev,curr)=>{
//     return prev+curr;
// });
// console.log("sum=",sum);


//find the greatest num
// let s=[2,3,4,6,7,6,4,44,766];
// const output=s.reduce((prev,curr)=>{
//     return prev>curr? prev: curr;
// });
// console.log("output=",output);


//practice qs
// let marks=[12,34,99,78,98,79,95];
// const new_marks=marks.filter((val)=>{
//     return val>90;
// })
// console.log(new_marks);

//practice qs
// let n=prompt("Enter a number");
// const arr=[];
// for(let i=1;i<=n;i++){
//      arr[i-1]=i;
// }
// console.log(arr);

// const sum=arr.reduce((prev,curr)=>{
//     return prev+curr;
// });
// console.log("sum=",sum);

// const prod=arr.reduce((prev,curr)=>{
//     return prev*curr;
// });
// console.log("product/factorial=",prod);



