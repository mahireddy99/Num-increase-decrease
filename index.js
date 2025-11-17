// document.getElementById("myH1").textContent = `Hello`;
// document.getElementById(`myP`).textContent = `I like Pizza`;

// Declaration let x;

// let age = 25;
// console.log(` my age is ${age}`);

// variables = container that stores a value.
/* let fullname = "mahi";
let age = 30;
let isStudent = false;

document.getElementById(`p1`).textContent = `your name is ${fullname}`;
document.getElementById(`p2`).textContent = `your age is ${age}`;
document.getElementById(`p3`).textContent = `Enrolled: ${isStudent}`;

// arithmetic operatos = operands(values, variables, etc)
// operators +,-,*,/
// ex. 11 = x +5; 

let students = 10;

/* students = students + 2;
students = students - 2;
students = students * 2;
students = students  / 2;
students = students ** 2;
students = students % 3; */

/*students += 1;
students -= 1;
students *= 1;
students /= 1;
students **= 1; */

/*
operator precendence
parenthesis
exponents
multiplication, division, module
addition, substarction */

// how to accept user input

// easy way = window prompt
// professional way = html textbox

/*let username;

document.getElementById("mysubmit").onclick = function(){
  username = document.getElementById("myText").ariaValueMax;
  document.getElementById("myH1").textContent = `Hello ${username}`;
}; */

/* const  PI = 3.1456;
let radius;
let circumference;

radius = window.prompt(`Enter the radius of circle`);
radius = Number(radius);
circumference = 2 * PI * radius;

console.log(circumference);35 */

const IncreaseBtn = document.getElementById("IncreaseBtn");
const DecreaseBtn = document.getElementById("DecreaseBtn");
const ResetBtn = document.getElementById("ResetBtn");
const countlabel = document.getElementById("countlabel");

let count = 0;

IncreaseBtn.onclick = function () {
  count++;
  countlabel.textContent = count;
};

DecreaseBtn.onclick = function () {
  count--;
  countlabel.textContent = count;
};

ResetBtn.onclick = function () {
  count = 0;
  countlabel.textContent = count;
};
