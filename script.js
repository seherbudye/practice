let count = 0;
const btn = document.getElementById("clickBtn");
const text = document.getElementById("counterText");

btn.addEventListener("click", () => {
  count++;
  text.textContent = `Clicks: ${count}`;
});