// Function to update the cart counter display from browser storage
function updateCartDisplay() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartCount = cartItems.length;

    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        // Adjust display for mobile vs desktop
        const textDisplay = 'window.innerWidth <= 768 ? (${cartCount}) : ` Cart (${cartCount})`';
        cartIcon.innerHTML = `<i class="fas fa-shopping-cart"></i> ${textDisplay}`;
    }
}

// Function to handle the Add to Cart click
function handleAddToCart(event) {
    const button = event.target;
    if (button.disabled) return;

    const productCard = button.closest('.product-card');
    const productId = productCard.getAttribute('data-product-id');
    const productName = productCard.getAttribute('data-name');
    
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    const existingItem = cartItems.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1; 
    } else {
        cartItems.push({ id: productId, name: productName, quantity: 1 }); 
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    updateCartDisplay();

    button.textContent = 'Added!';
    button.disabled = true;
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.disabled = false;
    }, 1500); 
}

// --- Side Menu Functions (Triple Line) ---
function openNav() {
    document.getElementById("sideMenu").style.width = "280px";
}

function closeNav() {
    document.getElementById("sideMenu").style.width = "0";
}

// --- Modal Functions (Login Pop-up) ---
function openLoginModal() {
    closeNav(); 
    document.getElementById("loginModal").style.display = "block";
}

function closeLoginModal() {
    document.getElementById("loginModal").style.display = "none";
}

// Function for Login Form Validation
function handleLoginFormSubmit(event) {
    event.preventDefault(); 
    
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const messageDisplay = document.getElementById('message');

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    messageDisplay.textContent = '';
    messageDisplay.style.color = 'red';

    if (email === '' || password === '') {
        messageDisplay.textContent = 'Please fill in both email and password.';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        messageDisplay.textContent = 'Please enter a valid email address.';
        return;
    }

    messageDisplay.textContent = 'Validation successful! Sending data to server...';
    messageDisplay.style.color = 'green';
}

// --- Event Listeners (Ensure all elements are found and connected) ---
document.addEventListener('DOMContentLoaded', () => {
    
    updateCartDisplay(); 
    
    // 1. Add to Cart Listeners
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });

    // 2. Side Menu Listeners (Crucial for the click issue)
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.querySelector('.side-menu .closebtn');

    if (menuBtn) {
        // This connects the triple line button to the openNav function
        menuBtn.addEventListener('click', openNav);
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeNav);
    }
    
    // 3. Modal/Login Listeners
    const loginLink = document.querySelector('.login-link');
    const closeMdlBtn = document.querySelector('.close-modal-btn');
    const loginForm = document.getElementById('loginForm');

    if (loginLink) {
        loginLink.addEventListener('click', (event) => {
            event.preventDefault(); 
            openLoginModal();
        });
    }
    
    if (closeMdlBtn) {
        closeMdlBtn.addEventListener('click', closeLoginModal);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginFormSubmit);
    }
    
    // Close modal when user clicks outside
    window.onclick = function(event) {
      const modal = document.getElementById('loginModal');
      if (event.target == modal) {
        closeLoginModal();
      }
    }

    // Update cart display on window resize
    window.addEventListener('resize', updateCartDisplay);
});