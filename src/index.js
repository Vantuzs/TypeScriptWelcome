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
    constructor(initialBalans) {
        this._balance = initialBalans;
        this.status = 'active';
    }
    deposit(amount) {
        this._balance += amount;
    }
    withdraw(amount) {
        if (this._balance - amount >= 0) {
            this._balance -= amount;
        }
        else {
            console.log('Insufficient funds');
        }
    }
    get balance() {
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
    constructor() {
        this._items = [];
        this._total = 0;
        this._status = 'pending';
    }
    addItem(item, price) {
        this._items.push(item);
        this._total += price;
    }
    getOrderInfo() {
        console.log('Items:', this._items);
        console.log('Total: ', this._total);
        console.log('Status ', this._status);
    }
    get items() {
        return this._items;
    }
    get total() {
        return this._total;
    }
    get status() {
        return this._status;
    }
    set statis(value) {
        this._status = value;
    }
}
const order = new Order();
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
    constructor(manuf, maxSpeed) {
        this._manufacturer = manuf;
        this.speed = 0;
        this._maxSpeed = maxSpeed;
    }
    acceleration(speed) {
        if (this.speed + speed > this._maxSpeed) {
            console.log('Max speed limit -> ', this._maxSpeed);
            this.speed = this._maxSpeed;
            console.log('Current speed -> ', this.speed);
        }
        else {
            this.speed += speed;
            console.log('Current speed -> ', this.speed);
        }
    }
    deceleration(speed) {
        if (this.speed - speed < 0) {
            console.log('Min speed limit -> ', 0);
            this.speed = 0;
            console.log('Current speed -> ', this.speed);
        }
        else {
            this.speed -= speed;
            console.log('Current speed -> ', this.speed);
        }
    }
    curentSpeed() {
        return this.speed;
    }
}
const newCar = new Car('BMW', 250);
newCar.acceleration(12);
console.log(newCar.curentSpeed());
newCar.acceleration(1211);
newCar.deceleration(320);
