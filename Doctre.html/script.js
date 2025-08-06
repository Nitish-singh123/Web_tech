// let btn1 = document.querySelector("#btn1");
// btn1.onclick = (evt) => {
//   console.log(evt);
//   console.log(evt.type);
//   console.log(evt.target);
//   console.log(evt.clientX,evt.clientY);
//   console.log("Button was clicked");
// };

// btn1.onclick = () => {
//   console.log(" handler2");
// };

// let div = document.querySelector("div");
// div.onmouseover = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);

//   console.log(" you are inside div");
// };

//using event add listeners
// let btn1 = document.querySelector("#btn1");

// btn1.addEventListener("click", () => {
//   console.log("button1 was clicked--handler1");
// });

// btn1.addEventListener("click", () => {
//   console.log("button1 was clicked-- handler2");
// });

// btn1.addEventListener("click", () => {
//   console.log("button1 was clicked-- handler3");
// });

// let handler4 = () => {
//   console.log("button1 was clicked-- handler4");
// };
// btn1.addEventListener("click",handler4);

// btn1.removeEventListener("click",handler4);

/**practice qs */
let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");

let currMode = "light";
modeBtn.addEventListener("click", () => {
  //   console.log("you are trying to change the mode");
  if (currMode === "light") {
    currMode = "dark";
    body.classList.add("dark");
    body.classList.remove("light");
    // document.querySelector("body").style.backgroundColor="black";
  } else {
    currMode = "light";
    body.classList.add("light");
    body.classList.remove("dark");
    //   document.querySelector("body").style.backgroundColor="white";
  }

  console.log(currMode);
});
