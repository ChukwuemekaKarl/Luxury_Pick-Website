
        // ===== GLOBAL FUNCTIONALITY =====
        
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
        }
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Search functionality
       /* const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const searchTerm = prompt('Enter search term:');
                if (searchTerm) {
                    alert(`Searching for: ${searchTerm}`);
                    // In a real implementation, you would redirect to search results
                }
            });
        }*/
        
        // Wishlist functionality
        document.addEventListener('click', (e) => {
            if (e.target.closest('.wishlist-btn')) {
                const btn = e.target.closest('.wishlist-btn');
                btn.classList.toggle('active');
                btn.innerHTML = btn.classList.contains('active') 
                    ? '<i class="fas fa-heart"></i>' 
                    : '<i class="far fa-heart"></i>';
                
                // Show notification
                showNotification(btn.classList.contains('active') 
                    ? 'Added to wishlist' 
                    : 'Removed from wishlist');
            }
        });
        
        // Notification function
        function showNotification(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: var(--charcoal);
                color: white;
                padding: 15px 25px;
                border-radius: 4px;
                z-index: 10000;
                font-family: 'Montserrat', sans-serif;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                transform: translateY(100px);
                opacity: 0;
                transition: all 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateY(0)';
                notification.style.opacity = '1';
            }, 10);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.transform = 'translateY(100px)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

         // Function to load page content
        function loadPage(page) {
            const mainContent = document.getElementById('main-content');
            
            // Set the page title
            const pageTitles = {
                'index.html': 'Luxury Pick | Home',
                'collections.html': 'Luxury Pick | Collections',
                'about.html': 'Luxury Pick | About Us',
                'blog.html': 'Luxury Pick | Blog',
                'contact.html': 'Luxury Pick | Contact'
            };
            
            document.title = pageTitles[page] || 'Luxury Pick';
            
            // Load the page content
            mainContent.innerHTML = pages[page] || pages['index.html'];
            
            // If collections page, render products
            if (page === 'collections.html') {
                renderProducts();
            }
            
            // If blog page, render articles
            if (page === 'blog.html') {
                renderArticles();
            }
            
            // Add event listeners for forms
            setupForms();
            
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        }
        
        // Function to render products on collections page
        function renderProducts() {
            const productsGrid = document.querySelector('.products-grid');
            if (!productsGrid) return;
            
            productsGrid.innerHTML = '';
            
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div style="position: relative;">
                        <img src="${product.image}" alt="${product.name}" class="product-img">
                        <div class="wishlist-btn">
                            <i class="far fa-heart"></i>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-price">$${product.price.toLocaleString()}</p>
                        <a href="#" class="btn" style="padding: 10px 20px; margin-top: 1rem; width: 100%; text-align: center;">View Details</a>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
        }
        
        // Function to render articles on blog page
        function renderArticles() {
            const articlesGrid = document.querySelector('.articles-grid');
            if (!articlesGrid) return;
            
            articlesGrid.innerHTML = '';
            
            articles.forEach(article => {
                const articleCard = document.createElement('div');
                articleCard.className = 'article-card';
                articleCard.innerHTML = `
                    <img src="${article.image}" alt="${article.title}" class="article-img">
                    <div class="article-info">
                        <div class="article-meta">
                            <span>By ${article.author}</span>
                            <span>${article.date}</span>
                        </div>
                        <h3>${article.title}</h3>
                        <p>${article.excerpt}</p>
                        <a href="#" style="color: var(--gold); text-decoration: none; font-weight: 500; display: inline-block; margin-top: 1rem;">Read More →</a>
                    </div>
                `;
                articlesGrid.appendChild(articleCard);
            });
        }
        
        // Function to setup form submissions
        function setupForms() {
            // Consultation form
            const consultationForm = document.getElementById('consultationForm');
            if (consultationForm) {
                consultationForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    showNotification('Consultation request submitted successfully! We will contact you within 24 hours.');
                    this.reset();
                });
            }
            
            // Newsletter forms
            const newsletterForms = document.querySelectorAll('.newsletter-form');
            newsletterForms.forEach(form => {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const email = this.querySelector('input[type="email"]').value;
                    showNotification(`Thank you for subscribing with ${email}!`);
                    this.reset();
                });
            });
        }
        
        // Function to handle navigation
        function handleNavigation(e) {
            // If it's an anchor tag with href starting with a page
            if (e.target.tagName === 'A' && e.target.getAttribute('href')) {
                const href = e.target.getAttribute('href');
                
                // Check if it's one of our pages
                if (pages.hasOwnProperty(href)) {
                    e.preventDefault();
                    loadPage(href);
                    
                    // Update URL without reloading page
                    window.history.pushState({page: href}, '', href);
                }
            }
        }
        
        // Set up event listeners for navigation
        document.addEventListener('click', handleNavigation);
        
        // Handle browser back/forward buttons
        window.addEventListener('popstate', function(e) {
            const page = window.location.pathname.substring(1) || 'index.html';
            if (pages.hasOwnProperty(page)) {
                loadPage(page);
            }
        });
        
        // Initialize page based on URL
        function initPage() {
            // Get the current page from URL
            const path = window.location.pathname;
            const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
            
            // If it's a page we have content for, load it
            if (pages.hasOwnProperty(page)) {
                loadPage(page);
            } else {
                // Otherwise load home page
                loadPage('index.html');
            }
        }
        
        // Initialize the page when DOM is loaded
        document.addEventListener('DOMContentLoaded', initPage);