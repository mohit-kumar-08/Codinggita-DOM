let btn = document.querySelector("button");

btn.textContent = "beige";
document.body.style.backgroundColor = "beige";

btn.addEventListener("click", () => {
    if (btn.textContent == "beige") {
        document.body.style.backgroundColor = "mint";
        btn.textContent = "mint"
    } else if (btn.textContent == "mint") {
        document.body.style.backgroundColor = "lavender";
        btn.textContent = "lavender"
    } else {
        document.body.style.backgroundColor = "beige";
        btn.textContent = "beige"
    }
})
