// const student = {
//   fullName: "Hero",
//   marks: 98,
//   printMarks: function () {
//     console.log("Marks=", this.marks);
//   },
// };

// const employee = {
//   calTax1() {
//     console.log("tax is 10%"); //direct method
//   },

//   calTax2: function () {
//     console.log("tax is 10%");  //another method
//   },
// };

// const Ram1 = {
//   salary: 50000,
// };

// const Ram2 = {
//   salary: 50000,
// };
// const Ram3 = {
//   salary: 50000,
// };
// const Ram4 = {
//   salary: 50000,
// };

// Ram1.__proto__ = employee;
// Ram2.__proto__ = employee;
// Ram3.__proto__ = employee;
// Ram4.__proto__ = employee;

// const employee = {
//   calTax() {
//     console.log("tax is 10%"); // best method
//   },
// };

// const Ram = {
//   salary: 50000,
//   calTax() {
//     console.log("tax is 20%");
//   },
// };
// Ram.__proto__ = employee;

class toyotaCar {
  start() {
    console.log("Start");
  }
}

class toyotaCar {
  stop() {
    console.log("Stop");
  }
}
