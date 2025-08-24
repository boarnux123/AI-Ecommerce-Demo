const products = [
    {name: "Smartwatch", price: 120},
    {name: "Wireless Earbuds", price: 80},
    {name: "Gaming Mouse", price: 60},
    {name: "Portable Speaker", price: 40},
    {name: "VR Headset", price: 300}
];
const container = document.getElementById('products');
products.forEach(p => {
    let card = document.createElement('div');
    card.innerHTML = `<h3>${p.name}</h3><p>Price: $${p.price}</p>`;
    container.appendChild(card);
});