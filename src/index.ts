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


abstract class Item {
    constructor(
        public name: string,
        public pages: number,
        public countStorage: number
    ){}

    abstract getItemDetails(): string
}

class Book extends Item{
    constructor(public name:string,public pages:number,public countStorage:number,public author: string){
        super(name,pages,countStorage)
    }

    getItemDetails(): string {
        return `Name: ${this.name} pages ${this.pages} countStorage ${this.countStorage} author ${this.author}`
    }

}


class Magazine extends Item{
    constructor(public name:string,public pages:number,public countStorage:number,public publisher: string){
        super(name,pages,countStorage)
    }

    getItemDetails(): string {
        return `Name: ${this.name} pages ${this.pages} countStorage ${this.countStorage} publisher ${this.publisher}`
    }

}

const book = new Book('451 Faringate', 100,20,'Author')
const magazine = new Magazine('Book and Took', 15,12,'Kolitoro')

console.log(book.getItemDetails());
console.log(magazine.getItemDetails());