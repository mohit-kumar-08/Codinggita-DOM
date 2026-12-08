let btn = document.querySelector("button");
let heading = document.querySelector("h1");
let para = document.querySelector("p");

let isDark = false;

btn.addEventListener("click", () => {
    if (isDark) {
        btn.textContent = "Dark Mode";
        heading.style.color = "black";
        para.style.color = "black";
        document.body.style.backgroundColor = "white";
        isDark = false;
    } else {
        btn.textContent = "Light Mode";
        heading.style.color = "white";
        para.style.color = "white";
        document.body.style.backgroundColor = "black";
        isDark = true;
    }
});
