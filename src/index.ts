

// Practise 

type Student = {
    firstName: string;
    course: number
    average: number
}

const studetns: Student[] = [
    {firstName: 'Tolick',course: 1, average: 68 },
    {firstName: 'Masha',course: 2, average: 78 },
    {firstName: 'Vlad',course: 3, average: 90 },
    {firstName: 'Ilya',course: 1, average: 87.5 },
    {firstName: 'Alexandra',course: 2, average: 89.3 },
    {firstName: 'Liza',course: 3, average: 97.123456 }
]

let avgStudetns: number = 0
let topStudent: Student | null
let avarage: number = 0

for(let student of studetns){
    avgStudetns += student.average/studetns.length
        if(avarage<student.average){
            avarage = student.average
            topStudent = student
        }
    }
console.log(avgStudetns);
topStudent && console.log(`Лучший студент - Имя: ${topStudent.firstName} Курс:${topStudent.course} Балл: ${topStudent.average}`);

