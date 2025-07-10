var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const user = {
    name: 'John',
    email: 'john@Gmail.com',
    password: 'qwerty123'
};
const products = [
    { name: 'Футболка', price: 24, quantity: 12 },
    { name: 'Шорты', price: 14, quantity: 32 },
    { name: 'Носки', price: 9, quantity: 15 },
];
const contacts = [
    { name: 'John', phone: '123456123', email: 'ewqewq@gmail' },
    { name: 'Jane', email: 'jane@gmail' },
    { name: 'Mike', phone: '3214655434' }
];
// Функция для содания нового контакта
function createContact(name, phone, email) {
    return { name, phone, email };
}
const newContact = createContact('Alex', '4757578398389', 'alex@gmail.com');
// console.log();
// Колекция груп контактов
const contactsGroup = [
    { name: 'Friends', contacts: [contacts[0]] },
    { name: 'Famaly', contacts: [contacts[2]] },
];
// Функция котора добовляет контакт к группе
function addToGroup(contact, groupName) {
    const group = contactsGroup.find(group => group.name === groupName);
    if (group) {
        group.contacts.push(contact);
    }
    else {
        console.log('Group not foudn', groupName);
    }
}
addToGroup(newContact, 'Friends');
addToGroup(contacts[1], 'Famaly');
function fetchUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield (yield fetch('https://randomuser.me/api/?results=100')).json();
            return data.results;
        }
        catch (error) {
            console.log(error);
            return [];
        }
    });
}
fetchUsers()
    .then((users) => {
    console.log(users);
});
