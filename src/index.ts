/* 

 Управление финансами

 Сделайте клас Acount для введения банковского счета и тамими полями
 - баланс
 - стан аккаунту 

 Методы: 
 - Добавление 
 - снятие денег
 - Метод отображения текущего стану счета

*/


class Account {
    private _balance: number;
    public status: string;

    constructor (initialBalans: number){
        this._balance = initialBalans;
        this.status = 'active';
    }

    public deposit(amount: number): void {
        this._balance += amount;
    }

    public withdraw(amount: number): void {
        if(this._balance - amount >=0){
            this._balance -= amount
        } else {
            console.log('Insufficient funds');
        }
    }

    public get balance(): number {
        return this._balance;
    }
}

const account = new Account(1000);

// console.log('Initial balance: ', account.balance);
// account.deposit(10000);
// console.log(account.balance);
// account.withdraw(10500)
// console.log(account.balance);



/* 

Управление заказами

Сделайте класс Order что представляет заказы с полями
- товары (items)
- общая сумма (total)
- статус заказа

Методы: 
- добавленеие товара
- расчет окончательной стоимости
- отображение информации про заказ

*/

class Order {
    private _items: string[];
    private _total: number;
    private _status: string

    constructor(){
        this._items = []
        this._total = 0
        this._status = 'pending'
    }

    public addItem(item: string,price: number): void {
        this._items.push(item);
        this._total += price;
    }

    public getOrderInfo(): void {
        console.log('Items:', this._items);
        console.log('Total: ', this._total);
        console.log('Status ', this._status);
    }

    public get items(): string[] {
        return this._items
    }

    public get total(): number {
        return this._total
    }

    public get status(): string {
        return this._status
    }

    public set statis(value: string) {
        this._status = value
    }
}


const order = new Order()

// order.addItem('Laptop',25000)
// order.addItem('Smartphone',12000)

// order.getOrderInfo()

// console.log(order.total);



// DZ

/* 

Управление авто

Сделайте класс Car, который пердвставляет авто с такими полями
- производитель (manufacturer)
- текущая стоимость (speed)
- макс. скорость (maxSpeed)

Методы 
- ускорение 
- торможение 
- отображение скорости

*/


class Car {
    private _manufacturer: string;
    public speed: number;
    private _maxSpeed: number;

    constructor(manuf: string,maxSpeed: number){
        this._manufacturer = manuf
        this.speed = 0
        this._maxSpeed = maxSpeed
    }

    public acceleration(speed: number) {
        if(this.speed+speed >this._maxSpeed){
            console.log('Max speed limit -> ', this._maxSpeed)
            this.speed = this._maxSpeed
            console.log('Current speed -> ', this.speed)
        } else {
            this.speed+=speed
            console.log('Current speed -> ', this.speed)
        }
    }

    public deceleration(speed: number) {
        if(this.speed-speed <0){
            console.log('Min speed limit -> ', 0)
            this.speed = 0
            console.log('Current speed -> ', this.speed)
        } else {
            this.speed-=speed
            console.log('Current speed -> ', this.speed)
        }
    }

    public curentSpeed(): number{
        return this.speed
    }
}

const newCar = new Car('BMW',250);

newCar.acceleration(12)
console.log(newCar.curentSpeed())
newCar.acceleration(1211)
newCar.deceleration(320)
