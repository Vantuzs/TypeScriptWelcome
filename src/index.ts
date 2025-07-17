function printValue<T>(num: T): void {
    console.log(`Value ${num}`);
}

const printValueArrow = <T>(value: T): void {
    console.log(`val ${value}`);
}

// printValue<number>(10)
// printValue<string>('Hello')
// printValueArrow(10)

function proccesValue<T extends number | string>(val: T): void {
    if(typeof val === 'number') {
        console.log(`Value is a number ${val.toFixed(2)}`);
    } else if(typeof val === 'string'){
        console.log(`Value is a string: ${val.toUpperCase()}`);
    }
}
// proccesValue('')


class Box<T> {
    value: T;

    constructor(value: T){
        this.value = value
    }

    getValue(): T{
        return this.value
    }
}

const box1 = new Box<number>(12)

console.log(box1.getValue());

const box2 = new Box<string>('box')

console.log(box2.getValue());