

const barmenu = document.querySelector('.nav-bar');
let navbars = document.querySelector('#menu-bar');
let header3 = document.querySelector('.header-3');
let scrollTop = document.querySelector('.scroll-top');
document.querySelector("#menu-bar").onclick = () => {
        navbars.classList.toggle('fa-times');
        barmenu.classList.toggle('active');
        cart.classList.remove('active');
    }
    /*
    barmenu.addEventListener('click',()=>{
        navbars.classList.toggle('fa-times');
        barmenu.classList.toggle('active');
    })
    */

window.onscroll = () => {

    navbars.classList.remove('fa-times');
    barmenu.classList.remove('active');
    if (window.scrollY > 250) {
        header3.classList.add('active');
    } else {
        header3.classList.remove('active');
    }
    if (window.scrollY > 250) {
        scrollTop.style.display = 'initial';
    } else {
        scrollTop.style.display = 'none';
    }

}
window.onload = () => {
    cart.classList.remove('active');
    userlogin.classList.remove('active');
    navbars.classList.remove('fa-times');
    barmenu.classList.remove('active');
}
const userlogin = document.querySelector('.login-form-container');
document.querySelector('#login-btn ').onclick = () => {
    userlogin.classList.toggle('active');
    navbars.classList.remove('fa-times');
    barmenu.classList.remove('active');
    cart.classList.remove('active');
}
const closeLogin = document.querySelector('.login-form-container');
document.querySelector('#close-login-btn').onclick = () => {
    closeLogin.classList.remove('active');

}
let cart = document.querySelector('.cart-items-container');

document.querySelector('#cart-btn').onclick = () => {
    cart.classList.toggle('active');
    navbars.classList.remove('fa-times');
    barmenu.classList.remove('active');

}
let swiper = new Swiper(".home-slider", {

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    loop: true,
});
let countDate = new Date('june 1, 2023 00:00:00').getTime();

function countDown() {

    let now = new Date().getTime();

    gap = countDate - now;

    let second = 1000;
    let minute = second * 60;
    let hour = minute * 60;
    let day = hour * 24;

    let d = Math.floor(gap / (day));
    let h = Math.floor((gap % (day)) / (hour));
    let m = Math.floor((gap % (hour)) / (minute));
    let s = Math.floor((gap % (minute)) / (second));

    document.getElementById('day').innerText = d;
    document.getElementById('hour').innerText = h;
    document.getElementById('minute').innerText = m;
    document.getElementById('second').innerText = s;

}

setInterval(function() {
    countDown();
}, 1000)








/// ===== CATEGORIES FOR "SHOP BY CATEGORY" SECTION =====
const categories = [
    { 
        name: "Bonsai", 
        category: "bonsai", 
        image: "./images/cat1.jpg", 
        price: "$25.99", 
        oldPrice: "$32.99", 
        care: "Miniature tree, requires careful pruning", 
        stock: 8, 
        link: "#Category",
        countries: ["USA", "Japan", "Sri Lanka", "Canada", "UK"],
    },
    { 
        name: "Plants For House", 
        category: "house", 
        image: "./images/cat2.jpg", 
        price: "$18.50", 
        oldPrice: "$24.99", 
        care: "Low maintenance, purifies air", 
        stock: 15, 
        link: "#Category",
        countries: ["India", "USA", "UK", "France", "Germany"]
    },
    { 
        name: "Plants For Office",
        category: "office", 
        image: "./images/cat3.jpg", 
        price: "$22.75", 
        oldPrice: "$28.99", 
        care: "Beautiful white flowers, shade loving", 
        stock: 12, 
        link: "#Category",
        countries: ["USA", "Canada", "UK", "Australia", "Japan"]
    },
    { 
        name: "Gift Plants", 
        category: "gift", 
        image: "./images/cat4.jpg", 
        price: "$29.99", 
        oldPrice: "$36.99", 
        care: "Elegant flowering plant, perfect gift", 
        stock: 6, 
        link: "#Category",
        countries: ["USA", "India", "Japan", "France", "Germany"]
    }
];

