const firstName: string = 'Gulis';
const lastName: string = 'Ivanov'
const pi: number = 3.14
console.log(`${firstName} ${lastName}`);

for(let i=0;i<=10;i++) {
    if(i%2 ===0){
        console.log(i);
    }
}

console.log(this);


// Факториал числа !321

const form = document.querySelector('#fac') as HTMLFormElement;
const stepsList = document.querySelector('#fac-steps') as HTMLOListElement

form.addEventListener('submit',(event)=>{
    event.preventDefault()
    // чистим список 
    stepsList.textContent = ''
    
    // Получить введеное число
    const {value} = document.querySelector('#number') as HTMLInputElement
    const number: number = Number(value)
    console.log(number);

    // Обчислить факториал и добавление каждой итерации к списку
    let factorial: number = 1
    for(let i = 1;i<=number;i++){
        factorial *= i
        const li: HTMLLIElement = document.createElement('li');
        li.textContent = `${factorial}`
        stepsList.appendChild(li)
    }

});