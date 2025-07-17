function printValue(num) {
    console.log(`Value ${num}`);
}
const printValueArrow = (value) => {
    console.log(`val ${value}`);
};
// printValue<number>(10)
// printValue<string>('Hello')
// printValueArrow(10)
function proccesValue(val) {
    if (typeof val === 'number') {
        console.log(`Value is a number ${val.toFixed(2)}`);
    }
    else if (typeof val === 'string') {
        console.log(`Value is a string: ${val.toUpperCase()}`);
    }
}
// proccesValue('')
class Box {
    constructor(value) {
        this.value = value;
    }
    getValue() {
        return this.value;
    }
}
const box1 = new Box(12);
console.log(box1.getValue());
const box2 = new Box('box');
console.log(box2.getValue());
