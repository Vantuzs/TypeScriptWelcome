const user1 = {
    id: 1,
    name: 'John',
    email: 'john@gmail.com'
};
const dog1 = {
    nickname: 'Tuzik',
    age: 12,
    breed: 'Labrador'
};
class Post {
    constructor(content) {
        this.content = content;
    }
    print() {
        console.log(this.content);
    }
    log() {
        console.log('loggogog');
    }
}
const post = new Post('Hello wordl');
console.log(post.log());
