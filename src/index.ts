const user: { name: string,email: string, password: string} = {
    name: 'John',
    email: 'john@Gmail.com',
    password: 'qwerty123'
}

// console.log(user);

type Product = {
    name: string,
    price: number,
    quantity: number
}

const products: Array<Product> = [
    {name: 'Футболка',price: 24,quantity: 12},
    {name: 'Шорты',price: 14,quantity: 32},
    {name: 'Носки',price: 9,quantity: 15},
]

// console.log(products);


// Сделать контактную книгу с возможностью групировкой контактов
// Котакт имеет имя и может иметь телефон и email
// Группа контактов - колекция контактов, обьедененые по определённым критериям (Друзья, работа, семья)

type Contact = {
    name: string;
    phone?: string;
    email?: string;
}

type ContactGroup = {
    name: string;
    contacts: Array<Contact>
}

const contacts: Array<Contact> = [
    {name: 'John',phone: '123456123',email: 'ewqewq@gmail'},
    {name: 'Jane',email: 'jane@gmail'},
    {name: 'Mike',phone: '3214655434'}
]

// Функция для содания нового контакта
function createContact(name: string,phone?: string, email?: string): Contact {
    return {name,phone,email}
}

const newContact = createContact('Alex','4757578398389','alex@gmail.com')

// console.log();

// Колекция груп контактов
const contactsGroup: Array<ContactGroup> = [
    {name: 'Friends',contacts: [contacts[0]]},
    {name: 'Famaly',contacts: [contacts[2]]},
]


// Функция котора добовляет контакт к группе
function addToGroup(contact: Contact,groupName: string) {
    const group = contactsGroup.find(group=>group.name === groupName)
    if(group){
        group.contacts.push(contact)
    } else {
        console.log('Group not foudn', groupName);
    }
}

addToGroup(newContact,'Friends')
addToGroup(contacts[1],'Famaly')

// console.log(contactsGroup);


// Сетевой запрос 

type User = {
    name: {
        first: string;
        last: string
    };
    email: string;
}

async function fetchUsers(): Promise<User[]> {
    try {
        const data: {results: User[]} = await (await fetch('https://randomuser.me/api/?results=100')).json()

        return data.results
        
    } catch (error) {
        console.log(error);
        return []
    }
}

fetchUsers()
.then((users: User[])=>{
    console.log(users);
})

