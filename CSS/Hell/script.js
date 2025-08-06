// console.log("1");
// console.log("2");
// setTimeout(() => {
//   console.log("hello");
// }, 4000);
// console.log("3");
// console.log("4");

// function sum(a,b){
//     console.log("sum=",a+b);
// }

// function calculator(a,b,sum){
//     sum(a,b);
// }
// calculator(1,2,sum);

// calculator(1,2,(a,b)=>{
//     console.log("sum=",a+b);
// })

// const hello=()=>{
//     console.log("hello");
// }
// setTimeout(hello,4000);

/**callback hell */

// function getData(dataId, getNextData) {
//   setTimeout(() => {
//     console.log("data", dataId);
//     if (getNextData) getNextData();
//   }, 3000);
// }

// console.log("fetching data1......"); //Pyramid of Doom
// getData(1, () => {
//   console.log("fetching data2......");
//   getData(2, () => {
//     console.log("fetching data3......");
//     getData(3, () => {
//       console.log("fetching data4......");
//       getData(4, () => {
//         console.log("fetching data5......");
//         getData(5);
//       });
//     });
//   });
// });

/**promise chains */

// let promise = new Promise((resolve, reject) => {
//   console.log("It's my promise");
//   resolve("success");
// });

// function getData(dataId, getNextData) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("data", dataId);
//         resolve("success");
//     //   reject("error has been occurred ");
//       if (getNextData) getNextData();
//     }, 5000);
//   });
// }
// let promise=getData(123);

// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("It's my promise");
//     resolve("success");
//     // reject("network error");
//   });
// };

// let promise = getPromise();
// promise.then((res) => {
//   console.log("promise fulfilled", res);
// });

// promise.catch((err) => {
//   console.log("rejected ", err);
// });

// function asyncFun1() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data1");
//       resolve("success");
//     }, 3000);
//   });
// }

// function asyncFun2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data2");
//       resolve("success");
//     }, 3000);
//   });
// }

// console.log("Fetching data 1.....");
// asyncFun1().then((res) => {
//   console.log("Fetching data 2.....");
// asyncFun2().then((res)=>{})
// });

//
// console.log("Fetching data 2.....");
// let p2 = asyncFun2();
// p2.then((res) => {
//   console.log(res);
// });

/**promises chains */

// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//     }, 2000);
//   });
// }
// console.log("Fetching data 1.....");
// getData(1).then((res) => {
//   console.log("Fetching data 2.....");
//   return getData(2).then((res) => {
//     console.log("Fetching data 3.....");
//     return getData(3).then((res) => {
//       console.log("Fetching data 4.....");
//       return getData(4).then((res) => {
//         console.log("Fetching data 5.....");
//         return getData(5).then((res) => {
//           console.log(res);
//         });
//       });
//     });
//   });
// });

/**async-await  */

// async function hello() {
//   console.log("Hello");
// }

// function api() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Today information");
//       resolve("200");
//     }, 2000);
//   });
// }
// async function getData() {
//   await api();
// }

/**async-await */
// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//     }, 2000);
//   });
// }

// // async function getDataAll() {
// (async function () {
//   console.log("Fetching data 1.....");
//   await getData(1);
//   console.log("Fetching data 2.....");
//   await getData(2);
//   console.log("Fetching data 3.....");
//   await getData(3);
//   console.log("Fetching data 4.....");
//   await getData(4);
//   console.log("Fetching data 5.....");
//   await getData(5);
// })();

/**API calls */
const URL = "https://cat-fact.herokuapp.com/facts";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");

// const getFacts = async () => {
//   console.log("getting data 1.....");
//   let response = await fetch(URL);
//   console.log(response);
//   let data = await response.json();
//   factPara.innerText = data[0].text;
// };

function getFacts() {
  fetch(URL)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);
      factPara.innerText = data[0].text;
    });
}

btn.addEventListener("click", getFacts);
