//  1. Change Heading Text
const mainTitle = document.querySelector("#main-title");
const mainTitleBtn = document.querySelector("#change-title-btn");
mainTitleBtn.addEventListener("click", () => mainTitle.innerHTML = `New amazing title`);

//  2. Highlight All List Items
const todoList = document.querySelector("#todo-list");
const todoListBtn = document.querySelector("#highlight-btn");
todoListBtn.addEventListener("click", () => todoList.style.color = "red");

// 3. Toggle Dark Mode Class
const page = document.querySelector("#page");
const pageBtn = document.querySelector("#toggle-theme-btn");
pageBtn.addEventListener("click", () => { page.classList.toggle("dark") });

// 4. Add New List Item from Input
const itemInput = document.querySelector("#item-input");
const items = document.querySelector("#items");
const itemsBtn = document.querySelector("#add-item-btn");
const addNewListItem = () => {
    const valueFromInput = itemInput.value
    const newLi = document.createElement("li");
    newLi.textContent = valueFromInput;
    items.appendChild(newLi);
    itemInput.value = "";
}
itemsBtn.addEventListener("click", addNewListItem);

// 5. Change Image `src` and `alt`
const img = document.querySelector("#preview");
const imgBtn = document.querySelector("#change-img-btn");
const changeImg = () => {
    img.src = "./img/quora.png";
    img.alt = "Second image";
}
imgBtn.addEventListener("click", changeImg);

// 6. Show/Hide Paragraph

const secretText = document.querySelector("#secret-text");
const secretTextBtn = document.querySelector("#toggle-text-btn");
const hidePar = () => {
    if (secretTextBtn.textContent === "Hide") {
        secretTextBtn.textContent = "Show";
        secretText.style.display = "none";
    } else {
        secretTextBtn.textContent = "Hide";
        secretText.style.display = "block";
    }
}
secretTextBtn.addEventListener("click", hidePar);


// 7. Mouseover Highlight Box

const box = document.querySelector("#box");
box.addEventListener("mouseover", () => box.style.backgroundColor = "yellow");
box.addEventListener("mouseout", () => box.style.backgroundColor = "");

// 8. Live Character Counter

const message = document.querySelector("#message");
const charCount = document.querySelector("#char-count");
const messageCount = () => {
    charCount.textContent = message.value.length;
}
message.addEventListener("input", messageCount);

// 9. Simple Tab Switcher

const tabBtn1 = document.querySelector("[data-target='tab1']");
const tabBtn2 = document.querySelector("[data-target='tab2']");
const tab1 = document.querySelector("#tab1");
const tab2 = document.querySelector("#tab2");

const tabSwitcher = (e) => {
    const textContent1 = "Content 1";
    const textContent2 = "Content 2";

    e.target.textContent = "selected";
    if (tabBtn1.textContent === "selected") tab1.textContent = textContent1;
    if (tabBtn2.textContent === "selected") tab2.textContent = textContent2;

}
tabBtn1.addEventListener("click", tabSwitcher);
tabBtn2.addEventListener("click", tabSwitcher);
