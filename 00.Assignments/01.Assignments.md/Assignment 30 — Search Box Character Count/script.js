let input = document.querySelector("input");
let counter = document.querySelector("div");

input.addEventListener("input", () => {
    counter.innerHTML = input.value.length;
    if (input.value.length > 40) {
        counter.style.color = "red";
        counter.style.fontWeight = "700";
    } else {
        counter.style.color = "black";
        counter.style.fontWeight = "400";
    }
});