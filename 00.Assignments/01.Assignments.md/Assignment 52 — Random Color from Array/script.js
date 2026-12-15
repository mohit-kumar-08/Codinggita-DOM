let btn = document.querySelector("button");
let quote = document.querySelector("p");

let colorsArray = ["red", "yellow", "blue", "green", "black", "white", "pink", "purple"];

btn.addEventListener("click", () => {
    let bodyColor = Math.floor(Math.random() * colorsArray.length);
    document.body.style.backgroundColor = colorsArray[bodyColor];
});
