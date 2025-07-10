//1
const numbers: number[] = [4,5,2,6,1,2,3,8]
let maxNumber: number = numbers[0]

for(let i  =0;i<numbers.length; i++){
    if(numbers[i]>maxNumber){
        maxNumber = numbers[i]
    }
}

// console.log('Max element array', maxNumber);

//2
const numbers2 : number[] = [10,20,30,40,50];

let sum: number = 0
for(let num of numbers2){
    sum+=num
}

const avg: number = sum/ numbers2.length

// console.log(avg);

//3

const numbers3: number[] = [10,-20,-40,30,50]
let firstNegative: number| undefined;

for(let num of numbers3){
    if(num<0){
        firstNegative = num
        break
    }
}

// console.log(firstNegative);





// 4


type Item = {
    name: string,
    price: number
}

const item: Item = {name: 'Футболка',price: 20}

const discount: number = 10; 

const discountAmount: number = (discount/100) * item.price
const totalCost: number = item.price - discountAmount
// console.log(totalCost);


//5


type Employee = {
    name: string;
    hourlyRate: number;
}

type Paycheck = {
    name: string;
    amount: number
}

const John: Employee = {name: 'John',hourlyRate: 10};

const JohnAmount: number = John.hourlyRate * 40

const invoice: Paycheck = {name: "John", amount:JohnAmount}

// console.log(invoice);



// 6

type Book = {
    title: string
    author: string
    price: number
}

const books: Book[] = [
    {title: 'Грокаем алгоритмы', author: 'Фдитья Бхргва',price: 25},
    {title: 'Язык програмирование С++', author: 'Бьерн СТрауструп',price: 20},
    {title: 'Постороний', author: 'Альберт Абю',price: 10}
]

for(let book of books){
    console.log(`Книга: ${book.title} Автор: ${book.author} Цена: ${book.price}$`);
}