let input = document.querySelector("input");
let counter = document.querySelector("div");

input.addEventListener("input", () => {
    counter.innerHTML = input.value.length;
    if (input.value.length >= 8) {
        counter.style.color = "green";
    } else {
        counter.style.color = "black"
    }
});