/* The heading slips together with the portrait: three slices of it move aside and its colours come apart for a moment. */
const title = document.querySelector(".title"),
  slices = [...title.querySelectorAll("i")],
  random = (a, b) => a + Math.random() * (b - a);
let timer = 0;
const slip = (times) => {
  clearTimeout(timer);
  title.classList.toggle("slip", times > 0);
  if (!times) return;
  const a = random(12, 45),
    b = random(55, 88);
  title.style.setProperty("--split", random(2, 5).toFixed(1) + "px");
  [
    [0, a],
    [a, b],
    [b, 100],
  ].forEach(([from, to], i) => {
    slices[i].style.clipPath = `inset(${from}% 0 ${100 - to}% 0)`;
    slices[i].style.translate =
      (Math.random() < 0.35 ? 0 : random(-12, 12)).toFixed(1) + "px 0";
  });
  timer = setTimeout(slip, random(45, 95), times - 1);
};
document.addEventListener("glitch", () => slip(5));
