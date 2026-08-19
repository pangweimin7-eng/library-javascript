import { Book } from './Book.js'
const myLibrary = [];

// Create dialog and assign eventListeners to 'submit' and 'cancel'
function createAddBookDialog() {
    const dialog = document.createElement('dialog');
    dialog.id = 'addBook-dialog';

    const form = getForm(); 
    dialog.appendChild(form);
    document.body.appendChild(dialog);

    const titleInput = form.querySelector('#title');    
    const authorInput = form.querySelector('#author');
    const pagesInput = form.querySelector('#pages');
    const hasReadInput = form.querySelector('#hasRead');

    form.addEventListener("submit", () => {
        addBookToLibrary(
            titleInput.value, 
            authorInput.value, 
            pagesInput.value, 
            hasReadInput.checked 
        )
        generateBook(myLibrary.at(-1));
        displayLibrary();
        form.reset();
    });

    const cancelBtn = form.querySelector('button[type="button"]');
    cancelBtn.addEventListener('click', () => {
        form.reset();
        dialog.close();
    });

    return dialog;
}

// Generate a form to be placed inside dialog
function getForm(){
    const fields = [
        { id: 'title',   label: 'Title: ',  type: 'text' },
        { id: 'author',  label: 'Author: ', type: 'text' },
        { id: 'pages',   label: 'Pages: ',  type: 'number' },
        { id: 'hasRead', label: 'Read? ',  type: 'checkbox' }
    ]
    const form    = document.createElement('form');
    form.id = 'addBook-form';
    form.method = 'dialog';

    fields.forEach(field => {
        const div = document.createElement('div');

        const label = document.createElement('label');
        label.setAttribute('for', field.id);
        label.textContent = field.label;

        const input = document.createElement('input');
        input.setAttribute('type', field.type);
        input.setAttribute('id', field.id);
        input.setAttribute('name', field.id);
        if (field.id !== "hasRead") {
            input.required = true;
        }

        div.append(label, input);
        form.append(div);
    });

    const submitBtn = document.createElement('button');
    submitBtn.textContent = "Add";
    submitBtn.type = "submit";

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = "Cancel";
    cancelBtn.type = "button";

    form.append(submitBtn, cancelBtn);
    return form;
}

function addBookToLibrary(title, author, pages, hasRead){
    myLibrary.push(new Book(title, author, pages, hasRead));
}

function displayLibrary(){
    for (let book of myLibrary){
        book.info();
    }

}

function generateBook(book){
    const bookshelf = document.querySelector(".bookshelf");
    
    const bookE1 = document.createElement('div');
    bookE1.className = 'book';

    const width = Math.min(60, Math.max(15, book.pages / 10));
    bookE1.style.width = `${width}px`;
    
    const height = 120 + (book.pages % 80);
    bookE1.style.height = `${height}px`;

    const beigeShades = ['#FBE0C3', '#FFBB98', '#7D8E95', '#344648', '#748B6F', '#D05664'];
    bookE1.style.backgroundColor = beigeShades[book.pages % beigeShades.length];
    bookE1.title = `${book.title} by ${book.author}`;

    bookshelf.appendChild(bookE1);

}

const newBook_btn = document.createElement('button');
newBook_btn.textContent = "New Book";
newBook_btn.class = "newBook_btn";
document.body.appendChild(newBook_btn);

// Creates a dialog
const dialog = createAddBookDialog(); 

// Shows the dialog
newBook_btn.addEventListener('click', () => {
    dialog.showModal();
});


addBookToLibrary('a', 'NewtonI', 213, true);
addBookToLibrary('b', 'NewtonII', 215, false);
addBookToLibrary('c', 'NewtonIII', 21, true);
for (let book of myLibrary){
    generateBook(book);
}
displayLibrary();