// Background color change
function changeColor() {
  document.body.style.backgroundColor = "lightblue";
}

// Greeting alert based on time
let hour = new Date().getHours();

if (hour < 12) {
  alert("Good Morning!");
} else if (hour < 18) {
  alert("Good Afternoon!");
} else {
  alert("Good Evening!");
}

// Calculator function
function addNumbers() {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  document.getElementById("result").innerText =
    "Result: " + (a + b);
}
