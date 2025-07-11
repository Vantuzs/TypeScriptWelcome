// Родителький класс 

abstract class Animal {
    constructor(
        public name: string
    ) {}

    abstract makeSound(): string;
}

class Dog extends Animal {
    breed: string; 

    constructor(name: string,breed: string) {
        super(name);
        this.breed = breed
    }

    makeSound(): string {
        return `${this.name} barks`;
    }
}

const dog = new Dog('Buddy','Golden Retriver');

// console.log(dog.eat('bones'));

console.log(dog.makeSound())