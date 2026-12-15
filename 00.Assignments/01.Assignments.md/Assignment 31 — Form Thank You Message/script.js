let form = document.querySelector("form");
let input = document.querySelector("input");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let msg = document.createElement("p");
    msg.innerHTML = `Thank you, ${input.value}`;
    form.append(msg);
    input.value = "";
});