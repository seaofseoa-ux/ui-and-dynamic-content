const itemInput = document.getElementById('item-input');
const addBtn = document.getElementById('add-btn');
const itemList = document.getElementById('item-list');
const feedback = document.querySelector('.feedback');
function addItem() {
    const listItem = document.createElement('li');
    if (itemInput.value.trim() !== '') {
        listItem.textContent = itemInput.value.trim();
        itemList.appendChild(listItem);
        feedback.textContent = '';
        itemInput.value = '';
        itemInput.focus();
    } else {
        feedback.textContent = 'Nothing entered!';
    }
}

addBtn.addEventListener('click', addItem);