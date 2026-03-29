//Function to retrieve data from the link
function fetchProductsThen() {
    fetch('https://www.course-api.com/javascript-store-products')
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(products => {
            products.forEach(product => {
                console.log(product.fields.name);
            });
        })
        .catch(error => {
            console.log(error);
        });
}

//Function to retrieve product data and pass the results to the function
async function fetchProductsAsync() {
    try {
        const response = await fetch('https://www.course-api.com/javascript-store-products');
        if (!response.ok) throw new Error('Fetch failed');
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        handleError(error);
    }
}

//Function to loop through the first 5 products returned by the API
function displayProducts(products) {
    const container = document.getElementById('product-container');
    
    const limitedProducts = products.slice(0, 5);

    limitedProducts.forEach(product => {
        const { name, price, image } = product.fields;
        const imageUrl = image[0].url;

        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${imageUrl}" alt="${name}">
            <h3>${name}</h3>
            <p>$${(price / 100).toFixed(2)}</p>
        `;

        container.appendChild(productCard);
    });
}

//Function for error
function handleError(error) {
    console.log(`An error occurred: ${error.message}`);
}

//Call back both functions
fetchProductsThen();
fetchProductsAsync();