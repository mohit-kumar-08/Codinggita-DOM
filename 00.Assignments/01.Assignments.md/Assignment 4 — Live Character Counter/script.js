let input = document.querySelector("input");
let counter = document.querySelector("div");

input.addEventListener("input", () => {
    counter.innerHTML = input.value.length;
    if (input.value.length > 40) {
        counter.style.color = "red";
    } else {
        counter.style.color = "white"
    }
});

