// Родителький класс 
class Animal {
    constructor(name) {
        this.name = name;
    }
}
class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
    makeSound() {
        return `${this.name} barks`;
    }
}
const dog = new Dog('Buddy', 'Golden Retriver');
// console.log(dog.eat('bones'));
console.log(dog.makeSound());
