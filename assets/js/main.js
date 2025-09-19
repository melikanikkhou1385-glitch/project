let cartCount = 0;
let cartCount2 = 0;


const products = [
    { name: 'Fidar adult cat dry food', image: './assets/picture/food-cat.jpg' },
    { name: 'Useful adult dry cat food', image: './assets/picture/food-cat2.jpg' },
    { name: 'Winston cat ice cream', image: './assets/picture/food-cat3.jpg' },
    { name: 'Daily useful dry cat food', image: './assets/picture/cat4.png' },
    { name: 'Beef Flavored Cat Whiskers ', image: './assets/picture/food-cat5.png' },
    { name: 'Cat Mat cat litter', image: './assets/picture/food-cat6.jpg' },
];
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerHTML = message;
    toast.className = "show";
    setTimeout(function() { toast.className = toast.className.replace("show", ""); }, 3000);
}


document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('product-list');
    
    if (productList) {
        products.map((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'card col-lg-3 col-5 mt-5 mb-2 card-border card-cat ';
            productCard.innerHTML = `
                <div class="c-ard mt-2 mb-2">
                    <div class="ralative">
                        <img src="${product.image}" alt="${product.name}" class="img">
                    </div>
                </div>
                <span id="product-name-${index}">${product.name}</span>
                <button class="mt-2 button-food col-12 col-lg-6" onclick="addToCart(${index})">Add and View</button>
            `;
            productList.appendChild(productCard);
        });
    
    }
});

function addToCart(index) {
    if (index >= 0 && index < products.length) {
        const productName = products[index].name;
        cartCount++;
        updateCartDisplay();
        showToast('Added Product');
        console.log(`Added to cart: ${productName}`);
    } else {
        console.error(`The index ${index} is invalid.`);
    }
}

function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = `${cartCount}`;
}

const products2=[
    { name: 'Incentive for hot doges', image: './assets/picture/food-dog.jpg' },
    { name: 'Pooche Reflex Plus cat', image: './assets/picture/cat7.jpg' },
    { name: ' Fidar dry cat food', image: './assets/picture/food-cat6.jpg' },
    { name: 'Incentive for hot doges', image: './assets/picture/food-dog2.jpg' },
    { name: 'Silicone licking pad and calmer for dogs and cats', image: './assets/picture/products-dog.jpg' },
    { name: 'Silicone licking pad and calmer for dogs and cats', image: './assets/picture/products-dog2.jpg' },
]

document.addEventListener('DOMContentLoaded', () => {
    const productList2 = document.getElementById('product-list2');
    
    if (productList2) {
        products2.forEach((product, index) => {
            const productCard2 = document.createElement('div');
            productCard2.className = 'card col-lg-3 col-5 mt-5 mb-2 card-border card-cat';
            productCard2.innerHTML = `
                <div class="c-ard mt-2 mb-2">
                    <div class="ralative">
                        <img src="${product.image}" alt="${product.name}" class="img">
                    </div>
                </div>
                <span  id="product-name-${index}">${product.name}</span>
                <button class="mt-2 button-food col-12 col-lg-6" onclick="addToCart(${index})">Add and View</button>
            `;
            productList2.appendChild(productCard2);
        });
    
    }
});

function addToCart(index) {
    if (index >= 0 && index < products2.length) {
        const productName2 = products2[index].name;
        cartCount2++;
        updateCartDisplay();
        showToast('Added Product');

        console.log(`Added to cart: ${productName2}`);
    } else {
        console.error(`The index ${index} is invalid.`);
    }
}

function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = ` ${cartCount2}`;
}
