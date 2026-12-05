const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const itemFilter = document.getElementById("filter");
const clearButton = document.getElementById("clear");

const displayItems = () => {
  const itemsFromStorage = getItemsFromStorage();

  itemsFromStorage.forEach((item) => addItemToDOM(item));

  checkUI();
};

const onSubmit = (e) => {
  e.preventDefault();

  const newItem = itemInput.value;

  if (newItem.trim() === "") {
    alert("Please enter an item.");
    return;
  }

  addItemToDOM(newItem);

  addItemToStorage(newItem);

  checkUI();
};

const addItemToDOM = (item) => {
  const li = document.createElement("li");
  const liText = document.createTextNode(item);
  li.appendChild(liText);

  const button = createButton("remove-item", "btn-link", "text-red");

  li.appendChild(button);

  itemList.appendChild(li);

  itemInput.value = "";
};

const createButton = (className, btnClass, textClass) => {
  const button = document.createElement("button");
  button.classList.add(className, btnClass, textClass);
  const icon = createIcon("fa-solid", "fa-xmark");

  button.appendChild(icon);

  return button;
};

const createIcon = (iconClass, iconName) => {
  const icon = document.createElement("i");
  icon.classList.add(iconClass, iconName);

  return icon;
};

const addItemToStorage = (item) => {
  const itemsFromStorage = getItemsFromStorage();

  itemsFromStorage.push(item);

  localStorage.setItem("items", JSON.stringify(itemsFromStorage));
};

const getItemsFromStorage = () => {
  let itemsFromStorage;

  if (localStorage.getItem("items") === null) {
    itemsFromStorage = [];
  } else {
    itemsFromStorage = JSON.parse(localStorage.getItem("items"));
  }

  return itemsFromStorage;
};

const removeItem = (e) => {
  if (e.target.parentElement.classList.contains("remove-item")) {
    if (confirm("Are you sure?")) {
      e.target.parentElement.parentElement.remove();
    }
  }

  checkUI();
};

const clearItems = () => {
  while (itemList.firstChild) {
    itemList.removeChild(itemList.firstChild);
  }

  checkUI();
};

const filterItems = (e) => {
  const text = e.target.value.toLowerCase();
  const items = itemList.querySelectorAll("li");

  items.forEach((item) => {
    const itemName = item.firstChild.textContent.toLowerCase();

    if (itemName.includes(text)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
};

const checkUI = () => {
  const items = itemList.querySelectorAll("li");

  if (items.length === 0) {
    itemFilter.classList.add("hidden");
    clearButton.classList.add("hidden");
  } else {
    itemFilter.classList.remove("hidden");
    clearButton.classList.remove("hidden");
  }
};

const init = () => {
  itemForm.addEventListener("submit", onSubmit);
  itemList.addEventListener("click", removeItem);
  clearButton.addEventListener("click", clearItems);
  itemFilter.addEventListener("input", filterItems);
  document.addEventListener("DOMContentLoaded", displayItems);

  checkUI();
};

init();