// ===== PRODUCTS FOR "NEW PRODUCTS" SECTION =====
const products = [
    { 
        name: "Latest Plants", 
        category: "house", 
        image: "./images/product1.jpg", 
        price: "$34.70", 
        oldPrice: "$42.99", 
        care: "Large split leaves, tropical beauty", 
        stock: 10, 
        link: "#Product",
        discount: "-19%",
        countries: ["USA", "India", "Japan", "France"] // ← ADD THIS
    },
    { 
        name: "Latest Plants", 
        category: "house", 
        image: "./images/product2.jpg", 
        price: "$45.99", 
        oldPrice: "$55.99", 
        care: "Trendy large leaves, bright indirect light", 
        stock: 7, 
        link: "#Product",
        discount: "-18%",
        countries: ["USA", "Canada", "UK"] // ← ADD THIS
    },
    { 
        name: "Latest Plants", 
        category: "office", 
        image: "./images/product3.jpg", 
        price: "$12.99", 
        oldPrice: "$16.99", 
        care: "Easy to grow, produces baby plants", 
        stock: 25, 
        link: "#Product",
        discount: "-24%",
        countries: ["USA", "Sri Lanka", "US"] // ← ADD THIS
    },
    { 
        name: "Latest Plants", 
        category: "house", 
        image: "./images/product4.jpg", 
        price: "$15.50", 
        oldPrice: "$19.99", 
        care: "Trailing vine, very low maintenance", 
        stock: 18, 
        link: "#Product",
        discount: "-22%",
        countries: ["USA", "India", "Japan"] // ← ADD THIS
    },
    { 
        name: "Latest Plants", 
        category: "office", 
        image: "./images/product5.jpg", 
        price: "$28.99", 
        oldPrice: "$35.99", 
        care: "Drought tolerant, glossy leaves", 
        stock: 14, 
        link: "#Product",
        discount: "-19%",
        countries: ["Sri Lanka", "India", "Canada", "France"] // ← ADD THIS
    },
    { 
        name: "Latest Plants", 
        category: "gift", 
        image: "./images/product6.jpg", 
        price: "$14.25", 
        oldPrice: "$18.50", 
        care: "Medicinal plant, easy to care for", 
        stock: 20, 
        link: "#Product",
        discount: "-23%",
        countries: ["USA", "India", "Japan", "France", "UK"] // ← ADD THIS
    }
];
/*
// ===== RENDER CATEGORIES FUNCTION =====
function renderCategories(category = 'all') {
    console.log("Rendering CATEGORIES for:", category);
    const categoryContainer = document.getElementById('category-container');
    categoryContainer.innerHTML = '';
    
    let categoriesToShow = categories;
    
    if (category !== 'all') {
        categoriesToShow = categories.filter(cat => cat.category === category);
    }
    
    categoriesToShow.forEach((cat, index) => {
        const box = document.createElement('div');
        box.className = 'box';
        box.dataset.category = cat.category;
        
        box.innerHTML = `
            <img src="${cat.image}" alt="${cat.name}">
            <div class="content">
                <h3>${cat.name}</h3>
                <div class="price">
                    ${cat.price} ${cat.oldPrice ? `<span>${cat.oldPrice}</span>` : ''}
                </div>
                <a href="#" class="btn" onclick="showCategoryModal(${index})">Shop now</a>
            </div>
        `;
        categoryContainer.appendChild(box);
    });
}


*/

// ===== RENDER CATEGORIES FUNCTION (NO PRICES) =====
function renderCategories(category = 'all') {
    console.log("Rendering CATEGORIES for:", category);
    const categoryContainer = document.getElementById('category-container');
    categoryContainer.innerHTML = '';
    
    let categoriesToShow = categories;
    
    if (category !== 'all') {
        categoriesToShow = categories.filter(cat => cat.category === category);
    }
    
    categoriesToShow.forEach((cat, index) => {
        const box = document.createElement('div');
        box.className = 'box';
        box.dataset.category = cat.category;
        
        box.innerHTML = `
            <img src="${cat.image}" alt="${cat.name}">
            <div class="content">
                <h3>${cat.name}</h3>
                <a href="#" class="btn" onclick="showCategoryModal(${index})">Shop now</a>
            </div>
        `;
        categoryContainer.appendChild(box);
    });
}


