// Адрес твоего бэкенда на Bothost (без слэша на конце!)
const API_BASE_URL = "https://mini-app-dimkadeveloper.mia0.amvera.tech.amvera.io";

if (window.Telegram && window.Telegram.WebApp) {
    Telegram.WebApp.ready();
}

document.addEventListener("DOMContentLoaded", async () => {
    const productsContainer = document.getElementById('products-container');

    try {
        // Запрос к API на Bothost
        const response = await fetch(`${API_BASE_URL}/api/products`);
        if (!response.ok) throw new Error('Network response was not ok');
        const products = await response.json();

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';

            const image = document.createElement('img');
            image.src = product.image_url;
            image.alt = product.title;
            image.className = 'product-image';
            card.appendChild(image);

            const info = document.createElement('div');
            info.className = 'product-info';

            const title = document.createElement('h2');
            title.className = 'product-title';
            title.textContent = product.title;
            info.appendChild(title);

            const price = document.createElement('p');
            price.className = 'product-price';
            price.textContent = `${product.price} ₽`;
            info.appendChild(price);

            const buyButton = document.createElement('button');
            buyButton.className = 'buy-button';
            buyButton.textContent = 'Купить';
            buyButton.onclick = () => buyProduct(product.id);
            info.appendChild(buyButton);

            card.appendChild(info);
            productsContainer.appendChild(card);
        });
    } catch (error) {
        console.error('Error fetching products:', error);
    }
});

async function buyProduct(productId) {
    let userId = 1; // Заглушка для теста
    
    if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user) {
        userId = window.Telegram.WebApp.initDataUnsafe.user.id;
    } else {
        console.warn("Сайт открыт вне Telegram. Используется тестовый user_id = 1");
    }

    try {
        // Отправка заказа в API на Bothost
        const response = await fetch(`${API_BASE_URL}/api/order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                user_id: userId,
                product_id: productId
            })
        });

        if (!response.ok) throw new Error('Network response was not ok');
        const result = await response.json();

        if (result.success) {
            alert('Заказ оформлен!');
        } else {
            alert('Ошибка при оформлении заказа');
        }
    } catch (error) {
        console.error('Error buying product:', error);
        alert('Произошла ошибка. Попробуйте снова.');
    }
}
