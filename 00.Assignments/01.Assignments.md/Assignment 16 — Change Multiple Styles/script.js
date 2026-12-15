let heading = document.querySelector("h1");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    heading.style.color = "purple";
    heading.style.fontSize = "28px";
    heading.style.backgroundColor = "yellow";
});