// ===== RENDER PRODUCTS FUNCTION =====
function renderProducts(list) {
    console.log("Rendering PRODUCTS, count:", list.length);
    const productContainer = document.getElementById('product-container');
    productContainer.innerHTML = '';
    
    list.forEach((product, index) => {
        const box = document.createElement('div');
        box.className = 'box';
        box.dataset.category = product.category;
        box.innerHTML = `
            ${product.discount ? `<span class="discount">${product.discount}</span>` : ''}
            <div class="icons">
                <a href="#" class="fas fa-heart"></a>
                <a href="#" class="fas fa-share"></a>
                <a href="#" class="fas fa-eye"></a>
            </div>
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <div class="stars">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                <i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <div class="quantify">
                <span>Quantity:</span>
                <input type="number" min="1" max="100" value="1">
            </div>
            <div class="price">
                ${product.price} ${product.oldPrice ? `<span>${product.oldPrice}</span>` : ''}
            </div>
            <a href="#" class="btn" onclick="showPlantModal(${index})">Add to cart</a>
        `;
        productContainer.appendChild(box);
    });
}
/*
// ===== MODAL FUNCTIONS =====
function showCategoryModal(index) {
    const category = categories[index];
    document.getElementById('modal-image').src = category.image;
    document.getElementById('modal-name').textContent = category.name;
    document.getElementById('modal-price').textContent = category.price;
    document.getElementById('modal-oldprice').textContent = category.oldPrice || '';
    document.getElementById('modal-care').textContent = category.care;
    document.getElementById('modal-stock').textContent = category.stock;
    document.getElementById('modal-link').href = category.link;
    document.getElementById('plant-modal').style.display = 'flex';
}

function showPlantModal(index) {
    const product = products[index];
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-name').textContent = product.name;
    document.getElementById('modal-price').textContent = product.price;
    document.getElementById('modal-oldprice').textContent = product.oldPrice || '';
    document.getElementById('modal-care').textContent = product.care;
    document.getElementById('modal-stock').textContent = product.stock;
    document.getElementById('modal-link').href = product.link;
    document.getElementById('plant-modal').style.display = 'flex';
}
*/

// ===== MODAL FUNCTIONS WITH HIGHLIGHTING =====
function showCategoryModal(index) {
    const category = categories[index];
    document.getElementById('modal-image').src = category.image;
    document.getElementById('modal-name').textContent = category.name;
    document.getElementById('modal-price').textContent = category.price;
    document.getElementById('modal-oldprice').textContent = category.oldPrice || '';
    document.getElementById('modal-care').textContent = category.care;
    document.getElementById('modal-stock').textContent = category.stock;
    
    // FIX: Set correct link for categories with highlighting
    document.getElementById('modal-link').href = "#Category";
    document.getElementById('modal-link').textContent = "Go to Category";
    document.getElementById('modal-link').onclick = function() {
        // Remove previous highlights
        removeAllHighlights();
        // Add highlight to this category
        highlightCategory(index);
        document.getElementById('plant-modal').style.display = 'none';
        return true;
    };
    
    document.getElementById('plant-modal').style.display = 'flex';
}

function showPlantModal(index) {
    const product = products[index];
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-name').textContent = product.name;
    document.getElementById('modal-price').textContent = product.price;
    document.getElementById('modal-oldprice').textContent = product.oldPrice || '';
    document.getElementById('modal-care').textContent = product.care;
    document.getElementById('modal-stock').textContent = product.stock;
    
    // FIX: Set correct link for products with highlighting
    document.getElementById('modal-link').href = "#Product";
    document.getElementById('modal-link').textContent = "Go to Product";
    document.getElementById('modal-link').onclick = function() {
        // Remove previous highlights
        removeAllHighlights();
        // Add highlight to this product
        highlightProduct(index);
        document.getElementById('plant-modal').style.display = 'none';
        return true;
    };
    
    document.getElementById('plant-modal').style.display = 'flex';
}


// ===== HIGHLIGHT FUNCTIONS =====
function removeAllHighlights() {
    // Remove highlights from all categories
    document.querySelectorAll('#category-container .box').forEach(box => {
        box.classList.remove('highlight-category');
    });
    // Remove highlights from all products
    document.querySelectorAll('#product-container .box').forEach(box => {
        box.classList.remove('highlight-item');
    });
}

