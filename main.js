let all = document.querySelector('.pro'); // Бардык продукт карточкалары чыгаруучу контейнер
let cartModal = document.getElementById('cartModal'); // Корзина модалдык терезеси
let cartBtn = document.getElementById('cartBtn'); // Корзинаны ачуу баскычы
let closeCart = document.getElementById('closeCart'); // Корзинаны жабуу баскычы
let cartItemsList = document.getElementById('cartItems'); // Корзинадагы товарлардын тизмеси
let cartTotal = document.getElementById('cartTotal'); // Жалпы сумма чыгаруучу элемент
let cartCountEl = document.getElementById('cartCount'); // Корзинадагы товарлардын санын көрсөтөт
let favCountEl = document.getElementById('favCount'); // Избранное тизмесиндеги товарлардын санын көрсөтөт

let favModal = document.getElementById('favModal'); // Избранное модалдык терезеси
let closeFav = document.getElementById('closeFav'); // Избранное жабуу баскычы
let favItemsList = document.getElementById('favItems'); // Избранное тизмесин чыгаруучу элемент
let favBtn = document.getElementById('favBtn'); // Избранное ачуу баскычы

let cart = []; // Корзинадагы товарларды сактайт
let fav = []; // Избранноедагы товарларды сактайт

let catalogToggle = document.getElementById('catalogToggle'); // Каталог ачуу баскычы
let catalogMenu = document.getElementById('catalogMenu'); // Каталог менюсу

catalogToggle.addEventListener('click', () => { // Каталог басылганда
    catalogMenu.classList.toggle('active'); // Каталог ачылат же жабылат
});


function createCourse(el, index) { // Ар бир продукт үчүн HTML түзүүчү функция
    return `
        <div class="pro-card">
            <img src="${el.img}" class="pro-img" /> <!-- Сүрөт -->
            <p class="pro-title">${el.title}</p> <!-- Товардын аталышы -->
            <span class="pro-price">${el.price} сом</span> <!-- Баасы -->
            <span class="pro-gramm">${el.gramm} гр</span> <!-- Грамм -->
            <button class="pro-btn" data-index="${index}">В корзину</button> <!-- Корзинага кошуу баскычы -->
            <button class="fav-btn" data-index="${index}">Избранное</button> <!-- Избранное кошуу баскычы -->
        </div>
    `;
}

function renderCourse(products) { // Бардык продукттарды экранга чыгаруучу функция
    let items = products.map((el, index) => createCourse(el, index)); // Ар бир продукт үчүн HTML түзүү
    all.innerHTML = items.join(''); // HTMLди баракка кошуу
}

all.addEventListener('click', (event) => { // Продукт карточкасындагы баскычтар басылганда
    if (event.target.classList.contains('pro-btn')) { // Эгер “В корзину” басылса
        const index = event.target.getAttribute('data-index'); // Индекс алуу
        const currentList = document.querySelectorAll('.pro-card'); // Бардык карточкаларды алуу
        const title = currentList[index].querySelector('.pro-title').textContent.trim(); // Аталышты алуу
        const product = myProduct.find(item => item.title === title); // Тиешелүү продуктту табуу
        addToCart(product); // Корзинага кошуу
        localStorage
    }

    if (event.target.classList.contains('fav-btn')) { // Эгер “Избранное” басылса
        const index = event.target.getAttribute('data-index'); // Индекс алуу
        const currentList = document.querySelectorAll('.pro-card'); // Карточкалар тизмеси
        const title = currentList[index].querySelector('.pro-title').textContent.trim(); // Аталышты алуу
        const product = myProduct.find(item => item.title === title); // Продукт табуу
        addToFav(product); // Избранное кошуу
    }
});

