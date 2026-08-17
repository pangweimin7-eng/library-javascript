import { Book } from './Book.js'
const myLibrary = [];

const newBook_btn = document.createElement('button');
newBook_btn.setAttribute('command', 'show-modal');
newBook_btn.setAttribute('commandFor', 'newBook_btn_btn-dialog');
newBook_btn.textContent = "New Book";

newBook_btn.addEventListener('click', () => {
    const dialog = document.createElement('dialog');
    dialog.setAttribute('id', 'addBook-dialog');
    
    const close_btn = document.createElement('button');
    close_btn.setAttribute('commandFor', 'addBook-dialog');
    close_btn.setAttribute('command', 'close');
    close_btn.textContent = "Close";

    const addBook_btn = document.createElement('button');
    addBook_btn.setAttribute('class', 'addBook_btn');

    const form = document.createElement('form');


    dialog.appendChild(close_btn);
    document.body.appendChild(dialog);
    dialog.showModal();
});

function addBookToLibrary(title, author, pages, hasRead){
    myLibrary.push(new Book(title, author, pages, hasRead));
}

function displayLibrary(){
    for (let book of myLibrary){
        book.info();
    }
}

document.body.appendChild(newBook_btn);
addBookToLibrary('a', 'NewtonI', 213, true);
addBookToLibrary('b', 'NewtonII', 215, false);
addBookToLibrary('c', 'NewtonIII', 21, true);
displayLibrary();