function highlightCategory(index) {
    const categoryBoxes = document.querySelectorAll('#category-container .box');
    if (categoryBoxes[index]) {
        categoryBoxes[index].classList.add('highlight-category');
        // Scroll to the category section
        setTimeout(() => {
            categoryBoxes[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
}

function highlightProduct(index) {
    const productBoxes = document.querySelectorAll('#product-container .box');
    if (productBoxes[index]) {
        productBoxes[index].classList.add('highlight-item');
        // Scroll to the product section
        setTimeout(() => {
            productBoxes[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
}

// ===== FILTER FUNCTIONS =====
function initializeFilters() {
    console.log("Initializing filters...");
    
    // Category filters - ONLY affect categories
    const categoryFilterButtons = document.querySelectorAll('#Category .filter-btn');
    categoryFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log("CATEGORY filter clicked:", button.dataset.category);
            categoryFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            renderCategories(button.dataset.category);
        });
    });

    // Product filters - ONLY affect products
    const productFilterButtons = document.querySelectorAll('#Product .filter-btn');
    productFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log("PRODUCT filter clicked:", button.dataset.category);
            productFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.dataset.category;
            if(category === "all") {
                renderProducts(products);
            } else {
                renderProducts(products.filter(p => p.category === category));
            }
        });
    });
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM loaded - initializing...");
    renderCategories('all');
    renderProducts(products);
    initializeFilters();
});

// Containers
const categoryContainer = document.getElementById('category-container');
const productContainer = document.getElementById('product-container');

// Initial render
renderProducts(products);




// Close modal
document.getElementById('close-modal').onclick = function() {
    document.getElementById('plant-modal').style.display = 'none';
};

//Exsiting code

// Automatically close modal when "Go To Product" is clicked
/*S
document.getElementById('modal-link').onclick = function() {
    document.getElementById('plant-modal').style.display = 'none';
    // Allow the link to work as normal
};*/



// Search input and results div
const searchInput = document.getElementById('search-bar');
const resultsDiv = document.getElementById('search-results');


/*
// <-- ADD THIS HERE -->
const uploadPhoto = document.getElementById('upload-photo');
uploadPhoto.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const uploadedImage = e.target.result; // Base64 of uploaded image
        console.log('Image uploaded:', uploadedImage);

        // Step 3: Use this image to search or preview
    };
    reader.readAsDataURL(file);
});*/

// ===== CAMERA UPLOAD FUNCTIONALITY =====
const uploadPhoto = document.getElementById('upload-photo');
const cameraIcon = document.querySelector('.fa-camera');

// Add click event to camera icon
cameraIcon.parentElement.addEventListener('click', function(e) {
    e.preventDefault();
    uploadPhoto.click();
});

