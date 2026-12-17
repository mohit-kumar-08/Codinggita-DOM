// To select HTML elements

let list = document.querySelector("ol");
let input = document.querySelector("input")
let add = document.querySelector("button")

// To load previous task from Local storage
list.innerHTML = localStorage.getItem("list")

// Main functional of List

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

// To remove a Task after refresh

let localDelBtn = document.querySelectorAll("button");
for (let i = 1; i < localDelBtn.length; i++) {
    localDelBtn[i].addEventListener("click", () => {
        localDelBtn[i].parentElement.remove();
        localStorage.setItem("list", list.innerHTML);
    });
};
