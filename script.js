// JavaScript File: js/script.js

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.btn-outline');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const medicineName = this.closest('.medicine-card').querySelector('.medicine-name').textContent;
            alert(`Added ${medicineName} to your cart!`);
            // In a real application, you would add the item to a cart object or array
        });
    });
    
    // Form validation for contact form (if on contact page)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateContactForm()) {
                // In a real application, you would submit the form data to a server
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
    
    // Medicine filtering functionality (if on medicines page)
    const categoryFilters = document.querySelectorAll('.category-filter');
    if (categoryFilters.length > 0) {
        categoryFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Remove active class from all filters
                categoryFilters.forEach(f => f.classList.remove('active'));
                // Add active class to clicked filter
                this.classList.add('active');
                
                // Get the category to filter by
                const category = this.getAttribute('data-category');
                filterMedicines(category);
            });
        });
    }
});

// Search function
function performSearch() {
    const searchTerm = document.querySelector('.search-input').value.trim();
    if (searchTerm) {
        // In a real application, you would redirect to the medicines page with the search term
        // or make an API call to fetch search results
        window.location.href = `medicines.html?search=${encodeURIComponent(searchTerm)}`;
    } else {
        alert('Please enter a search term');
    }
}

// Contact form validation
function validateContactForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name) {
        alert('Please enter your name');
        return false;
    }
    
    if (!email) {
        alert('Please enter your email');
        return false;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return false;
    }
    
    if (!message) {
        alert('Please enter your message');
        return false;
    }
    
    return true;
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Medicine filtering function
function filterMedicines(category) {
    // In a real application, this would filter the displayed medicines
    // based on the selected category
    const medicineCards = document.querySelectorAll('.medicine-card');
    
    medicineCards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
        } else {
            const medicineCategory = card.getAttribute('data-category');
            if (medicineCategory === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Blog pagination functionality (if on blog page)
function setupBlogPagination() {
    const blogPosts = document.querySelectorAll('.blog-post');
    const postsPerPage = 5;
    let currentPage = 1;
    
    if (blogPosts.length > 0) {
        // Initially show only the first page of posts
        showPage(currentPage);
        
        // Create pagination controls if needed
        if (blogPosts.length > postsPerPage) {
            createPaginationControls(Math.ceil(blogPosts.length / postsPerPage));
        }
    }
}

function showPage(pageNumber) {
    const blogPosts = document.querySelectorAll('.blog-post');
    const postsPerPage = 5;
    
    blogPosts.forEach((post, index) => {
        if (index >= (pageNumber - 1) * postsPerPage && index < pageNumber * postsPerPage) {
            post.style.display = 'block';
        } else {
            post.style.display = 'none';
        }
    });
}

function createPaginationControls(totalPages) {
    const paginationContainer = document.createElement('div');
    paginationContainer.className = 'pagination';
    
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        pageButton.className = 'page-btn';
        pageButton.addEventListener('click', function() {
            showPage(i);
            // Update active page button
            document.querySelectorAll('.page-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
        });
        
        if (i === 1) {
            pageButton.classList.add('active');
        }
        
        paginationContainer.appendChild(pageButton);
    }
    
    const blogContainer = document.querySelector('.blog-container');
    if (blogContainer) {
        blogContainer.appendChild(paginationContainer);
    }
}

// Initialize blog pagination if on blog page
if (window.location.pathname.includes('blog.html')) {
    document.addEventListener('DOMContentLoaded', setupBlogPagination);
}