uploadPhoto.addEventListener('change', handleImageUpload);

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.match('image.*')) {
        alert('Please select an image file (JPEG, PNG, GIF, etc.)');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
    }

    const reader = new FileReader();
    
    reader.onload = function(e) {
        const uploadedImage = e.target.result;
        console.log('Image uploaded successfully:', file.name);
        
        // Process the uploaded image for plant identification/search
        processUploadedImage(uploadedImage, file);
    };
    
    reader.onerror = function() {
        alert('Error reading the image file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

function processUploadedImage(imageData, file) {
    // Show loading state
    showUploadLoading();
    
    // Simulate plant identification (replace with actual API call)
    setTimeout(() => {
        // For demo purposes, we'll simulate finding similar plants
        const similarPlants = findSimilarPlantsByImage(file.name);
        
        // Display search results based on the uploaded image
        displayImageSearchResults(similarPlants);
        
        // Hide loading state
        hideUploadLoading();
    }, 1500);
}

function findSimilarPlantsByImage(filename) {
    // This is a mock function - replace with actual plant identification API
    // For now, we'll return some sample results based on filename patterns
    
    const mockResults = [
        {
            name: "Monstera Deliciosa",
            image: "./images/product1.jpg",
            price: "$34.70",
            confidence: "85% match",
            scientific: "Monstera deliciosa",
            care: "Large split leaves, tropical beauty"
        },
        {
            name: "Fiddle Leaf Fig", 
            image: "./images/product2.jpg",
            price: "$45.99",
            confidence: "78% match",
            scientific: "Ficus lyrata",
            care: "Trendy large leaves, bright indirect light"
        },
        {
            name: "Snake Plant",
            image: "./images/product5.jpg", 
            price: "$28.99",
            confidence: "72% match",
            scientific: "Sansevieria trifasciata",
            care: "Drought tolerant, glossy leaves"
        }
    ];
    
    return mockResults;
}

function displayImageSearchResults(results) {
    const resultsContainer = document.getElementById('search-results');
    const searchInput = document.getElementById('search-bar');
    
    // Clear previous results
    resultsContainer.innerHTML = '';
    
    // Add header for image search results
    const header = document.createElement('div');
    header.className = 'result-item';
    header.style.background = '#e8f5e8';
    header.style.fontWeight = 'bold';
    header.innerHTML = '<i class="fas fa-camera"></i> Image Search Results';
    resultsContainer.appendChild(header);
    
    // Display results
    if (results.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'result-item';
        noResults.textContent = 'No similar plants found. Try a different image.';
        resultsContainer.appendChild(noResults);
    } else {
        results.forEach((plant, index) => {
            const item = document.createElement('div');
            item.className = 'result-item';
            item.innerHTML = `
                <img src="${plant.image}" alt="${plant.name}" style="width:30px;height:30px;margin-right:10px;">
                <div style="flex:1;">
                    <div style="font-weight:bold;">${plant.name}</div>
                    <div style="font-size:1.2rem;color:#666;">${plant.confidence} • ${plant.price}</div>
                </div>
            `;
            
            item.onclick = function() {
                // Find the closest matching product in our database
                const productIndex = products.findIndex(p => 
                    p.name.toLowerCase().includes(plant.name.toLowerCase().split(' ')[0])
                );
                
                if (productIndex !== -1) {
                    showPlantModal(productIndex);
                } else {
                    // Show custom modal for the identified plant
                    showIdentifiedPlantModal(plant);
                }
                
                resultsContainer.style.display = 'none';
                searchInput.value = '';
                uploadPhoto.value = ''; // Reset file input
            };
            
            resultsContainer.appendChild(item);
        });
    }
    
    resultsContainer.style.display = 'block';
}

function showIdentifiedPlantModal(plant) {
    document.getElementById('modal-image').src = plant.image;
    document.getElementById('modal-name').textContent = plant.name;
    document.getElementById('modal-scientific').textContent = plant.scientific || 'Not specified';
    document.getElementById('modal-description').textContent = `Identified via image search (${plant.confidence})`;
    document.getElementById('modal-price').textContent = plant.price;
    document.getElementById('modal-oldprice').textContent = '';
    document.getElementById('modal-care').textContent = plant.care;
    document.getElementById('modal-sunlight').textContent = 'Bright indirect light';
    document.getElementById('modal-watering').textContent = 'Moderate';
    document.getElementById('modal-size').textContent = 'Medium';
    document.getElementById('modal-stock').textContent = 'In stock';
    
    document.getElementById('modal-link').href = "#Product";
    document.getElementById('modal-link').textContent = "View Similar Plants";
    
    document.getElementById('plant-modal').style.display = 'flex';
}

function showUploadLoading() {
    // Create and show loading indicator
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'upload-loading';
    loadingDiv.innerHTML = `
        <div style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:white; padding:20px; border-radius:10px; box-shadow:0 0 20px rgba(0,0,0,0.3); z-index:10000; text-align:center;">
            <i class="fas fa-spinner fa-spin" style="font-size:3rem; color:var(--green); margin-bottom:10px;"></i>
            <div>Identifying plant...</div>
        </div>
    `;
    document.body.appendChild(loadingDiv);
}

function hideUploadLoading() {
    const loadingDiv = document.getElementById('upload-loading');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Add drag and drop functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchContainer = document.querySelector('.search-bar-container');
    
    // Add drag and drop event listeners
    searchContainer.addEventListener('dragover', function(e) {
        e.preventDefault();
        searchContainer.style.background = 'rgba(255, 255, 255, 0.3)';
    });
    
    searchContainer.addEventListener('dragleave', function(e) {
        e.preventDefault();
        searchContainer.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    
    searchContainer.addEventListener('drop', function(e) {
        e.preventDefault();
        searchContainer.style.background = 'rgba(255, 255, 255, 0.2)';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (file.type.match('image.*')) {
                // Create a mock event object for the handleImageUpload function
                const mockEvent = { target: { files: [file] } };
                handleImageUpload(mockEvent);
            } else {
                alert('Please drop an image file');
            }
        }
    });
});

/*
// ← ADD THE NEW INPUT EVENT LISTENER HERE
searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase(); // convert to lowercase
    resultsDiv.innerHTML = ''; // clear previous results

    if (query.length === 0) {
        resultsDiv.classList.remove('active');
        return;
    }

    // Filter products whose name starts with the query
    const matchedProducts = products.filter(p => p.name.toLowerCase().startsWith(query));

    if (matchedProducts.length === 0) {
        resultsDiv.innerHTML = `<div class="result-item">No results found.</div>`;
    } else {
        matchedProducts.forEach(p => {
            const item = document.createElement('div');
            item.className = 'result-item';
            const regex = new RegExp(`(${query})`, 'gi'); // case-insensitive
            const highlightedName = p.name.replace(regex, '<mark>$1</mark>');
            item.innerHTML = `<img src="${p.image}" alt="" style="width:30px;height:30px;margin-right:10px;"> <span>${highlightedName}</span>`;

            
            //item.innerHTML = `<img src="${p.image}" alt="" style="width:30px;height:30px;margin-right:10px;"> <span>${p.name}</span>`;
            item.onclick = () => showPlantModal(p); // show modal on click
            resultsDiv.appendChild(item);
        });
    }

    resultsDiv.classList.add('active'); // show dropdown
});

*/

document.addEventListener('click', function(e) {
    if (!resultsDiv.contains(e.target) && e.target.id !== 'search-bar') {
        resultsDiv.classList.remove('active');
    }
});



/*
// ===== INTELLIGENT SEARCH FUNCTION =====
function intelligentSearch(items, query) {
    console.log("Intelligent search for:", query);
    
    // Country detection
    const countries = ["usa", "india", "japan", "france", "germany", "uk", "canada", "australia", "sri lanka", "us"];
    const countryMatch = countries.find(country => query.includes(country));
    
    // Price range detection
    const priceRangeMatch = query.match(/(\d+)\s*-\s*(\d+)/) || 
                           query.match(/(?:under|below|less than)\s*\$?(\d+)/) || 
                           query.match(/(?:over|above|more than)\s*\$?(\d+)/);
    
    console.log("Country match:", countryMatch);
    console.log("Price range match:", priceRangeMatch);
    
    return items.filter(item => {
        // Country filtering
        if (countryMatch && item.countries) {
            const hasCountry = item.countries.some(country => 
                country.toLowerCase().includes(countryMatch)
            );
            console.log(`Item ${item.name} has country ${countryMatch}:`, hasCountry);
            if (!hasCountry) return false;
        }
        
        // Price range filtering
        if (priceRangeMatch) {
            const itemPrice = parseFloat(item.price.replace(/[^\d.]/g, ''));
            console.log(`Item ${item.name} price:`, itemPrice);
            
            if (priceRangeMatch[1] && priceRangeMatch[2]) { // $10-50 format
                const minPrice = parseInt(priceRangeMatch[1]);
                const maxPrice = parseInt(priceRangeMatch[2]);
                if (itemPrice < minPrice || itemPrice > maxPrice) return false;
            }
            else if (priceRangeMatch[1] && (query.includes('under') || query.includes('below'))) { // under $30
                const maxPrice = parseInt(priceRangeMatch[1]);
                if (itemPrice > maxPrice) return false;
            }
            else if (priceRangeMatch[1] && (query.includes('over') || query.includes('above'))) { // over $20
                const minPrice = parseInt(priceRangeMatch[1]);
                if (itemPrice < minPrice) return false;
            }
        }
        
        // Regular text search (if no specific filters matched)
        if (!priceRangeMatch && !countryMatch) {
            return (
                (item.name && item.name.toLowerCase().includes(query)) ||
                (item.care && item.care.toLowerCase().includes(query)) ||
                (item.category && item.category.toLowerCase().includes(query))
            );
        }
        
        return true;
    });
}
*/

/*
// ===== SIMPLE SEARCH FUNCTION =====
function simpleSearch(items, query) {
    const cleanQuery = query.toLowerCase();
    
    return items.filter(item => {
        // Extract price as number
        const itemPrice = parseFloat(item.price.replace(/[^\d.]/g, ''));
        
        // Check for price patterns
        if (cleanQuery.includes('-')) {
            // Price range: "10-20"
            const [min, max] = cleanQuery.split('-').map(num => parseFloat(num.trim()));
            if (!isNaN(min) && !isNaN(max)) {
                return itemPrice >= min && itemPrice <= max;
            }
        }
        else if (cleanQuery.includes('under') || cleanQuery.includes('below')) {
            // Under price: "under 20"
            const priceMatch = cleanQuery.match(/(\d+)/);
            if (priceMatch) {
                const maxPrice = parseFloat(priceMatch[1]);
                return itemPrice <= maxPrice;
            }
        }
        else if (cleanQuery.includes('over') || cleanQuery.includes('above')) {
            // Over price: "over 20"
            const priceMatch = cleanQuery.match(/(\d+)/);
            if (priceMatch) {
                const minPrice = parseFloat(priceMatch[1]);
                return itemPrice >= minPrice;
            }
        }
        
        // Text search in name, care, category
        return (
            item.name.toLowerCase().includes(cleanQuery) ||
            (item.care && item.care.toLowerCase().includes(cleanQuery)) ||
            (item.category && item.category.toLowerCase().includes(cleanQuery)) ||
            item.price.toLowerCase().includes(cleanQuery)
        );
    });
}
*/
// ===== FIXED SIMPLE SEARCH FUNCTION =====
function simpleSearch(items, query) {
    const cleanQuery = query.toLowerCase();
    
    return items.filter(item => {
        // Extract price as number for price-based searches
        const itemPrice = parseFloat(item.price.replace(/[^\d.]/g, ''));
        
        // Check for price patterns ONLY if query contains numbers
        if (/\d/.test(cleanQuery)) {
            if (cleanQuery.includes('-')) {
                // Price range: "10-20"
                const [min, max] = cleanQuery.split('-').map(num => parseFloat(num.trim()));
                if (!isNaN(min) && !isNaN(max)) {
                    return itemPrice >= min && itemPrice <= max;
                }
            }
            else if (cleanQuery.includes('under') || cleanQuery.includes('below')) {
                // Under price: "under 20"
                const priceMatch = cleanQuery.match(/(\d+)/);
                if (priceMatch) {
                    const maxPrice = parseFloat(priceMatch[1]);
                    return itemPrice <= maxPrice;
                }
            }
            else if (cleanQuery.includes('over') || cleanQuery.includes('above')) {
                // Over price: "over 20"
                const priceMatch = cleanQuery.match(/(\d+)/);
                if (priceMatch) {
                    const minPrice = parseFloat(priceMatch[1]);
                    return itemPrice >= minPrice;
                }
            }
            else {
                // Exact price search like "15"
                const priceMatch = cleanQuery.match(/(\d+)/);
                if (priceMatch) {
                    const searchPrice = parseFloat(priceMatch[1]);
                    // Allow $1 difference for exact price matching
                    return Math.abs(itemPrice - searchPrice) < 1;
                }
            }
        }
        
        // Text search in name, care, category, AND countries
        return (
            item.name.toLowerCase().includes(cleanQuery) ||
            (item.care && item.care.toLowerCase().includes(cleanQuery)) ||
            (item.category && item.category.toLowerCase().includes(cleanQuery)) ||
            item.price.toLowerCase().includes(cleanQuery) ||
            (item.countries && item.countries.some(country => 
                country.toLowerCase().includes(cleanQuery)
            ))
        );
    });
}

// ===== REAL-TIME SEARCH (Optional) =====
searchInput.addEventListener('input', function() {
    // Simulate form submit to use the same handleSearch function
    handleSearch({ preventDefault: () => {} });
});

/*
// ===== SEARCH FUNCTION (UPDATED FOR BOTH ARRAYS) =====
function handleSearch(event) {
    event.preventDefault();
    const query = document.getElementById('search-bar').value.trim().toLowerCase();
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '';

    // Search both categories and products
    const allItems = [...categories, ...products];
    
    const results = query ? intelligentSearch(allItems, query) : allItems;

    if (results.length === 0) {
        resultsContainer.innerHTML = '<div class="result-item">No results found.</div>';
    } else {
        results.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'result-item';
            itemDiv.innerHTML = `<img src="${item.image}" alt="" style="width:30px;height:30px;margin-right:10px;vertical-align:middle;"> <span>${item.name}</span>`;
            
            if (categories.includes(item)) {
                itemDiv.onclick = () => showCategoryModal(categories.indexOf(item));
            } else {
                itemDiv.onclick = () => showPlantModal(products.indexOf(item));
            }
            
            resultsContainer.appendChild(itemDiv);
        });
    }
    resultsContainer.style.display = 'block';
    return false;
}
*/

// ===== FIXED SEARCH FUNCTION =====
function handleSearch(event) {
    event.preventDefault();
    const query = document.getElementById('search-bar').value.trim();
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '';

    if (query.length === 0) {
        resultsContainer.style.display = 'none';
        return false;
    }

    // Search both categories and products
    const allItems = [...categories, ...products];
    
    // Use simple search instead of intelligentSearch for now
    const results = simpleSearch(allItems, query);

    if (results.length === 0) {
    resultsContainer.innerHTML = '<div class="result-item">No results found.</div>';
} else {
    results.forEach((item, resultIndex) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'result-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="" style="width:30px;height:30px;margin-right:10px;vertical-align:middle;">
            <span>${item.name} - ${item.price}</span>
        `;
        
        // FIXED: Use the actual result object instead of finding by name
        itemDiv.onclick = function() {
            // Check if it's a category or product from the original arrays
            const isCategory = categories.some(cat => 
                cat.name === item.name && cat.image === item.image
            );
            
            if (isCategory) {
                const catIndex = categories.findIndex(cat => 
                    cat.name === item.name && cat.image === item.image
                );
                showCategoryModal(catIndex);
            } else {
                // For products, find the exact match
                const prodIndex = products.findIndex(prod => 
                    prod.name === item.name && 
                    prod.image === item.image && 
                    prod.price === item.price
                );
                showPlantModal(prodIndex);
            }
            
            resultsContainer.style.display = 'none';
            searchInput.value = '';
        };
        
        resultsContainer.appendChild(itemDiv);
    });
}
/*
    if (results.length === 0) {
        resultsContainer.innerHTML = '<div class="result-item">No results found.</div>';
    } else {
        results.forEach((item) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'result-item';
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="" style="width:30px;height:30px;margin-right:10px;vertical-align:middle;">
                <span>${item.name} - ${item.price}</span>
            `;
            
            // FIXED: Proper click handler
            itemDiv.onclick = function() {
                // Find item in original arrays
                const catIndex = categories.findIndex(cat => cat.name === item.name);
                const prodIndex = products.findIndex(prod => prod.name === item.name);
                
                if (catIndex !== -1) {
                    showCategoryModal(catIndex);
                } else if (prodIndex !== -1) {
                    showPlantModal(prodIndex);
                }
                
                resultsContainer.style.display = 'none';
                searchInput.value = '';
            };
            
                        
            resultsContainer.appendChild(itemDiv);
        });
    }*/
    
    resultsContainer.style.display = 'block';
    return false;
}

// Hide results when clicking outside
document.addEventListener('click', function(e) {
    const resultsContainer = document.getElementById('search-results');
    if (!resultsContainer.contains(e.target) && e.target.id !== 'search-bar') {
        resultsContainer.style.display = 'none';
    }
});



/*

function renderCategories(category = 'all') {
    console.log("=== RENDER CATEGORIES DEBUG ===");
    console.log("Filtering categories for:", category);
    
    const categoryContainer = document.getElementById('category-container');
    categoryContainer.innerHTML = '';
    
    let categoriesToShow = categories;
    
    if (category !== 'all') {
        categoriesToShow = categories.filter(cat => cat.category === category);
        console.log("Filtered categories:", categoriesToShow);
    }
    
    // ⚠️ PROBLEM AREA - Check if this is affecting products
    //console.log("Is this also rendering products?");
    console.log("Rendering", categoriesToShow.length, "categories");
    
    categoriesToShow.forEach((cat, index) => {
        const box = document.createElement('div');
        box.className = 'box';
        box.dataset.category = cat.category;
        
        box.innerHTML = `
            <img src="${cat.image}" alt="${cat.name}">
            <div class="content">
                <h3>${cat.name}</h3>
                <div class="price">
                    ${cat.price} ${cat.oldPrice ? `<span>${cat.oldPrice}</span>` : ''}
                </div>
                <a href="#" class="btn" onclick="showCategoryModal(${index})">Shop now</a>
            </div>
        `;
        
        categoryContainer.appendChild(box);
    });
    
    console.log("=== END CATEGORIES DEBUG ===");
}

*/










function initializeCategoryFilters() {
    const categoryFilterButtons = document.querySelectorAll('#Category .filter-btn');
    categoryFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.dataset.category;
            console.log("Category filter clicked:", category);
            renderCategories(category);
        });
    });
}



