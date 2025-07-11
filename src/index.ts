/* 

Магазин елемктроники

Сделайте абстрактный класс Product
Поля:
- название товара
- цена товара 
- количество на складе

Нужны геттеры/сеттеры для этих полей

Laptop
- размер екрана

Smartphone
- роздельная способность

Каждый с подкласов должен иметь метод getProductsDefails(), который возвращает рядок с инфой. про товар

*/

abstract class Product {
    constructor(
        public name: string,
        public price: number,
        public quantity: number
    ) {}

    abstract getProductDelails(): string;
}

class Laptop extends Product {
    constructor(name:string,price:number,quantity: number, public resolution: string) {
        super(name,price,quantity)
    }

    getProductDelails(): string {
        return `Laptop: ${this.name}, Price: ${this.price}, Screen size: ${this.resolution}`;
    }
}

class Smartphone extends Product {
    constructor(name:string,price:number,quantity: number, public screenSize: number) {
        super(name,price,quantity)
    }

    getProductDelails(): string {
        return `Smartphone: ${this.name}, Price: ${this.price}, Resolution: ${this.screenSize}`;
    }
}


const laptop = new Laptop('Dell XPS 15',1500,14,'2532x1200')
const spartphone = new Smartphone('iPhone 12',990,20,15.6)

console.log(laptop.getProductDelails());
console.log(spartphone.getProductDelails());