catalogMenu.addEventListener('click', (event) => { // Каталогдон категория тандаганда
    if (event.target.tagName === 'LI') { // Эгер тандаган элемент <li> болсо
        let selectedCategory = event.target.getAttribute('data-category'); // Категория аталышын алуу

        if (selectedCategory === 'Бардыгы') { // Эгер “Бардыгы” тандалса
            renderCourse(myProduct); // Бардык товарларды көрсөт
        } else {
            let filtered = myProduct.filter(product => product.category === selectedCategory); // Категория боюнча фильтрлөө
            renderCourse(filtered); // Фильтрленгендерди көрсөт
        }

        catalogMenu.classList.remove('active'); // Менюну жаап коюу
    }
});

function addToCart(product) { // Корзинага кошуу функциясы
    cart.push(product); // Товарды массивге кошот
    updateCartUI(); // Интерфейсти жаңыртат
}

function updateCartUI() { // Корзинанын интерфейсин жаңыртуу
    cartItemsList.innerHTML = ''; // Эски тизмени тазалайт
    let total = 0; // Жалпы сумма

    cart.forEach((item, index) => { // Ар бир товар үчүн
        total += item.price; // Бааны кошот

        let li = document.createElement('li'); // <li> элемент түзүү
        li.classList.add('cart-item'); // Класс кошуу
        li.innerHTML = `
            <p>${item.title} - ${item.price} сом</p> <!-- Товардын аталышы жана баасы -->
            <button class="cart-btn" data-index="${index}">Удалить</button> <!-- Өчүрүү баскычы -->
        `;

        li.querySelector('button').addEventListener('click', () => { // Өчүрүү басылса
            removeFromCart(index); // Тиешелүү товарды өчүрүү
        });

        cartItemsList.appendChild(li); // Корзина тизмесине кошуу
    });

    cartCountEl.textContent = cart.length; // Корзинадагы товарлардын санын жаңыртуу
    cartTotal.textContent = `Итого: ${total} сом`; // Жалпы сумма чыгаруучу текст
}

function removeFromCart(index) { // Корзинадан товарды өчүрүү функциясы
    cart.splice(index, 1); // Массивден өчүрөт
    updateCartUI(); // Интерфейсти жаңыртат
}

cartBtn.addEventListener('click', () => { // Корзина баскычы басылганда
    cartModal.style.display = 'block'; // Модалдык терезе ачылат
});
closeCart.addEventListener('click', () => { // Жабуу баскычы басылганда
    cartModal.style.display = 'none'; // Терезе жабылат
});


function addToFav(product) { // Избранное кошуу функциясы
    if (!fav.find(item => item.title === product.title)) { // Эгер буга чейин кошулбаган болсо
        fav.push(product); // Массивге кошот
        updateFavUI(); // Интерфейсти жаңыртат
    }
}

function updateFavUI() { // Избранное интерфейсин жаңыртуу
    favItemsList.innerHTML = ''; // Эски тизме тазаланат
    fav.forEach((item, index) => { // Ар бир товар үчүн
        let li = document.createElement('li'); // <li> элемент түзөт
        li.innerHTML = `
            <img src="${item.img}" style="width: 60px; height: auto; margin-right: 15px;" /> <!-- Сүрөт -->
            <span>${item.title} - ${item.price} сом</span> <!-- Аты жана баасы -->
            <button class="cart-btn" onclick="removeFromFav(${index})">Удалить</button> <!-- Өчүрүү баскычы -->
        `;
        favItemsList.appendChild(li); // HTMLге кошуу
    });

    favCountEl.textContent = fav.length; // Избранное саны жаңыртылат
}

function removeFromFav(index) { // Избранное тизмеден өчүрүү
    fav.splice(index, 1); // Элементти массивден өчүрүү
    updateFavUI(); // Интерфейсти жаңыртуу
}

favBtn.addEventListener('click', () => { // Избранное ачуу баскычы басылганда
    favModal.style.display = 'block'; // Модалдык терезе ачылат
});
closeFav.addEventListener('click', () => { // Жабуу баскычы басылганда
    favModal.style.display = 'none'; // Терезе жабылат
});

renderCourse(myProduct); // Баштапкы учурда бардык товарларды экранга чыгаруу
