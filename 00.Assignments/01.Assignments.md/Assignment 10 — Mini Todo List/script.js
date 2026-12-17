let list = document.querySelector("ol");
let input = document.querySelector("input")
let add = document.querySelector("button")

list.innerHTML = localStorage.getItem("list")

add.addEventListener("click", () => {
    let task = document.createElement("li")
    task.textContent = input.value
    list.append(task)
    input.value = ""
    let delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    task.append(delBtn)
    delBtn.addEventListener("click", () => {
        delBtn.parentElement.remove()
        localStorage.setItem("list", list.innerHTML)
    })
    localStorage.setItem("list", list.innerHTML)
});

let localDelBtn = document.querySelectorAll("button");
for (let i = 1; i < localDelBtn.length; i++) {
    localDelBtn[i].addEventListener("click", () => {
        localDelBtn[i].parentElement.remove();
        localStorage.setItem("list", list.innerHTML);
    });
};
