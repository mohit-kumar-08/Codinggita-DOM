let list = document.querySelector("ol");
let input = document.querySelector("input")
let add = document.querySelector("button")

add.addEventListener("click", () => {
    let task = document.createElement("div")
    task.textContent = input.value
    list.append(task)
    input.value = ""
    let delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    task.append(delBtn)
    delBtn.addEventListener("click", () => {
        delBtn.parentElement.remove()
    })
});

