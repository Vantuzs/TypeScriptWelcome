interface User {
    id: number
    name: string
    email: string
    age?: number
}

const user1: User = {
    id: 1,
    name: 'John',
    email: 'john@gmail.com'
}

// console.log(user1);


interface Animal {
    nickname: string
    age: number
}

interface Dog extends Animal {
    breed: string;
}

const dog1: Dog = {
    nickname: 'Tuzik',
    age: 12,
    breed: 'Labrador'
}

// console.log(dog1);



interface Printable {
    print(): void;
}

interface Loggable {
    log(): void
}

class Post implements Printable,Loggable {
    content: string

    constructor(content: string){
        this.content = content;
    }

    print(): void {
        console.log(this.content);
    }

    log(): void {
        console.log('loggogog');
    }
}

const post = new Post('Hello wordl')

console.log(post.log());