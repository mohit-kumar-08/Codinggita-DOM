let heading = document.querySelector("h1");
let para = document.querySelector("p");
let btn = document.querySelector("button");

let readingMode = false;
btn.addEventListener("click", () => {
    if (readingMode) {
        heading.style.fontSize = "20px";
        para.style.fontSize = "14px";
        document.body.style.backgroundColor = "white";
        btn.textContent = "Reading Mode"
        readingMode = false;
    } else {
        heading.style.fontSize = "40px";
        para.style.fontSize = "25px";
        document.body.style.backgroundColor = "cream";
        btn.textContent = "Exit Reading Mode"
        readingMode = true;
    }
});

