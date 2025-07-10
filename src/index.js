//1
const numbers = [4, 5, 2, 6, 1, 2, 3, 8];
let maxNumber = numbers[0];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > maxNumber) {
        maxNumber = numbers[i];
    }
}
// console.log('Max element array', maxNumber);
//2
const numbers2 = [10, 20, 30, 40, 50];
let sum = 0;
for (let num of numbers2) {
    sum += num;
}
const avg = sum / numbers2.length;
// console.log(avg);
//3
const numbers3 = [10, -20, -40, 30, 50];
let firstNegative;
for (let num of numbers3) {
    if (num < 0) {
        firstNegative = num;
        break;
    }
}
const item = { name: 'Футболка', price: 20 };
const discount = 10;
const discountAmount = (discount / 100) * item.price;
const totalCost = item.price - discountAmount;
const John = { name: 'John', hourlyRate: 10 };
const JohnAmount = John.hourlyRate * 40;
const invoice = { name: "John", amount: JohnAmount };
const books = [
    { title: 'Грокаем алгоритмы', author: 'Фдитья Бхргва', price: 25 },
    { title: 'Язык програмирование С++', author: 'Бьерн СТрауструп', price: 20 },
    { title: 'Постороний', author: 'Альберт Абю', price: 10 }
];
for (let book of books) {
    console.log(`Книга: ${book.title} Автор: ${book.author} Цена: ${book.price}$`);
}
const studetns = [
    { firstName: 'Tolick', course: 1, average: 68 },
    { firstName: 'Masha', course: 2, average: 78 },
    { firstName: 'Vlad', course: 3, average: 90 },
    { firstName: 'Ilya', course: 1, average: 87.5 },
    { firstName: 'Alexandra', course: 2, average: 89.3 },
    { firstName: 'Liza', course: 3, average: 97.123456 }
];
let avgStudetns = 0;
let topStudent;
let avarage = 0;
for (let student of studetns) {
    avgStudetns += student.average / studetns.length;
    if (avarage < student.average) {
        avarage = student.average;
        topStudent = student;
    }
}
console.log(avgStudetns);
topStudent && console.log(`Лучший студент - Имя: ${topStudent.firstName} Курс:${topStudent.course} Балл: ${topStudent.average}`);
