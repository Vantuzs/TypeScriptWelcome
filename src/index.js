/*

Partial<Type> - создаёт тип, в котором все свойства Type не обязательные

*/
const updateUser = (user) => {
    // тут может быть какаято работа
};
updateUser({ id: 12, name: 'Liam', age: 22 }); // valid
updateUser({ id: 13, name: 'Krito' }); // valid
const createUser = (user) => {
};
createUser({ id: 123, name: 'Allice', age: 0.12 });
const user3 = { id: 3, name: 'Oliver' };
console.log(user3.id); // valid
const roles = {
    admin: 'Amdinistrator',
    user: 'Regular user',
    guest: 'Guest user'
};
const user4 = { id: 3321, name: 'Odo' };
/*

Omit<Type,Keys> - создаёт тип, что выключает некоторые свойства Type. Работает пративоположно утелите Pick

*/
const user5 = { id: 3212, name: 'Sanchez' };
/*

ReturnType<Type> - создаёт тип, что представляет тип значения, которое возвращает функция Type
Тоесть, ReturnType позволяет получить тип значения, которое возвращает функция

*/
function createUser7() {
    return {
        id: 1,
        name: 'Oliver',
        age: 29
    };
}
const user7Test = {
    id: 12,
    name: 'hilo',
    age: 87
};
