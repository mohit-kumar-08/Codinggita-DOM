let heading = document.querySelector("h1");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    heading.style.color = "red";
    heading.style.fontSize = "60px";
    heading.style.backgroundColor = "black";
});

