    // Space Explorer Hub JavaScript
class SpaceExplorerHub {
    constructor() {
        this.data = {
            spaceNews: [
                {
                    id: 1,
                    headline: "NASA Delays Artemis 2 Moon Mission to 2026",
                    summary: "NASA officially delays Artemis 2 crewed moon mission to April 2026 and Artemis 3 lunar landing to mid-2027 due to heat shield issues and life support system problems.",
                    date: "2024-12-05",
                    source: "NASA",
                    category: "NASA",
                    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400"
                },
                {
                    id: 2,
                    headline: "SpaceX Achieves Record 134 Launches in 2024",
                    summary: "SpaceX breaks its own record with 134 Falcon family launches in 2024, including 132 Falcon 9 missions and 2 Falcon Heavy flights, accounting for over half of global launches.",
                    date: "2025-01-04",
                    source: "SpaceX",
                    category: "SpaceX",
                    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=400"
                },
                {
                    id: 3,
                    headline: "ISRO Prepares Gaganyaan Uncrewed Mission for 2025",
                    summary: "India's first human spaceflight program reaches critical milestone with uncrewed orbital test mission planned for late 2025, paving the way for crewed flights in 2026.",
                    date: "2025-01-09",
                    source: "ISRO",
                    category: "ISRO",
                    image: "https://images.unsplash.com/photo-1457364887197-9150188c107b?w=400"
                },
                {
                    id: 4,
                    headline: "Starship Makes Progress with Successful Fourth Test Flight",
                    summary: "SpaceX's Starship rocket completes fourth test flight with successful reentry demonstration, bringing the next-generation rocket closer to operational status.",
                    date: "2024-11-15",
                    source: "SpaceX",
                    category: "SpaceX",
                    image: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400"
                },
                {
                    id: 5,
                    headline: "NASA-ISRO NISAR Satellite Launch Scheduled for 2025",
                    summary: "Joint NASA-ISRO mission to launch NISAR Earth observation satellite in 2025, featuring advanced synthetic aperture radar technology for climate monitoring.",
                    date: "2025-01-08",
                    source: "NASA",
                    category: "NASA",
                    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400"
                },
                {
                    id: 6,
                    headline: "James Webb Telescope Discovers Oldest Galaxies",
                    summary: "NASA's James Webb Space Telescope identifies some of the oldest and most distant galaxies ever observed, providing insights into early universe formation.",
                    date: "2024-12-20",
                    source: "NASA",
                    category: "NASA",
                    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400"
                },
                {
                    id: 7,
                    headline: "ESA Prepares ESCAPADE Mars Mission for December Launch",
                    summary: "European Space Agency finalizes preparations for ESCAPADE mission to study Mars' plasma and magnetic fields, aiming to understand atmospheric loss.",
                    date: "2024-11-30",
                    source: "ESA",
                    category: "ESA",
                    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400"
                },
                {
                    id: 8,
                    headline: "International Space Station Celebrates 25 Years",
                    summary: "The International Space Station marks 25 years of continuous human presence in space, representing unprecedented international cooperation in space exploration.",
                    date: "2024-11-20",
                    source: "NASA",
                    category: "NASA",
                    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=400"
                }
            ],
            missions: [
                {
                    id: 1,
                    name: "Artemis II",
                    agency: "NASA",
                    status: "Planned",
                    launchDate: "April 2026",
                    destination: "Moon",
                    description: "First crewed mission to fly around the Moon since Apollo 17, carrying four astronauts on a 10-day journey.",
                    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300",
                    crew: 4,
                    duration: "10 days"
                },
                {
                    id: 2,
                    name: "Artemis III",
                    agency: "NASA",
                    status: "Planned",
                    launchDate: "Mid-2027",
                    destination: "Moon Surface",
                    description: "First crewed Moon landing since 1972, targeting the lunar south pole with the first woman and person of color.",
                    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300",
                    crew: 4,
                    duration: "7 days on surface"
                },
                {
                    id: 3,
                    name: "Gaganyaan",
                    agency: "ISRO",
                    status: "Testing",
                    launchDate: "Q4 2025",
                    destination: "Earth Orbit",
                    description: "India's first human spaceflight program, starting with uncrewed test flights before carrying astronauts.",
                    image: "https://images.unsplash.com/photo-1457364887197-9150188c107b?w=300",
                    crew: 0,
                    duration: "Uncrewed test"
                },
                {
                    id: 4,
                    name: "Starship IFT-5",
                    agency: "SpaceX",
                    status: "Active",
                    launchDate: "2024",
                    destination: "Orbital Test",
                    description: "Fifth integrated flight test of Starship, the world's most powerful rocket system designed for Mars missions.",
                    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=300",
                    crew: 0,
                    duration: "Test flight"
                },
                {
                    id: 5,
                    name: "ESCAPADE",
                    agency: "NASA",
                    status: "Planned",
                    launchDate: "December 2025",
                    destination: "Mars",
                    description: "Twin spacecraft to study Mars' plasma and magnetic fields, investigating how the planet lost its atmosphere.",
                    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=300",
                    crew: 0,
                    duration: "2 years"
                },
                {
                    id: 6,
                    name: "Europa Clipper",
                    agency: "NASA",
                    status: "Active",
                    launchDate: "October 2024",
                    destination: "Europa (Jupiter's Moon)",
                    description: "Mission to study Jupiter's moon Europa and its subsurface ocean for potential signs of life.",
                    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300",
                    crew: 0,
                    duration: "6 years"
                }
            ],
            images: [
                {
                    id: 1,
                    title: "Crab Nebula by Hubble",
                    category: "Deep Space",
                    date: "2024-01-15",
                    source: "NASA/ESA Hubble",
                    description: "The intricate structure of the Crab Nebula captured in stunning detail by the Hubble Space Telescope.",
                    url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600"
                },
                {
                    id: 2,
                    title: "Mars Perseverance Rover",
                    category: "Mars",
                    date: "2024-02-10",
                    source: "NASA JPL",
                    description: "NASA's Perseverance rover exploring the Martian surface and searching for signs of ancient life.",
                    url: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=600"
                },
                {
                    id: 3,
                    title: "Earth from ISS",
                    category: "Earth from Space",
                    date: "2024-03-05",
                    source: "NASA ISS",
                    description: "Breathtaking view of Earth taken from the International Space Station showing our planet's beauty.",
                    url: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600"
                },
                {
                    id: 4,
                    title: "SpaceX Falcon 9 Launch",
                    category: "Rockets",
                    date: "2024-01-20",
                    source: "SpaceX",
                    description: "SpaceX Falcon 9 rocket launching with Starlink satellites, demonstrating reusable rocket technology.",
                    url: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=600"
                },
                {
                    id: 5,
                    title: "Orion Nebula",
                    category: "Deep Space",
                    date: "2024-02-28",
                    source: "NASA/ESA Hubble",
                    description: "The colorful Orion Nebula showcasing star formation regions in our galaxy.",
                    url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600"
                },
                {
                    id: 6,
                    title: "International Space Station",
                    category: "ISS",
                    date: "2024-03-15",
                    source: "NASA",
                    description: "The International Space Station orbiting Earth, representing 25 years of international cooperation.",
                    url: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=600"
                }
            ],
            spaceFacts: [
                "A day on Venus is longer than its year - it takes 243 Earth days to rotate once but only 225 Earth days to orbit the Sun.",
                "There are more possible games of chess than atoms in the observable universe.",
                "One teaspoon of neutron star material would weigh about 6 billion tons.",
                "The International Space Station travels at 17,500 mph and orbits Earth every 90 minutes.",
                "Jupiter has 95 known moons, with the four largest discovered by Galileo in 1610.",
                "Light from the Sun takes 8 minutes and 20 seconds to reach Earth.",
                "A year on Mars is almost twice as long as a year on Earth - 687 Earth days.",
                "The Milky Way galaxy contains an estimated 100-400 billion stars.",
                "Footprints on the Moon will last millions of years due to lack of atmosphere.",
                "Saturn's moon Titan has lakes and rivers of liquid methane and ethane."
            ],
            quizQuestions: [
                {
                    question: "How long does light from the Sun take to reach Earth?",
                    options: ["8 minutes 20 seconds", "4 minutes 30 seconds", "12 minutes 15 seconds", "6 minutes 45 seconds"],
                    correct: 0
                },
                {
                    question: "Which planet has the most known moons?",
                    options: ["Jupiter", "Saturn", "Neptune", "Uranus"],
                    correct: 1
                },
                {
                    question: "What is the speed of the International Space Station?",
                    options: ["12,000 mph", "17,500 mph", "22,000 mph", "15,000 mph"],
                    correct: 1
                },
                {
                    question: "How many Earth days is a year on Mars?",
                    options: ["365 days", "500 days", "687 days", "750 days"],
                    correct: 2
                },
                {
                    question: "Which space agency is conducting the Artemis program?",
                    options: ["ESA", "SpaceX", "NASA", "ISRO"],
                    correct: 2
                }
            ]
        };

        this.currentUser = null;
        this.favorites = new Set();
        this.currentMissionIndex = 0;
        this.currentQuizQuestion = 0;
        this.quizScore = 0;
        this.newsDisplayCount = 6;

        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupHeroButtons();
        this.loadNews();
        this.loadMissions();
        this.loadGallery();
        this.setupInteractiveTools();
        this.setupAuth();
        this.setupSearch();
        this.setupModals();
    }

