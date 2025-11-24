let dados = [];
let slideIndexes = {};

const cardsContainer = document.getElementById('cards-container');
const searchInput = document.querySelector('input[type="text"]');
const searchButton = document.getElementById('botao-busca');
const heroContainer = document.getElementById('hero-container');

async function fetchData() {
    try {
        const response = await fetch('data.json');
        dados = await response.json();
    } catch (error) {
        console.error('Erro ao buscar os dados:', error);
    }
}

function renderCards(languages) {
    cardsContainer.innerHTML = '';
    languages.forEach((lang, index) => {
        const card = document.createElement('article');
        card.classList.add('card-enter');
        card.style.animationDelay = `${index * 0.1}s`;

        let carouselHtml = '';
        if (lang.imagens && lang.imagens.length > 0) {
            const carouselId = `carousel-${index}`;
            slideIndexes[carouselId] = 0; // Initialize slide index for this carousel
            carouselHtml = `
                <div id="${carouselId}" class="carousel-container">
                    ${lang.imagens.map((imgSrc, i) => `
                        <div class="carousel-slide ${i === 0 ? 'active' : ''}" style="background-image: url('${imgSrc}')"></div>
                    `).join('')}
                    <button class="carousel-btn prev" onclick="changeSlide('${carouselId}', -1)">&#10094;</button>
                    <button class="carousel-btn next" onclick="changeSlide('${carouselId}', 1)">&#10095;</button>
                </div>
            `;
        }

        card.innerHTML = `
            ${carouselHtml}
            <h2>${lang.nome}</h2>
            <p>${lang.descricao}</p>
            <p><strong>Ano de criação:</strong> ${lang.data_criacao}</p>
            <a href="${lang.link}" target="_blank">Leia mais</a>
        `;
        cardsContainer.appendChild(card);
    });
}

function changeSlide(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slide');
    if (slides.length === 0) return;

    // Remove active class from current slide
    slides[slideIndexes[carouselId]].classList.remove('active');

    // Update index
    slideIndexes[carouselId] += direction;

    // Handle loop
    if (slideIndexes[carouselId] >= slides.length) {
        slideIndexes[carouselId] = 0;
    } else if (slideIndexes[carouselId] < 0) {
        slideIndexes[carouselId] = slides.length - 1;
    }

    // Add active class to new slide
    slides[slideIndexes[carouselId]].classList.add('active');
}


function search() {
    heroContainer.classList.add('hidden');
    cardsContainer.classList.remove('hidden');
    const searchTerm = searchInput.value.toLowerCase();
    const filteredLanguages = dados.filter(lang => 
        lang.nome.toLowerCase().includes(searchTerm) || 
        (lang.descricao && lang.descricao.toLowerCase().includes(searchTerm))
    );
    renderCards(filteredLanguages);
}

searchButton.addEventListener('click', search);
searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        search();
    }
});

// Carrega todos os dados inicialmente
fetchData();
