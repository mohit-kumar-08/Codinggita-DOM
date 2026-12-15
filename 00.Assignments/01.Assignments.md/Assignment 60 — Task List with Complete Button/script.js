let list = document.querySelector("ol");
let input = document.querySelector("input")
let add = document.querySelector("button")

add.addEventListener("click", () => {
    let task = document.createElement("li")
    task.textContent = input.value
    list.append(task)
    input.value = ""
    let completeBtn = document.createElement("button")
    completeBtn.textContent = "Complete"
    task.append(completeBtn)
    completeBtn.addEventListener("click", () => {
        completeBtn.parentElement.style.color = "gray";
        completeBtn.parentElement.style.textDecoration = "line-through";
    })
});

