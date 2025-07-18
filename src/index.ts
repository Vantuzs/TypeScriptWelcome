// tsc --watch ./src/index,ts -t ES6 --expiremetalDecorators

// Декоратор класа
function classDecorator(constructor: Function){
    // console.log('Class decorator called');
}

// Декоратор властивости класу
function propertyDecorator(target: any, propertyKey: string){
    console.group('PropertyDecorator');
    console.log(propertyKey);
    console.dir(target);
    console.groupEnd()
}

// Декоратор метода
function methhodDecorator(target: any,propertyKey: string,descriptor: PropertyDescriptor):any{
    // Сохраняем ориг метод
    const originalMethod = target
    // СОздаем новый метод который заменяет ориг
    return (target = function(...args: any[]){
        console.log(`Callning with args: ${args}`);
        return originalMethod.apply(this,args);
    })
}


@classDecorator
class User {
    // @propertyDecorator
    private _nickname: string

    constructor(nickname:string){
        this._nickname = nickname
        // console.log('constructor called');
    }

    get nickname():string {
        return this._nickname
    }

    set nickname(value:string){
        this._nickname = value
    }
    @methhodDecorator
    greet(greeting: string):string {
        return `${greeting}, ${this.nickname}!`
    }
}

const user1 = new User('Oleg')

// console.log(user1);
console.log(user1.greet('Hellllllloooooooooo'));
// console.log(user1.nickname); // getter
// console.log(user1.nickname = 'Bruno'); //setter