// 1. Find elements
const button = document.getElementById("magic-button");
const box = document.getElementById("message-box");

// 2. Listen for click
button.addEventListener("click", changeMessage);

// 3. Function
function changeMessage() {
    box.textContent = "You clicked! I have been changed by JavaScript!";

    box.style.backgroundColor = "lightgreen";

    box.classList.add("success-box");
}
