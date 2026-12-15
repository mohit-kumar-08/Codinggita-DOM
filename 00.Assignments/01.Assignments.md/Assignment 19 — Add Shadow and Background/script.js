let box = document.querySelector("div");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    box.style.boxShadow = "0px 0px 10px black";
    box.style.backgroundColor = "lightgray";
});
