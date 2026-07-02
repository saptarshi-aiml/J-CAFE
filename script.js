/* =====================================================
   JACKPOT CAFE - Premium Casino-Themed Café Website
   JavaScript - Complete Functionality
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ==================== LOADING SCREEN ====================
    const loadingScreen = document.getElementById('loading-screen');
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            document.body.classList.remove('loading');
        }, 2200);
    });

    // Fallback: hide loader after max time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.classList.remove('loading');
    }, 4000);

    // ==================== NAVBAR ====================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll handler for navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, { passive: true });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        navToggle.setAttribute('aria-expanded', isOpen);
        
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const scrollY = window.pageYOffset + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ==================== HERO PARTICLES ====================
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animFrameId;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }
            
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.fadeSpeed = Math.random() * 0.005 + 0.002;
                this.growing = Math.random() > 0.5;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.growing) {
                    this.opacity += this.fadeSpeed;
                    if (this.opacity >= 0.5) this.growing = false;
                } else {
                    this.opacity -= this.fadeSpeed;
                    if (this.opacity <= 0.05) this.growing = true;
                }
                
                if (this.x < 0 || this.x > canvas.width || 
                    this.y < 0 || this.y > canvas.height) {
                    this.reset();
                }
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Create particles
        const particleCount = Math.min(60, Math.floor(window.innerWidth / 25));
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animFrameId = requestAnimationFrame(animateParticles);
        }

        // Only animate when hero is visible
        const heroObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateParticles();
            } else {
                cancelAnimationFrame(animFrameId);
            }
        }, { threshold: 0.1 });

        heroObserver.observe(document.getElementById('home'));
    }

    // ==================== COUNTER ANIMATION ====================
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const start = 0;
            const startTime = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad
                const easeOut = 1 - (1 - progress) * (1 - progress);
                const current = Math.floor(easeOut * target);
                
                counter.textContent = current;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }
            
            requestAnimationFrame(updateCounter);
        });
    }

    // Trigger counters when hero is in view
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
        }
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // ==================== SCROLL REVEAL ====================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==================== MENU DATA & RENDERING ====================
    const menuData = [
        // Starters
        { name: "American Corn & Pepper Salt", price: 249, category: "starters", desc: "Crispy golden corn kernels tossed with fragrant pepper salt seasoning", popular: false, img: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&h=300&fit=crop&auto=format" },
        { name: "Baked Maggie (JC Special)", price: 199, category: "starters", desc: "Our signature baked maggie with premium cheese and secret spices", popular: true, img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop&auto=format" },
        { name: "Cheese Balls", price: 249, category: "starters", desc: "Golden crispy cheese balls with a molten center, served with dipping sauce", popular: false, img: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400&h=300&fit=crop&auto=format" },
        { name: "Cheese Maggie", price: 159, category: "starters", desc: "Classic maggie elevated with generous layers of melted cheese", popular: false, img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop&auto=format" },
        { name: "Cheesy Fries", price: 199, category: "starters", desc: "Crispy fries smothered in our signature cheese sauce blend", popular: true, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop&auto=format" },
        { name: "Chilli Mushroom", price: 249, category: "starters", desc: "Tender mushrooms in a spicy Indo-Chinese chilli sauce", popular: false, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop&auto=format" },
        { name: "Chilli Potato", price: 249, category: "starters", desc: "Crispy potato fingers tossed in aromatic chilli garlic sauce", popular: true, img: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop&auto=format" },
        { name: "Crispy Chilly Babycorn", price: 249, category: "starters", desc: "Crunchy babycorn coated in a fiery chilli glaze", popular: false, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop&auto=format" },
        { name: "Crispy Sweet & Chilly Babycorn", price: 249, category: "starters", desc: "Perfect balance of sweet and spicy in every crispy bite", popular: false, img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop&auto=format" },
        { name: "Dry Chilli Paneer", price: 249, category: "starters", desc: "Wok-tossed paneer cubes with bell peppers in chilli sauce", popular: true, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop&auto=format" },
        { name: "French Fries", price: 179, category: "starters", desc: "Classic golden crispy fries with seasoning salt", popular: false, img: "https://images.unsplash.com/photo-1630384060421-cb20aeb56983?w=400&h=300&fit=crop&auto=format" },
        { name: "Mac and Cheese", price: 380, category: "starters", desc: "Rich and creamy macaroni in a decadent four-cheese sauce", popular: true, img: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&h=300&fit=crop&auto=format" },
        { name: "Paneer in BBQ Sauce", price: 249, category: "starters", desc: "Tender paneer glazed in smoky barbecue sauce with herbs", popular: false, img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&auto=format" },
        { name: "Peri Peri Fries", price: 199, category: "starters", desc: "Golden fries dusted with fiery peri peri spice blend", popular: false, img: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop&auto=format" },
        { name: "Stuff Mushroom", price: 249, category: "starters", desc: "Premium mushroom caps stuffed with a savory cheese filling", popular: false, img: "https://images.unsplash.com/photo-1606923829169-deab38708198?w=400&h=300&fit=crop&auto=format" },
        { name: "Tacos", price: 280, category: "starters", desc: "Crispy taco shells loaded with fresh veggies, cheese & salsa", popular: true, img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop&auto=format" },
        { name: "Thai Chilli Paneer", price: 249, category: "starters", desc: "Paneer cubes in an aromatic Thai chilli basil sauce", popular: false, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Cheese Nachos (JC Special)", price: 259, category: "starters", desc: "Loaded nachos with cheese, jalapenos, salsa & sour cream", popular: true, img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Maggie", price: 129, category: "starters", desc: "Classic comfort maggie with fresh vegetables and herbs", popular: false, img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Mix Nachos", price: 199, category: "starters", desc: "Crispy nachos topped with mixed veggies and tangy salsa", popular: false, img: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=300&fit=crop&auto=format" },

        // Pizza
        { name: "BBQ Mushroom Pizza", price: 399, category: "pizza", desc: "Smoky BBQ sauce with earthy mushrooms and mozzarella", popular: false, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop&auto=format" },
        { name: "BBQ Paneer Pizza", price: 399, category: "pizza", desc: "Grilled paneer with BBQ sauce on a perfectly baked crust", popular: true, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&auto=format" },
        { name: "Cottage Cheese Pizza (Schezwan)", price: 399, category: "pizza", desc: "Spicy schezwan base with paneer and fresh vegetables", popular: false, img: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=400&h=300&fit=crop&auto=format" },
        { name: "Farmers Delight Pizza", price: 399, category: "pizza", desc: "Farm-fresh vegetables on a classic pizza base with herbs", popular: false, img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop&auto=format" },
        { name: "Jackpot Special Pizza", price: 500, category: "pizza", desc: "Our crown jewel — loaded with premium toppings and secret JC sauce", popular: true, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&auto=format" },
        { name: "Kulhad Pizza Large", price: 159, category: "pizza", desc: "Trending kulhad pizza with smoky flavor and melted cheese", popular: true, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop&auto=format" },
        { name: "Margherita Pizza", price: 349, category: "pizza", desc: "Classic margherita with fresh basil, tomatoes, and mozzarella", popular: false, img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop&auto=format" },
        { name: "Mushroom Corn Pizza", price: 399, category: "pizza", desc: "Earthy mushrooms and sweet corn on a cheesy base", popular: false, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop&auto=format" },

        // Open Bread
        { name: "Cheese Garlic Bread", price: 199, category: "bread", desc: "Crispy garlic bread topped with a generous layer of melted cheese", popular: true, img: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400&h=300&fit=crop&auto=format" },
        { name: "Cheese Jalapeno Toast", price: 149, category: "bread", desc: "Toasted bread with cheese and spicy jalapeno peppers", popular: false, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop&auto=format" },
        { name: "Chilli Cheese Toast", price: 149, category: "bread", desc: "Spicy chilli cheese topping on perfectly toasted bread", popular: false, img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=300&fit=crop&auto=format" },
        { name: "Tandoor Cheese Toast", price: 149, category: "bread", desc: "Tandoor-flavored toast with smoky cheese topping", popular: false, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=300&fit=crop&auto=format" },

        // Sandwiches
        { name: "Bombay Style Cheese Sandwich", price: 249, category: "sandwich", desc: "Mumbai's favorite — loaded with veggies, cheese, and chutneys", popular: true, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop&auto=format" },
        { name: "Cheese Corn Sandwich", price: 199, category: "sandwich", desc: "Sweet corn and melted cheese in a toasted sandwich", popular: false, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=300&fit=crop&auto=format" },
        { name: "Cheese Overload Sandwich", price: 249, category: "sandwich", desc: "Triple cheese sandwich for the ultimate cheese lover", popular: true, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Grilled Sandwich", price: 179, category: "sandwich", desc: "Fresh vegetables grilled to perfection between toasted bread", popular: false, img: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&h=300&fit=crop&auto=format" },

        // Rice & Noodles
        { name: "Chilli Garlic Noodles", price: 249, category: "rice", desc: "Wok-tossed noodles with garlic and green chilli", popular: false, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&auto=format" },
        { name: "Chilli Garlic Rice", price: 249, category: "rice", desc: "Fragrant rice stir-fried with garlic and chilli", popular: false, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&auto=format" },
        { name: "Coriander Burnt Garlic Noodles", price: 249, category: "rice", desc: "Aromatic burnt garlic noodles with fresh coriander", popular: true, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&auto=format" },
        { name: "Coriander Burnt Garlic Rice", price: 249, category: "rice", desc: "Smoky burnt garlic rice with herbs and fresh coriander", popular: false, img: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&h=300&fit=crop&auto=format" },
        { name: "Paneer Shanghai Noodles", price: 249, category: "rice", desc: "Shanghai-style noodles with tender paneer pieces", popular: false, img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop&auto=format" },
        { name: "Paneer Shanghai Rice", price: 249, category: "rice", desc: "Fragrant rice with paneer in Shanghai seasoning", popular: false, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&auto=format" },
        { name: "Rice and Chilli Paneer", price: 320, category: "rice", desc: "Premium combo of steamed rice with spicy chilli paneer", popular: true, img: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&h=300&fit=crop&auto=format" },
        { name: "Schezwan Noodles", price: 249, category: "rice", desc: "Fiery schezwan noodles tossed with vegetables", popular: false, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&auto=format" },
        { name: "Schezwan Rice", price: 249, category: "rice", desc: "Spicy schezwan fried rice with a kick of heat", popular: false, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Fried Rice", price: 249, category: "rice", desc: "Classic fried rice with mixed vegetables and soy sauce", popular: false, img: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Hakka Noodles", price: 249, category: "rice", desc: "Indo-Chinese hakka noodles stir-fried with fresh veggies", popular: true, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&auto=format" },

        // Chinese Main Course
        { name: "Chilli Paneer (Gravy)", price: 249, category: "chinese", desc: "Paneer cubes in spicy chilli gravy with bell peppers", popular: true, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop&auto=format" },
        { name: "Paneer in Schezwan Sauce", price: 249, category: "chinese", desc: "Tender paneer cubes swimming in fiery schezwan sauce", popular: false, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&auto=format" },
        { name: "Paneer in Shanghai Sauce", price: 249, category: "chinese", desc: "Paneer in rich Shanghai-style brown sauce", popular: false, img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&auto=format" },
        { name: "Veg Manchurian", price: 199, category: "chinese", desc: "Crispy veggie balls in tangy Manchurian gravy", popular: true, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop&auto=format" },

        // Pasta
        { name: "Makhani Sauce Pasta", price: 340, category: "pasta", desc: "Creamy Indian-fusion pasta in rich makhani butter sauce", popular: true, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop&auto=format" },
        { name: "Mix Sauce Pasta", price: 300, category: "pasta", desc: "Best of both worlds — red and white sauce blend", popular: false, img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop&auto=format" },
        { name: "Red Sauce Pasta", price: 300, category: "pasta", desc: "Classic pasta in tangy tomato red sauce with herbs", popular: false, img: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400&h=300&fit=crop&auto=format" },
        { name: "White Sauce Pasta", price: 300, category: "pasta", desc: "Creamy béchamel sauce pasta with a touch of garlic", popular: true, img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop&auto=format" },

        // Mocktails
        { name: "Mango Virgin Mojito", price: 199, category: "mocktails", desc: "Tropical mango twist on the classic virgin mojito", popular: false, img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop&auto=format" },
        { name: "Red Bull Mojito", price: 220, category: "mocktails", desc: "Energizing Red Bull blended with fresh mojito flavors", popular: true, img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop&auto=format" },
        { name: "Virgin Mojito", price: 199, category: "mocktails", desc: "Classic refreshing mojito with lime, mint, and soda", popular: true, img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop&auto=format" },
        { name: "Watermelon Mojito", price: 199, category: "mocktails", desc: "Fresh watermelon blended with mint and lime soda", popular: false, img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=300&fit=crop&auto=format" },

        // Shakes
        { name: "Oreo Shake", price: 249, category: "shakes", desc: "Rich and creamy Oreo milkshake blended to perfection", popular: true, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop&auto=format" },
        { name: "KitKat Shake", price: 239, category: "shakes", desc: "Indulgent KitKat milkshake with chocolate chunks", popular: true, img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400&h=300&fit=crop&auto=format" },
        { name: "KitKat Cold Coffee", price: 239, category: "shakes", desc: "Cold coffee blended with KitKat pieces and cream", popular: false, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop&auto=format" },
        { name: "Oreo Cold Coffee", price: 199, category: "shakes", desc: "Cold coffee enhanced with Oreo crumble and cream", popular: false, img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop&auto=format" },

        // Beverages
        { name: "Black Coffee", price: 120, category: "beverages", desc: "Strong and aromatic black coffee for the purist", popular: false, img: "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=400&h=300&fit=crop&auto=format" },
        { name: "Coffee", price: 120, category: "beverages", desc: "Classic hot coffee made with premium coffee beans", popular: false, img: "https://images.unsplash.com/photo-1495774856032-8b90bbb32b32?w=400&h=300&fit=crop&auto=format" },
        { name: "Cold Coffee", price: 189, category: "beverages", desc: "Refreshing chilled coffee blended smooth and creamy", popular: true, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop&auto=format" },
        { name: "Cold Coffee with Ice Cream", price: 219, category: "beverages", desc: "Cold coffee topped with a scoop of vanilla ice cream", popular: true, img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop&auto=format" },
        { name: "Masala Thums Up", price: 99, category: "beverages", desc: "Spiced Thums Up with a tangy masala twist", popular: false, img: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=300&fit=crop&auto=format" },
        { name: "Red Bull", price: 199, category: "beverages", desc: "Chilled Red Bull energy drink served premium style", popular: false, img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop&auto=format" },
        { name: "Tea", price: 60, category: "beverages", desc: "Hot masala chai brewed with aromatic spices", popular: false, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&auto=format" },
    ];

    const categoryLabels = {
        starters: 'Starters',
        pizza: 'Pizzario',
        bread: 'Open Bread',
        sandwich: 'Sandwiches',
        rice: 'Rice & Noodles',
        chinese: 'Chinese',
        pasta: 'Pasta',
        mocktails: 'Mocktails',
        shakes: 'Shakes',
        beverages: 'Beverages'
    };

    const menuGrid = document.getElementById('menuGrid');
    const menuSearch = document.getElementById('menuSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let activeFilter = 'all';

    function renderMenu(items) {
        if (!menuGrid) return;
        
        if (items.length === 0) {
            menuGrid.innerHTML = `
                <div class="menu-no-results">
                    <h3>No items found</h3>
                    <p>Try a different search term or category</p>
                </div>
            `;
            return;
        }

        menuGrid.innerHTML = items.map(item => `
            <div class="menu-card" data-category="${item.category}">
                <div class="menu-card-img">
                    <img src="${item.img}" alt="${item.name} - premium dish at Jackpot Cafe" loading="lazy" width="400" height="300">
                    <span class="menu-card-badge">${categoryLabels[item.category]}</span>
                    ${item.popular ? '<span class="menu-card-popular">★ Popular</span>' : ''}
                </div>
                <div class="menu-card-content">
                    <h3 class="menu-card-name">${item.name}</h3>
                    <p class="menu-card-desc">${item.desc}</p>
                    <div class="menu-card-footer">
                        <span class="menu-card-price">₹${item.price}</span>
                        <span class="menu-card-cat">${categoryLabels[item.category]}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function filterMenu() {
        const searchTerm = menuSearch ? menuSearch.value.toLowerCase().trim() : '';
        
        let filtered = menuData.filter(item => {
            const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
            const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                                  item.desc.toLowerCase().includes(searchTerm) ||
                                  categoryLabels[item.category].toLowerCase().includes(searchTerm);
            return matchesFilter && matchesSearch;
        });

        renderMenu(filtered);
    }

    // Initial render
    renderMenu(menuData);

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            activeFilter = btn.getAttribute('data-filter');
            filterMenu();
        });
    });

    // Search
    if (menuSearch) {
        let searchTimeout;
        menuSearch.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(filterMenu, 300);
        });
    }

    // ==================== GALLERY ====================
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    let currentLightboxIndex = 0;
    let visibleGalleryItems = [];

    // Gallery filters
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-gallery-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
            
            updateVisibleGalleryItems();
        });
    });

    function updateVisibleGalleryItems() {
        visibleGalleryItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    }
    updateVisibleGalleryItems();

    // Lightbox
    galleryItems.forEach((item, index) => {
        const openLightbox = () => {
            updateVisibleGalleryItems();
            currentLightboxIndex = visibleGalleryItems.indexOf(item);
            const img = item.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        item.addEventListener('click', openLightbox);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox();
            }
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        currentLightboxIndex += direction;
        if (currentLightboxIndex < 0) currentLightboxIndex = visibleGalleryItems.length - 1;
        if (currentLightboxIndex >= visibleGalleryItems.length) currentLightboxIndex = 0;
        
        const img = visibleGalleryItems[currentLightboxIndex].querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }

    if (lightbox) {
        lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        lightbox.querySelector('.lightbox-prev').addEventListener('click', () => navigateLightbox(-1));
        lightbox.querySelector('.lightbox-next').addEventListener('click', () => navigateLightbox(1));
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    // ==================== REVIEWS SLIDER ====================
    const reviewsTrack = document.getElementById('reviewsTrack');
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewDotsContainer = document.getElementById('reviewDots');
    const prevBtn = document.querySelector('.review-prev');
    const nextBtn = document.querySelector('.review-next');
    let currentSlide = 0;
    let slidesPerView = 3;
    let autoSlideInterval;

    function getReviewSlidesPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function getTotalSlides() {
        return Math.ceil(reviewCards.length / slidesPerView);
    }

    function createDots() {
        if (!reviewDotsContainer) return;
        reviewDotsContainer.innerHTML = '';
        const totalSlides = getTotalSlides();
        
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.className = `review-dot${i === 0 ? ' active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            reviewDotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        if (!reviewsTrack) return;
        
        const cardWidth = reviewCards[0] ? reviewCards[0].offsetWidth + 16 : 0; // 16 = margin
        const offset = currentSlide * slidesPerView * cardWidth;
        reviewsTrack.style.transform = `translateX(-${offset}px)`;
        
        // Update dots
        const dots = reviewDotsContainer ? reviewDotsContainer.querySelectorAll('.review-dot') : [];
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function goToSlide(index) {
        const totalSlides = getTotalSlides();
        currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
        updateSlider();
    }

    function nextSlide() {
        const totalSlides = getTotalSlides();
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }

    function prevSlide() {
        const totalSlides = getTotalSlides();
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Initialize slider
    function initSlider() {
        slidesPerView = getReviewSlidesPerView();
        currentSlide = 0;
        createDots();
        updateSlider();
        startAutoSlide();
    }

    if (reviewsTrack) {
        initSlider();
        
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoSlide(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
        
        window.addEventListener('resize', () => {
            const newSlidesPerView = getReviewSlidesPerView();
            if (newSlidesPerView !== slidesPerView) {
                slidesPerView = newSlidesPerView;
                currentSlide = 0;
                createDots();
                updateSlider();
            }
        });

        // Touch support for reviews slider
        let touchStartX = 0;
        let touchEndX = 0;

        reviewsTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoSlide();
        }, { passive: true });

        reviewsTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
            startAutoSlide();
        }, { passive: true });
    }

    // ==================== BOOKING FORM ====================
    const bookingForm = document.getElementById('bookingForm');
    const bookDate = document.getElementById('bookDate');
    
    // Set min date to today
    if (bookDate) {
        const today = new Date().toISOString().split('T')[0];
        bookDate.setAttribute('min', today);
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('bookName').value.trim();
            const phone = document.getElementById('bookPhone').value.trim();
            const date = document.getElementById('bookDate').value;
            const time = document.getElementById('bookTime').value;
            const guests = document.getElementById('bookGuests').value;
            const type = document.getElementById('bookType').value;
            const message = document.getElementById('bookMessage').value.trim();

            // Basic validation
            if (!name || !phone || !date || !time || !guests || !type) {
                alert('Please fill in all required fields.');
                return;
            }

            // Format booking type
            const typeLabels = {
                dining: 'Regular Dining',
                birthday: 'Birthday Party',
                party: 'Private Party',
                hookah: 'Hookah Lounge',
                sports: 'Match Screening',
                corporate: 'Corporate Event'
            };

            // Build WhatsApp message
            let waMessage = `🎰 *JACKPOT CAFE - TABLE RESERVATION* 🎰\n\n`;
            waMessage += `👤 *Name:* ${name}\n`;
            waMessage += `📞 *Phone:* ${phone}\n`;
            waMessage += `📅 *Date:* ${date}\n`;
            waMessage += `🕐 *Time:* ${time}\n`;
            waMessage += `👥 *Guests:* ${guests}\n`;
            waMessage += `🎯 *Booking Type:* ${typeLabels[type] || type}\n`;
            if (message) {
                waMessage += `💬 *Special Requests:* ${message}\n`;
            }
            waMessage += `\nPlease confirm my reservation. Thank you! 🙏`;

            const encodedMessage = encodeURIComponent(waMessage);
            window.open(`https://wa.me/919876543210?text=${encodedMessage}`, '_blank');
        });
    }

    // ==================== BACK TO TOP & WHATSAPP FLOAT ====================
    const backToTop = document.getElementById('backToTop');
    const whatsappFloat = document.getElementById('whatsappFloat');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        if (scrollY > 500) {
            if (backToTop) backToTop.classList.add('visible');
            if (whatsappFloat) whatsappFloat.classList.add('visible');
        } else {
            if (backToTop) backToTop.classList.remove('visible');
            if (whatsappFloat) whatsappFloat.classList.remove('visible');
        }
    }, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==================== GOLD SHIMMER ON SECTION TITLES ====================
    // Add subtle shimmer to gold text on hover
    const goldElements = document.querySelectorAll('.hero-gold, .section-title .gold');
    goldElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.textShadow = '0 0 20px rgba(212, 175, 55, 0.6), 0 0 40px rgba(212, 175, 55, 0.3)';
        });
        el.addEventListener('mouseleave', () => {
            el.style.textShadow = el.classList.contains('hero-gold') 
                ? '0 0 40px rgba(212, 175, 55, 0.3)' 
                : 'none';
        });
    });

    // ==================== LAZY LOADING SUPPORT ====================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    imageObserver.unobserve(img);
                }
            });
        }, { rootMargin: '100px' });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ==================== CONSOLE BRANDING ====================
    console.log(
        '%c ♠ JACKPOT CAFE ♠ ',
        'background: #111; color: #D4AF37; font-size: 20px; font-weight: bold; padding: 10px 20px; border: 2px solid #D4AF37; border-radius: 8px;'
    );
    console.log(
        '%c Where Every Visit Hits The Jackpot ',
        'color: #AAA; font-style: italic; font-size: 12px;'
    );
});