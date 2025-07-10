// 1
// Сделайте функцию для обчисления площади прямоугольника, функция принимает 2 арг. Ширина и длина 

function calculateRectangleArea(length: number,width: number): string {
    return `Площадь - ${length*width} см2`
}

// console.log(calculateRectangleArea(10,5));

// 2
// Сделайте функция для создания обьекта пользователя с указаным именем, возрастом и ролью

enum Role {
    Admin = 'Админ B)'
    User = 'Пользоватлеь =P'
    Guest = 'Гость o0o'
}

type User = {
    name: string
    age: number
    role: Role
}

function createUser(name: string,age:number, role: Role = Role.Guest): User {
    return {
        name,age,role
    }
}

// console.log(createUser('Alex',32,Role.Admin));
// console.log(createUser('Ukinda',22,Role.User));
// console.log(createUser('Onis',41));


//3 

// Сделайте функция для проверки пароля на валидацию
// Первый арг. - пароль
// Опционально, второй арг. мин длина пароля

function validatePassword(password: string,minLength?:number): boolean {
    if(minLength === undefined){
        minLength = 6
    }
    return password.length>=minLength
}

// console.log(validatePassword('12342'));


// 4
// Напишите функци котора принимет довтльну количество чисель и находит их среднее арефметическое 
// используйте rest оператор

function calculateAvarate(...numbers: Array<number>): number {
    if(numbers.length === 0){
        console.log('Список пустой');
        return 0
    }
    
    return numbers.reduce((accumulator,currantValue)=>accumulator + currantValue / numbers.length,0)
}

console.log(calculateAvarate(5,10,15,20));



// Задача на практику

/* 
Сделайте програму для обчисление цены заказа в инете


*/


type Tovar = {
    name: string,
    price: number
}

function totalAmount(...tovars: Array<Tovar>) {
    if(tovars.length === 0){
        return 'Товаров нема =('
    }
    let tovari: Array<string> = []
    let am: number = 0
    for(let i = 0;i<tovars.length;i++){
        am += tovars[i].price
        tovari.push(tovars[i].name)
    }
    return `Товары: ${tovari.join()}  Сумма: ${am}$`
}

console.log(totalAmount({name: 'Помидор',price: 24},{name: 'Огурец',price: 19}));