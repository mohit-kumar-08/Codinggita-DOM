let form = document.querySelector("form");
let email = document.querySelector("input");
let msg = document.querySelector("textarea");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let confirmMsg = document.createElement("p");
    confirmMsg.textContent = `Email: ${email.value}
    Message: ${msg.value}`;
    form.append(confirmMsg);
});