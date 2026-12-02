const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const clearButton = document.getElementById("clear");

const addItem = (e) => {
  e.preventDefault();

  const newItem = itemInput.value;

  if (newItem.trim() === "") {
    alert("Please enter an item.");
    return;
  }

  const li = document.createElement("li");
  const liText = document.createTextNode(newItem);
  li.appendChild(liText);

  const button = createButton("remove-item", "btn-link", "text-red");

  li.appendChild(button);

  itemList.appendChild(li);

  itemInput.value = "";
};

createButton = (className, btnClass, textClass) => {
  const button = document.createElement("button");
  button.classList.add(className, btnClass, textClass);
  const icon = createIcon("fa-solid", "fa-xmark");

  button.appendChild(icon);

  return button;
};

createIcon = (iconClass, iconName) => {
  const icon = document.createElement("i");
  icon.classList.add(iconClass, iconName);

  return icon;
};

const removeItem = (e) => {
  if (e.target.parentElement.classList.contains("remove-item")) {
    e.target.parentElement.parentElement.remove();
  }
};

const clearItems = () => {
  while (itemList.firstChild) {
    itemList.removeChild(itemList.firstChild);
  }
};

itemForm.addEventListener("submit", addItem);
itemList.addEventListener("click", removeItem);
clearButton.addEventListener("click", clearItems);
