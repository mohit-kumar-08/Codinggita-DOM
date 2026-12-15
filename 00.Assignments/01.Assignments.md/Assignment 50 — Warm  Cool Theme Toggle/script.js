let btn = document.querySelector("button");

let theme = "warm";

btn.addEventListener("click", () => {
    if (theme == "warm") {
        document.body.style.backgroundColor = "rgba(200, 200, 238, 0.64)";
        btn.textContent = "Cool Theme";
        theme = "cool";
    } else {
        document.body.style.backgroundColor = "rgb(236, 213, 170)";
        btn.textContent = "Warm Theme";
        theme = "warm"
    }
});