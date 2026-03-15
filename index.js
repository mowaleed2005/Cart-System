let cardProduct = document.querySelector('#cardProduct');
let table = document.querySelector('table tbody');
let totalSpan = document.querySelector('#totalSpan');


let originalProducts = [
    { name: 'Iphone 13 pro', price: 500, brand: 'Apple', img: 'https://m.media-amazon.com/images/I/61jLiCovxVL._AC_SX679_.jpg' },
    { name: 'Iphone 14 pro', price: 600, brand: 'Apple', img: 'https://i.ebayimg.com/images/g/O80AAOSwgm1mKX9S/s-l1600.webp' },
    { name: 'Iphone 16 pro', price: 750, brand: 'Apple', img: 'https://m.media-amazon.com/images/I/619GbzAAOhL._AC_SX679_.jpg' },
    { name: 'Iphone 17 pro', price: 1200, brand: 'Apple', img: 'https://m.media-amazon.com/images/I/615szeYqyUL._AC_SX522_.jpg' },
    { name: 'Samsung s24', price: 1200, brand: 'Samsung', img: 'https://i.ebayimg.com/images/g/pwQAAeSw4aJpcZ5g/s-l1600.webp' },
    { name: 'Samsung s25', price: 1200, brand: 'Samsung', img: 'https://ennap.com/cdn/shop/files/download_7ae028f9-fc50-4b43-a093-4f8db99dc846.png?v=1737574986&width=1240' },
    { name: 'Samsung s26', price: 1200, brand: 'Samsung', img: 'https://i.ebayimg.com/images/g/MLcAAeSwum9pnWpP/s-l1600.webp' },
];

let cart = []

let products = originalProducts



let showProduct = (el, index) => {

    cardProduct.innerHTML = '';

    products.forEach((el, index) => {
        cardProduct.innerHTML += `
        <div class="col-4">
            <div class="card p-4 border-white shadow" style="width: 18rem;">
                <img src="${el.img}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${el.name}</h5>
                    <p class="card-text">Price : ${el.price}$</p>
                    <buttton onclick="addToCart(${index})" class="btn btn-primary col-12">Add To Cart</buttton>
                </div>
            </div>
        </div>
        `
    });
};

showProduct()

let calcTotal = () => {
    let total = 0
    cart.forEach((el) => {
        total = total + (el.Qnty * el.price);
    });

    totalSpan.textContent = total;
};

let showCart = (el, index) => {
    table.innerHTML = '';

    cart.forEach((el, index) => {
        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${el.name}</td>
            <td>${el.price} $</td>
            <td>
                <div class="d-flex gap-2 align-items-center justify-content-center">
                    <button class="btn btn-primary" onclick="increament(${index})">+</button>
                    <span>${el.Qnty}</span>
                    <button class="btn btn-danger" onclick="decreament(${index})">-</button>
                </div>
            </td>
            <td>${el.Qnty * el.price} $</td>
        </tr>
        `
    });

    calcTotal()
};

showCart()

let addToCart = (index) => {
    let product = products[index];

    let final = cart.findIndex((el) => {
        return el.name == product.name
    });

    if (final == -1) {
        product.Qnty = 1;
        cart.push(product);
    } else {
        cart[final].Qnty++
    };


    showCart()
};


let increament = (index) => {
    cart[index].Qnty++;
    showCart()
};


let decreament = (index) => {

    if (cart[index].Qnty > 1) {
        cart[index].Qnty--;
    } else {
        cart.splice(index, 1)
    }

    showCart()
};

let filterProducts = (brand) => {
    let final = originalProducts.filter((el) => {
        return el.brand == brand
    });

    if (brand == 'All') {
        products = originalProducts
    } else {
        products = final
    }
    showProduct()
}



