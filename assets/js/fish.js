let cartCount=0;
const products = [
    { id:1, name: 'Some quick example text to build on the card title and make up the bulk of the cards content1', image: '../assets/picture/product-fish-1.jpg' },
    { id:2, name: 'Some quick example text to build on the card title and make up the bulk of the cards content2', image: '../assets/picture/product-fish-2.jpg' },
    { id:3, name: 'Some quick example text to build on the card title and make up the bulk of the cards content3.', image: '../assets/picture/product-fish-3.jpg' },
    { id:4, name: 'Some quick example text to build on the card title and make up the bulk of the cards content4.', image: '../assets/picture/product-fish-4.jpg' },
    { id:5, name: 'Some quick example text to build on the card title and make up the bulk of the cards content5 .', image: '../assets/picture/product-fish-5.jpg' },
    { id:6, name: 'Some quick example text to build on the card title and make up the bulk of the cards content6.', image: '../assets/picture/product-fish-6.jpg' },
    { id:7, name: 'Some quick example text to build on the card title and make up the bulk of the cards content7.', image: '../assets/picture/product-fish-7.webp' },
    { id:8, name: 'Some quick example text to build on the card title and make up the bulk of the cards content8.', image: '../assets/picture/product-fish-8.jpg' },
    { id:9, name: 'Some quick example text to build on the card title and make up the bulk of the cards content9', image: '../assets/picture/product-fish-9.jpg' },
    { id:10, name: 'Some quick example text to build on the card title and make up the bulk of the cards content10', image: '../assets/picture/product-fish-10.jpg' },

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
            productCard.className = 'card card-fish col-lg-2 col-4 mt-3';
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

function addToCart(index) {
    if (index >= 0 && index < products.length) {
        const productId = products[index].id;
        cartCount++;
        updateCartDisplay();
        showToast('Added Product');
        console.log(`The ID added to cart: ${productId}`);
    } else {
        console.error(`The index ${index} is invalid.`);
    }
}

function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = `${cartCount}`;
}