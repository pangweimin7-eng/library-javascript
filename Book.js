export class Book {
    constructor(title, author, pages, hasRead){
        this.id = crypto.randomUUID();
        this.title = title; 
        this.author = author; 
        this.pages = pages; 
        this.hasRead = hasRead; 
    }

    info() {
        console.log(`${this.id}: The ${this.title} by ${this.author}, ${this.pages} pages, Read: ${this.hasRead}`);
    }
}