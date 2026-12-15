let form = document.querySelector("form");
let comment = document.querySelector("textarea");
let list = document.querySelector("ul");
let submit = document.querySelector("button");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let listItem = document.createElement("li");
    listItem.textContent = comment.value;
    list.appendChild(listItem);
    comment.value = "";
});