let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let msg = document.createElement("p");
    msg.textContent = "Feedback received";
    form.replaceWith(msg);
});