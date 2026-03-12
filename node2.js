let list = document.getElementById("list");
let input = document.getElementById("item");
let addBtn = document.getElementById("add");
let removeBtn = document.getElementById("remove");
let removedDiv = document.getElementById("removed-items");
let removeCountDiv = document.getElementById("remove-count");

let removedCount = 0;

function updateColors() {
    let items = list.getElementsByTagName("li");
    for (let i = 0; i < items.length; i++) {
        items[i].style.backgroundColor = (i % 2 === 0) ? "white" : "yellow";
    }
}

addBtn.onclick = function () {
    let text = input.value.trim();
    if (text === "") {
        input.value = "";
        return;
    }

    let words = text.split(" ");

    words.forEach(word => {
        if (word !== "") {
            let li = document.createElement("li");
            li.textContent = word;
            list.appendChild(li);
        }
    });

    updateColors();
    input.value = "";
};

removeBtn.onclick = function () {
    let text = input.value.trim().toLowerCase();
    if (text === "") {
        input.value = "";
        return;
    }

    let items = list.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {
        if (items[i].textContent.toLowerCase() === text) {
            let removedItem = document.createElement("div");
            removedItem.textContent = items[i].textContent;
            removedItem.className = "removed";
            removedDiv.appendChild(removedItem);

            list.removeChild(items[i]);
            removedCount++;

            removeCountDiv.textContent = "Items removed: " + removedCount;

            updateColors();
            break;
        }
    }

    input.value = "";
};