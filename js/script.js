const scor = document.querySelector(".scor");
const plus = document.querySelector(".plus");
const min = document.querySelector(".min");

plus.addEventListener("click", () => {
  scor.innerText++;
  scor.style.color = "green";
});

min.addEventListener("click", () => {
  if (scor.innerText > 0) {
    scor.innerText--;
    scor.style.color = "red";
  }
});

///////////////-------2

const blok = document.querySelector(".blok");
const spanx = document.querySelector(".spanx");
const spany = document.querySelector(".spany");

blok.addEventListener("mousemove", function (e) {
  spanx.innerText ="x:" + e.offsetX;
  spany.innerText ="y:" + e.offsetY;
});



const input = document.querySelector(".input");
const btn = document.querySelector(".button");

input.addEventListener("input", function(e) {
    document.body.style.backgroundColor = e.target.value
})