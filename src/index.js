// 1
// Сделайте функцию для обчисления площади прямоугольника, функция принимает 2 арг. Ширина и длина 
function calculateRectangleArea(length, width) {
    return `Площадь - ${length * width} см2`;
}
// console.log(calculateRectangleArea(10,5));
// 2
// Сделайте функция для создания обьекта пользователя с указаным именем, возрастом и ролью
var Role;
(function (Role) {
    Role["Admin"] = "\u0410\u0434\u043C\u0438\u043D B)";
    Role["User"] = "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u043B\u0435\u044C =P";
    Role["Guest"] = "\u0413\u043E\u0441\u0442\u044C o0o";
})(Role || (Role = {}));
function createUser(name, age, role = Role.Guest) {
    return {
        name, age, role
    };
}
// console.log(createUser('Alex',32,Role.Admin));
// console.log(createUser('Ukinda',22,Role.User));
// console.log(createUser('Onis',41));
//3 
// Сделайте функция для проверки пароля на валидацию
// Первый арг. - пароль
// Опционально, второй арг. мин длина пароля
function validatePassword(password, minLength) {
    if (minLength === undefined) {
        minLength = 6;
    }
    return password.length >= minLength;
}
// console.log(validatePassword('12342'));
// 4
// Напишите функци котора принимет довтльну количество чисель и находит их среднее арефметическое 
// используйте rest оператор
function calculateAvarate(...numbers) {
    if (numbers.length === 0) {
        console.log('Список пустой');
        return 0;
    }
    return numbers.reduce((accumulator, currantValue) => accumulator + currantValue / numbers.length, 0);
}
console.log(calculateAvarate(5, 10, 15, 20));
function totalAmount(...tovars) {
    if (tovars.length === 0) {
        return 'Товаров нема =(';
    }
    let tovari = [];
    let am = 0;
    for (let i = 0; i < tovars.length; i++) {
        am += tovars[i].price;
        tovari.push(tovars[i].name);
    }
    return `Товары: ${tovari.join()}  Сумма: ${am}$`;
}
console.log(totalAmount({ name: 'Помидор', price: 24 }, { name: 'Огурец', price: 19 }));
