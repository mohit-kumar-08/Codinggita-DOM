let form = document.querySelector("form");
let input = document.querySelector("input");
let submit = document.querySelector("button");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let msg = document.createElement("p")
    msg.textContent = `Thank you ${input.value}`
    form.appendChild(msg)
    input.value = "";
})
