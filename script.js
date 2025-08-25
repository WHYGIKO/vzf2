let clothes = [
    { id: 1, name: 'Futbolka', price: 20, size: 'M', color: 'white' },
    { id: 2, name: 'Kurtka', price: 150, size: 'L', color: 'black' },
    { id: 3, name: 'Shtanlar', price: 60, size: 'S', color: 'gray' },
    { id: 4, name: 'Krossovka', price: 120, size: 'L', color: 'white' },
    { id: 5, name: 'Shapka', price: 15, size: 'S', color: 'black' }
]




let whiteClothes = clothes.filter(clothe => clothe.color === 'white');

whiteClothes.sort((a,b) => b.price - a.price);

let all = whiteClothes.map(kym => ({
    id: `Id - ${kym.id}`,
    description: `Mahsulot ${kym.name}, Narxi: ${kym.price}$, short: ${kym.color}-${kym.size}`
}));

console.log(all);
