let p = document.querySelector("p");
let btn = document.querySelector("button");

let lightTheme = true;
btn.addEventListener("click", () => {
    if (lightTheme) {
        p.style.color = "white";
        p.style.backgroundColor = "black";
        lightTheme = false;
    } else {
        p.style.color = "black";
        p.style.backgroundColor = "white";
        lightTheme = true;
    };
});
