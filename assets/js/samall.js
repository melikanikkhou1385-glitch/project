let cartCount=0;
const products = [
    { id:1, name: 'Rabbit vegetable food', image: '../assets/picture/product-rabbit.webp' },
    { id:2, name: 'food for baby rabbit', image: '../assets/picture/product-rabbit-2.webp' },
    { id:3, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-3.png' },
    { id:4, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-4.jpg' },
    { id:5, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-5.png' },
    { id:6, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-6.jpg' },
    { id:7, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-7.png' },
    { id:8, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-8.jpg' },
    { id:9, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-9.webp' },
    { id:10, name: 'Some quick example text to build on the card title and make up the bulk of the cards content.', image: '../assets/picture/product-rabbit-10.jpg' },


];

document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('product-list');
    
    if (productList) {
        products.map((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'card card-animalls col-lg-2 col-4 mt-3';
            productCard.innerHTML = `
                        <img src=${product.image} class="product-img" alt="...">
                        <div class="card-body">
                            <p class="card-text">${product.name}</p>
                         <button class="btn btn-produc col-lg-6 col-12" onclick="addToCart(${index})">Add</button>
  
                        </div>
                    </div>
            `;
            productList.appendChild(productCard);
        });
    
    }
});
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerHTML = message;
    toast.className = "show";
    setTimeout(function() { toast.className = toast.className.replace("show", ""); }, 3000);
}

function addToCart(index) {
    if (index >= 0 && index < products.length) {
        const productId = products[index].id;
        cartCount++;
        updateCartDisplay();
        showToast("added product");
        console.log(`The ID added to cart: ${productId}`);
    } else {
        console.error(`The index ${index} is invalid.`);
    }
}

function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = `${cartCount}`;
}