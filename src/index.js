/*

Задача: Библиотека

Сделайте обстракнтый класс Item
Поля:
- название
- кол. страниц
- кол. на складе

Сделайте 2 наслед. класов: Book, Magazine

Добавте в клас Book, доп поле - автор книги
В класс Магазин добавьте поле - видатництво

Каждый с подклаосв должен иметь медот getItemDetails() который вовращает рядок с инфой про Item

*/
class Item {
    constructor(name, pages, countStorage) {
        this.name = name;
        this.pages = pages;
        this.countStorage = countStorage;
    }
}
class Book extends Item {
    constructor(name, pages, countStorage, author) {
        super(name, pages, countStorage);
        this.name = name;
        this.pages = pages;
        this.countStorage = countStorage;
        this.author = author;
    }
    getItemDetails() {
        return `Name: ${this.name} pages ${this.pages} countStorage ${this.countStorage} author ${this.author}`;
    }
}
class Magazine extends Item {
    constructor(name, pages, countStorage, publisher) {
        super(name, pages, countStorage);
        this.name = name;
        this.pages = pages;
        this.countStorage = countStorage;
        this.publisher = publisher;
    }
    getItemDetails() {
        return `Name: ${this.name} pages ${this.pages} countStorage ${this.countStorage} publisher ${this.publisher}`;
    }
}
const book = new Book('451 Faringate', 100, 20, 'Author');
const magazine = new Magazine('Book and Took', 15, 12, 'Kolitoro');
console.log(book.getItemDetails());
console.log(magazine.getItemDetails());
