
// DZ

type Product = {
    name: string,
    price: number,
    cards: boolean
}

function check(products: Array<Product>) {
let payCards = 0
let payMoney = 0
let totalAverage = 0

for(let product of products) {
    product.cards? payCards += product.price: payMoney+= product.price
    totalAverage+= product.price
}

return `Оплачено картой: ${payCards}, Оплачено наличкой: ${payMoney}, Общаая сумма: ${totalAverage}`
}

const productCheck = [
    {name: 'Помидор',price: 200,cards: true},
    {name: 'Сыр',price: 350,cards: true},
    {name: 'Кофе',price: 500,cards: false},
]

console.log(check(productCheck));