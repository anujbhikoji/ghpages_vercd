// JavaScript file connected externally
const button = document.getElementById("clickBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "🎉 You clicked the button!";
});
