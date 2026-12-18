// To select HTML elements

let list = document.querySelector("ol");
let input = document.querySelector("input")
let add = document.querySelector("button")

// To load previous task from Local storage

let localList = JSON.parse(localStorage.getItem("localData")) || []

localList.forEach(listTask => {
    let task = document.createElement("li")
    task.textContent = listTask
    list.append(task)
    let delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    task.append(delBtn)
});

// Main functional of List

add.addEventListener("click", () => {
    let task = document.createElement("li")
    task.textContent = input.value
    localList.push(input.value)
    list.append(task)
    input.value = ""
    let delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    task.append(delBtn)
    delBtn.addEventListener("click", () => {
        if (localList.indexOf(delBtn.parentElement.textContent.slice(0, -6)) != -1) {
            localList.splice(localList.indexOf(delBtn.parentElement.textContent.slice(0, -6)), 1)
            delBtn.parentElement.remove();
        }
        localStorage.setItem("localData", JSON.stringify(localList))
    })
    localStorage.setItem("localData", JSON.stringify(localList))
});

// To remove a Task after refresh

let localDelBtn = document.querySelectorAll("button");
for (let i = 1; i < localDelBtn.length; i++) {
    localDelBtn[i].addEventListener("click", () => {
        let newLocalList = localList.filter(localListItem => localListItem != localDelBtn[i].parentElement.textContent.slice(0, -6))
        localDelBtn[i].parentElement.remove();
    localList = newLocalList
    localStorage.setItem("localData", JSON.stringify(newLocalList))
    });
};
