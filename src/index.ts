/* 

Partial<Type> - создаёт тип, в котором все свойства Type не обязательные

*/

interface User {
    id: number;
    name: string;
    age: number;
}

const updateUser = (user: Partial<User>)=>{
    // тут может быть какаято работа
}

updateUser({id: 12,name: 'Liam',age: 22}); // valid
updateUser({id: 13,name: 'Krito'}) // valid


/* 

Required<Type> - создаёт тип, в котором все свойства Type обязательные

*/

interface User2 {
    id?: number;
    name?: string;
    age?: number;
}

const createUser = (user: Required<User2>) =>{

}

createUser({id: 123,name: 'Allice',age: 0.12})

/* 

Readonly<Type> - создаёт тип, в котором все свойства Type доступтны только для чтения

*/

interface User3 {
    id: number,
    name: string
}

const user3: Readonly<User3> = {id:3,name: 'Oliver'}

console.log(user3.id); // valid
// user3.id = 2 // not valid


/* 

Record<Keys, Type> - создаёт тип обьекта с совйствами Keys, которые имеют тип Type

*/

type Role = 'admin'| 'user' | 'guest';

const roles: Record<Role,string> = {
    admin: 'Amdinistrator',
    user: 'Regular user',
    guest: 'Guest user'
}

/* 

Pick<Type, Keys> - создаёт тип, что включает подмножину свойст Type

*/

interface User4 {
    id: number,
    name: string,
    age: number 
}

const user4: Pick<User4, 'id' | 'name'> = {id: 3321,name: 'Odo'}

/* 

Omit<Type,Keys> - создаёт тип, что выключает некоторые свойства Type. Работает пративоположно утелите Pick

*/

const user5: Omit<User4,'age'> = {id: 3212,name: 'Sanchez'}

/* 

Exclude<UnionType, ExludedMembers> - создаёт тип, что выключет некоторые елементы с UnionType

*/

type status = 'success' | 'error' | 'loading';

type ninLoadingStatus = Exclude<status,'loading'>

/* 

Extract<UnionType, MemberType> - создаёт тип, который включает только те елементы с UnionType, которые также присутствуют в MemberTypoe
Extract - позволяет вытянуть типы которые одинаковые для двух типов(union types)

*/

type mixedTypes = string | number | boolean
type onlyStrings = Extract<mixedTypes,string>

/* 

ReturnType<Type> - создаёт тип, что представляет тип значения, которое возвращает функция Type
Тоесть, ReturnType позволяет получить тип значения, которое возвращает функция

*/

function createUser7() {
    return {
        id: 1,
        name: 'Oliver',
        age: 29
    }
}

// Используем ReturnType что бы получить тип который возвращает функция createUser7
type User7 = ReturnType<typeof createUser7>;

const user7Test: User7 = {
    id:12,
    name: 'hilo',
    age: 87
}