    // Navigation
    setupNavigation() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Close menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navMenu.classList.remove('active');
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Smooth scrolling for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    // Hero Section Buttons
    setupHeroButtons() {
        const heroButtons = document.querySelectorAll('.hero-buttons .btn');
        
        heroButtons.forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                if (index === 0) {
                    // Explore Missions button
                    document.getElementById('missions').scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    // View Gallery button
                    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    // News Section
    loadNews() {
        this.renderNews();
        this.setupNewsFilters();
        this.setupLoadMore();
    }

    renderNews(filter = 'all') {
        const newsGrid = document.getElementById('news-grid');
        const filteredNews = filter === 'all' 
            ? this.data.spaceNews.slice(0, this.newsDisplayCount)
            : this.data.spaceNews.filter(news => news.category === filter).slice(0, this.newsDisplayCount);

        newsGrid.innerHTML = filteredNews.map(news => this.createNewsCard(news)).join('');
        
        // Re-attach favorite button listeners
        this.attachFavoriteListeners();
    }

    createNewsCard(news) {
        const isFavorite = this.favorites.has(`news-${news.id}`);
        return `
            <article class="news-card">
                <img src="${news.image}" alt="${news.headline}" class="news-card-image">
                <div class="news-card-content">
                    <h3 class="news-card-headline">${news.headline}</h3>
                    <p class="news-card-summary">${news.summary}</p>
                    <div class="news-card-meta">
                        <span class="news-card-date">${this.formatDate(news.date)}</span>
                        <span class="news-card-source">${news.source}</span>
                        <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
                                data-type="news" data-id="${news.id}"
                                title="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
                            ${isFavorite ? '★' : '☆'}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    setupNewsFilters() {
        document.querySelectorAll('.news-filters .filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.news-filters .filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.newsDisplayCount = 6;
                this.renderNews(btn.dataset.filter);
            });
        });
    }

    setupLoadMore() {
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                this.newsDisplayCount += 4;
                const activeFilter = document.querySelector('.news-filters .filter-btn.active').dataset.filter;
                this.renderNews(activeFilter);
            });
        }
    }

    // Missions Section
    loadMissions() {
        this.renderMissions();
        this.setupMissionCarousel();
    }

    renderMissions() {
        const container = document.getElementById('missions-container');
        if (container) {
            container.innerHTML = this.data.missions.map(mission => this.createMissionCard(mission)).join('');
            this.attachFavoriteListeners();
        }
    }

    createMissionCard(mission) {
        const isFavorite = this.favorites.has(`mission-${mission.id}`);
        return `
            <article class="mission-card">
                <img src="${mission.image}" alt="${mission.name}" class="mission-card-image">
                <div class="mission-card-content">
                    <div class="mission-card-header">
                        <h3 class="mission-name">${mission.name}</h3>
                        <span class="mission-status ${mission.status.toLowerCase()}">${mission.status}</span>
                    </div>
                    <p class="mission-agency">${mission.agency} • ${mission.destination}</p>
                    <p class="mission-description">${mission.description}</p>
                    <div class="mission-meta">
                        <span>Launch: ${mission.launchDate}</span>
                        <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
                                data-type="mission" data-id="${mission.id}"
                                title="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
                            ${isFavorite ? '★' : '☆'}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    setupMissionCarousel() {
        const prevBtn = document.getElementById('missions-prev');
        const nextBtn = document.getElementById('missions-next');
        
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => this.scrollMissions(-1));
            nextBtn.addEventListener('click', () => this.scrollMissions(1));
        }
    }

    scrollMissions(direction) {
        const container = document.getElementById('missions-container');
        if (container) {
            const cardWidth = 350 + 24; // card width + gap
            const scrollAmount = cardWidth * direction;
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    }

    // Gallery Section
    loadGallery() {
        this.renderGallery();
        this.setupGalleryFilters();
        this.setupLightbox();
    }

    renderGallery(filter = 'all') {
        const galleryGrid = document.getElementById('gallery-grid');
        const filteredImages = filter === 'all' 
            ? this.data.images
            : this.data.images.filter(img => img.category === filter);

        if (galleryGrid) {
            galleryGrid.innerHTML = filteredImages.map(image => this.createGalleryItem(image)).join('');
        }
    }

    createGalleryItem(image) {
        return `
            <div class="gallery-item" data-image-id="${image.id}">
                <img src="${image.url}" alt="${image.title}" class="gallery-image">
                <div class="gallery-overlay">
                    <h4 class="gallery-title">${image.title}</h4>
                    <span class="gallery-category">${image.category}</span>
                </div>
            </div>
        `;
    }

    setupGalleryFilters() {
        document.querySelectorAll('.gallery-filters .filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.gallery-filters .filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderGallery(btn.dataset.filter);
            });
        });
    }

    setupLightbox() {
        // Gallery item click handler
        document.addEventListener('click', (e) => {
            if (e.target.closest('.gallery-item')) {
                const item = e.target.closest('.gallery-item');
                const imageId = parseInt(item.dataset.imageId);
                const image = this.data.images.find(img => img.id === imageId);
                if (image) {
                    this.openLightbox(image);
                }
            }
        });

        // Lightbox close handlers
        const lightboxClose = document.getElementById('lightbox-close');
        const lightbox = document.getElementById('lightbox');
        
        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => this.closeLightbox());
        }
        
        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target.id === 'lightbox') {
                    this.closeLightbox();
                }
            });
        }
    }

    openLightbox(image) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');
        const lightboxDate = document.getElementById('lightbox-date');
        const lightboxSource = document.getElementById('lightbox-source');
        
        if (lightbox && lightboxImage && lightboxTitle && lightboxDescription && lightboxDate && lightboxSource) {
            lightboxImage.src = image.url;
            lightboxTitle.textContent = image.title;
            lightboxDescription.textContent = image.description;
            lightboxDate.textContent = this.formatDate(image.date);
            lightboxSource.textContent = image.source;
            lightbox.classList.remove('hidden');
        }
    }

    closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.classList.add('hidden');
        }
    }

    // Interactive Tools
    setupInteractiveTools() {
        this.setupCountdown();
        this.setupSpaceFacts();
        this.setupQuiz();
    }

    setupCountdown() {
        // Set target date to a future SpaceX launch (example: 30 days from now)
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 30);
        
        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');

            if (daysEl && hoursEl && minutesEl && secondsEl) {
                daysEl.textContent = days.toString().padStart(2, '0');
                hoursEl.textContent = hours.toString().padStart(2, '0');
                minutesEl.textContent = minutes.toString().padStart(2, '0');
                secondsEl.textContent = seconds.toString().padStart(2, '0');
            }
        };

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    setupSpaceFacts() {
        const displayRandomFact = () => {
            const randomIndex = Math.floor(Math.random() * this.data.spaceFacts.length);
            const spaceFactEl = document.getElementById('space-fact');
            if (spaceFactEl) {
                spaceFactEl.textContent = this.data.spaceFacts[randomIndex];
            }
        };

        displayRandomFact();
        
        const newFactBtn = document.getElementById('new-fact-btn');
        if (newFactBtn) {
            newFactBtn.addEventListener('click', displayRandomFact);
        }
    }

    setupQuiz() {
        const startQuizBtn = document.getElementById('start-quiz-btn');
        if (startQuizBtn) {
            startQuizBtn.addEventListener('click', () => {
                this.currentQuizQuestion = 0;
                this.quizScore = 0;
                this.showQuizQuestion();
            });
        }
    }

    showQuizQuestion() {
        if (this.currentQuizQuestion >= this.data.quizQuestions.length) {
            this.showQuizResults();
            return;
        }

        const question = this.data.quizQuestions[this.currentQuizQuestion];
        const quizQuestionEl = document.getElementById('quiz-question');
        const quizOptionsEl = document.getElementById('quiz-options');
        
        if (quizQuestionEl && quizOptionsEl) {
            quizQuestionEl.textContent = question.question;
            
            const optionsHtml = question.options.map((option, index) => 
                `<button class="btn btn--outline quiz-option" data-answer="${index}">${option}</button>`
            ).join('');
            
            quizOptionsEl.innerHTML = optionsHtml;

            // Add event listeners to new option buttons
            document.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.handleQuizAnswer(parseInt(e.target.dataset.answer));
                });
            });
        }
    }

    handleQuizAnswer(selectedAnswer) {
        const question = this.data.quizQuestions[this.currentQuizQuestion];
        if (selectedAnswer === question.correct) {
            this.quizScore++;
        }
        
        this.currentQuizQuestion++;
        setTimeout(() => this.showQuizQuestion(), 500);
    }

    showQuizResults() {
        const percentage = Math.round((this.quizScore / this.data.quizQuestions.length) * 100);
        const quizQuestionEl = document.getElementById('quiz-question');
        const quizOptionsEl = document.getElementById('quiz-options');
        const quizScoreEl = document.getElementById('quiz-score');
        
        if (quizQuestionEl && quizOptionsEl && quizScoreEl) {
            quizQuestionEl.textContent = `Quiz Complete! You scored ${this.quizScore}/${this.data.quizQuestions.length}`;
            quizOptionsEl.innerHTML = `<button class="btn btn--primary" id="retake-quiz">Retake Quiz</button>`;
            quizScoreEl.textContent = `${percentage}% correct`;
            
            const retakeBtn = document.getElementById('retake-quiz');
            if (retakeBtn) {
                retakeBtn.addEventListener('click', () => {
                    quizQuestionEl.textContent = 'Ready to test your space knowledge?';
                    quizOptionsEl.innerHTML = '<button class="btn btn--outline btn--full-width" id="start-quiz-btn">Start Quiz</button>';
                    quizScoreEl.textContent = '';
                    
                    const newStartBtn = document.getElementById('start-quiz-btn');
                    if (newStartBtn) {
                        newStartBtn.addEventListener('click', () => {
                            this.currentQuizQuestion = 0;
                            this.quizScore = 0;
                            this.showQuizQuestion();
                        });
                    }
                });
            }
        }
    }

    // Authentication
    setupAuth() {
        const loginBtn = document.getElementById('login-btn');
        const authModalClose = document.getElementById('auth-modal-close');
        const logoutBtn = document.getElementById('logout-btn');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.openAuthModal('login'));
        }
        
        if (authModalClose) {
            authModalClose.addEventListener('click', () => this.closeAuthModal());
        }
        
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchAuthTab(e.target.dataset.tab));
        });

        const loginForm = document.getElementById('login-form-element');
        const registerForm = document.getElementById('register-form-element');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
        
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Attach initial favorite listeners
        this.attachFavoriteListeners();
    }

    attachFavoriteListeners() {
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleFavorite(e.target);
            });
        });
    }

    openAuthModal(tab = 'login') {
        const authModal = document.getElementById('auth-modal');
        if (authModal) {
            authModal.classList.remove('hidden');
            this.switchAuthTab(tab);
        }
    }

    closeAuthModal() {
        const authModal = document.getElementById('auth-modal');
        if (authModal) {
            authModal.classList.add('hidden');
        }
    }

    switchAuthTab(tab) {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.auth-form').forEach(f => f.classList.add('hidden'));
        
        const activeTab = document.querySelector(`[data-tab="${tab}"]`);
        const activeForm = document.getElementById(`${tab}-form`);
        
        if (activeTab) activeTab.classList.add('active');
        if (activeForm) activeForm.classList.remove('hidden');
    }

    handleLogin(e) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Simulate login
        this.currentUser = { email, name: email.split('@')[0] };
        this.closeAuthModal();
        this.updateAuthUI();
    }

    handleRegister(e) {
        e.preventDefault();
        const name = e.target.querySelector('input[type="text"]').value;
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Simulate registration
        this.currentUser = { email, name };
        this.closeAuthModal();
        this.updateAuthUI();
    }

    handleLogout() {
        this.currentUser = null;
        this.favorites.clear();
        this.updateAuthUI();
        this.renderNews();
        this.renderMissions();
    }

    updateAuthUI() {
        const loginBtn = document.getElementById('login-btn');
        const dashboard = document.getElementById('dashboard');
        
        if (this.currentUser && loginBtn && dashboard) {
            loginBtn.textContent = `Hi, ${this.currentUser.name}`;
            loginBtn.onclick = (e) => {
                e.preventDefault();
                dashboard.scrollIntoView({ behavior: 'smooth' });
            };
            dashboard.classList.remove('hidden');
            this.updateFavoritesList();
        } else if (loginBtn && dashboard) {
            loginBtn.textContent = 'Login';
            loginBtn.onclick = (e) => {
                e.preventDefault();
                this.openAuthModal('login');
            };
            dashboard.classList.add('hidden');
        }
    }

    toggleFavorite(btn) {
        if (!this.currentUser) {
            this.openAuthModal('login');
            return;
        }

        const type = btn.dataset.type;
        const id = btn.dataset.id;
        const favoriteKey = `${type}-${id}`;

        if (this.favorites.has(favoriteKey)) {
            this.favorites.delete(favoriteKey);
            btn.classList.remove('active');
            btn.textContent = '☆';
        } else {
            this.favorites.add(favoriteKey);
            btn.classList.add('active');
            btn.textContent = '★';
        }

        this.updateFavoritesList();
    }

    updateFavoritesList() {
        const favoritesList = document.getElementById('favorites-list');
        
        if (!favoritesList) return;
        
        if (this.favorites.size === 0) {
            favoritesList.innerHTML = '<p>No favorites saved yet. Start exploring!</p>';
            return;
        }

        const favoritesHtml = Array.from(this.favorites).map(favorite => {
            const [type, id] = favorite.split('-');
            const item = type === 'news' 
                ? this.data.spaceNews.find(n => n.id == id)
                : this.data.missions.find(m => m.id == id);
            
            return `
                <div class="favorite-item">
                    <strong>${item.headline || item.name}</strong>
                    <span class="favorite-type">${type}</span>
                </div>
            `;
        }).join('');

        favoritesList.innerHTML = favoritesHtml;
    }

    // Search
    setupSearch() {
        const searchBtn = document.getElementById('search-btn');
        const searchInput = document.getElementById('search-input');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }
    }

    performSearch() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;
        
        const query = searchInput.value.toLowerCase().trim();
        if (!query) return;

        // Search through news
        const newsResults = this.data.spaceNews.filter(news => 
            news.headline.toLowerCase().includes(query) || 
            news.summary.toLowerCase().includes(query)
        );

        // Search through missions
        const missionResults = this.data.missions.filter(mission => 
            mission.name.toLowerCase().includes(query) || 
            mission.description.toLowerCase().includes(query)
        );

        this.displaySearchResults(query, newsResults, missionResults);
    }

    displaySearchResults(query, newsResults, missionResults) {
        const newsGrid = document.getElementById('news-grid');
        if (!newsGrid) return;
        
        const resultsHtml = `
            <div class="search-results">
                <h3>Search Results for "${query}"</h3>
                <p>Found ${newsResults.length} news articles and ${missionResults.length} missions</p>
            </div>
        `;

        const newsHtml = newsResults.map(news => this.createNewsCard(news)).join('');
        newsGrid.innerHTML = resultsHtml + newsHtml;

        // Re-attach favorite listeners for search results
        this.attachFavoriteListeners();

        // Scroll to results
        const newsSection = document.getElementById('news');
        if (newsSection) {
            newsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Modals
    setupModals() {
        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('auth-modal')) {
                this.closeAuthModal();
            }
            if (e.target.classList.contains('lightbox')) {
                this.closeLightbox();
            }
        });

        // ESC key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAuthModal();
                this.closeLightbox();
            }
        });
    }

    // Utility functions
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new SpaceExplorerHub();
});