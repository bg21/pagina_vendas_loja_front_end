// Dados dos produtos (simulando um banco de dados)
const products = [
    {
        id: 1,
        name: "Elementor Pro",
        categories: ["Addons para Elementor", "Crocoblock", "Elementor Pro", "Page Builder", "Plugins"],
        rating: 4.97,
        sales: 15141,
        currentPrice: 79.80,
        originalPrice: 133.00,
        description: "Recursos Personalizados para Mais Engajamento e Conversão",
        image: "elementor",
        detailedDescription: "O Elementor Pro é o plugin de criação de páginas mais avançado e intuitivo do WordPress. Com ele, você pode criar sites profissionais sem conhecimento de código, usando apenas o mouse. Inclui mais de 100 widgets profissionais, temas completos, formulários avançados, popups, animações e muito mais. Ideal para desenvolvedores, designers e empreendedores que querem criar sites de alta qualidade rapidamente.",
        features: [
            "100+ Widgets Profissionais",
            "Temas Completos",
            "Formulários Avançados",
            "Sistema de Popups",
            "Animações CSS3",
            "Responsivo Total",
            "Suporte Premium 24/7",
            "Atualizações Vitalícias"
        ],
        relatedProducts: [2, 5, 11]
    },
    {
        id: 2,
        name: "Pacote Yoast",
        categories: ["Performance", "Plugins", "SEO", "Todos os itens", "WP Rocket", "Yoast SEO"],
        rating: 4.85,
        sales: 5038,
        currentPrice: 75.99,
        originalPrice: null,
        description: "Yoast Premium 25.8 + Pacote WP Rocket Pro v3.19.4",
        image: "yoast",
        detailedDescription: "O Pacote Yoast é a combinação perfeita de SEO e Performance para seu WordPress. Inclui o Yoast SEO Premium para otimização completa de mecanismos de busca e o WP Rocket Pro para máxima velocidade. Com análises em tempo real, sugestões inteligentes, cache avançado e otimização automática, seu site ficará otimizado para Google e super rápido para os usuários.",
        features: [
            "Yoast SEO Premium Completo",
            "WP Rocket Pro Performance",
            "Análise de Palavras-chave",
            "Otimização de Conteúdo",
            "Cache Avançado",
            "Lazy Loading",
            "Minificação CSS/JS",
            "Suporte Premium 24/7"
        ],
        relatedProducts: [1, 7, 12]
    },
    {
        id: 3,
        name: "Super Pack Woocommerce Plugins Premium",
        categories: ["Checkout", "CodeCanyon", "Dropshipping", "Plugins", "Plugins Wocoomerce", "Todos os itens", "Woocommerce"],
        rating: 4.83,
        sales: 2550,
        currentPrice: 49.99,
        originalPrice: 80.00,
        description: "Pack completo de plugins para WooCommerce",
        image: "woocommerce",
        detailedDescription: "O Super Pack WooCommerce é a solução completa para transformar seu WordPress em uma loja online profissional. Inclui todos os plugins essenciais para e-commerce: checkout avançado, dropshipping, gestão de estoque, relatórios de vendas, cupons inteligentes, frete calculado e muito mais. Ideal para empreendedores que querem uma loja completa e funcional.",
        features: [
            "Checkout Avançado",
            "Sistema de Dropshipping",
            "Gestão de Estoque",
            "Relatórios de Vendas",
            "Cupons Inteligentes",
            "Frete Calculado",
            "Múltiplas Moedas",
            "Integração com Marketplaces"
        ],
        relatedProducts: [1, 5, 9]
    },
    {
        id: 4,
        name: "All in One WP Migration",
        categories: ["Migração e Backup", "Plugins", "Todos os itens"],
        rating: 5.00,
        sales: 2249,
        currentPrice: 44.99,
        originalPrice: 65.00,
        description: "v2.75 Unlimited Extension + todos os addons",
        image: "migration",
        detailedDescription: "O All in One WP Migration é a ferramenta mais simples e eficiente para migrar, fazer backup e restaurar sites WordPress. Com ele, você pode mover seu site entre servidores, fazer backups completos e restaurar em minutos. Inclui migração ilimitada, backup automático, restauração seletiva e suporte para todos os tipos de hospedagem.",
        features: [
            "Migração Ilimitada",
            "Backup Automático",
            "Restauração Seletiva",
            "Suporte Multi-hospedagem",
            "Migração de Arquivos",
            "Migração de Banco",
            "Interface Simples",
            "Suporte Premium"
        ],
        relatedProducts: [7, 10, 11]
    },
    {
        id: 5,
        name: "Astra Pro",
        categories: ["Criativo", "Elementor", "Multiuso", "Temas", "Todos os itens", "Todos os temas"],
        rating: 5.00,
        sales: 1395,
        currentPrice: 49.99,
        originalPrice: 70.00,
        description: "BrainStorm WordPress Theme – (Pack Completo)",
        image: "astra",
        detailedDescription: "O Astra Pro é um dos temas mais rápidos e flexíveis do WordPress, perfeito para qualquer tipo de site. Com ele, você pode criar sites profissionais, blogs, portfólios e lojas online com facilidade. Inclui mais de 100 templates prontos, customização avançada, integração com Elementor, WooCommerce e outros plugins populares.",
        features: [
            "100+ Templates Prontos",
            "Customização Avançada",
            "Integração Elementor",
            "Integração WooCommerce",
            "Performance Otimizada",
            "Responsivo Total",
            "Suporte Premium",
            "Atualizações Vitalícias"
        ],
        relatedProducts: [1, 3, 9]
    },
    {
        id: 6,
        name: "Super Pack - Education",
        categories: ["Educação / E-learning", "LearnDash", "Plugins", "Temas", "Todos os itens"],
        rating: 4.83,
        sales: 1356,
        currentPrice: 54.99,
        originalPrice: 80.00,
        description: "Tudo para curso online",
        image: "education",
        detailedDescription: "O Super Pack Education é a solução completa para criar e gerenciar cursos online profissionais. Inclui o LearnDash LMS, temas educacionais, plugins de gamificação, sistema de certificados e muito mais. Com ele, você pode criar uma plataforma de ensino completa com aulas, testes, certificados e sistema de pagamentos integrado.",
        features: [
            "LearnDash LMS Completo",
            "Temas Educacionais",
            "Sistema de Gamificação",
            "Certificados Automáticos",
            "Sistema de Pagamentos",
            "Relatórios de Progresso",
            "Integração com Elementor",
            "Suporte Premium"
        ],
        relatedProducts: [1, 5, 9]
    },
    {
        id: 7,
        name: "WP Rocket Pro",
        categories: ["Performance", "Plugins", "Todos os itens", "WP Rocket"],
        rating: 5.00,
        sales: 1130,
        currentPrice: 44.99,
        originalPrice: 60.00,
        description: "Amplia a Performance e as Conversões em Seu Site - v3.19.4",
        image: "wp-rocket",
        detailedDescription: "O WP Rocket Pro é o plugin de cache mais eficiente e fácil de usar do WordPress. Com ele, você pode aumentar significativamente a velocidade do seu site com apenas alguns cliques. Inclui cache de páginas, minificação de CSS/JS, lazy loading de imagens, CDN, otimização de banco de dados e muito mais. Resultados visíveis em minutos.",
        features: [
            "Cache de Páginas",
            "Minificação CSS/JS",
            "Lazy Loading de Imagens",
            "CDN Integration",
            "Otimização de Banco",
            "Cache de Objetos",
            "Preload de Links",
            "Suporte Técnico 24/7"
        ],
        relatedProducts: [2, 8, 10]
    },
    {
        id: 8,
        name: "WP Smush",
        categories: ["Performance", "Plugins", "Smush pro", "Todos os itens", "WPMUDEV"],
        rating: 4.95,
        sales: 1039,
        currentPrice: 44.99,
        originalPrice: 62.00,
        description: "Otimização de Imagens Ilimitadas. Otimizador Premiado - v3.21.0",
        image: "smush",
        detailedDescription: "O WP Smush é a solução mais eficiente para otimização de imagens no WordPress. Com ele, você pode reduzir o tamanho das suas imagens sem perder qualidade, melhorando significativamente a velocidade do seu site. Inclui compressão inteligente, lazy loading, WebP conversion, backup automático e otimização em lote.",
        features: [
            "Compressão Inteligente",
            "Lazy Loading",
            "WebP Conversion",
            "Backup Automático",
            "Otimização em Lote",
            "CDN Integration",
            "Relatórios de Economia",
            "Suporte Premium"
        ],
        relatedProducts: [4, 7, 10]
    },
    {
        id: 9,
        name: "Envato Elements",
        categories: ["Tecnologia", "Templates", "Todos os itens"],
        rating: 4.67,
        sales: 1021,
        currentPrice: 44.99,
        originalPrice: 70.00,
        description: "Mais de 5.000 Modelos de Sites Prontos | Qualidade e Praticidade",
        image: "envato",
        detailedDescription: "O Envato Elements é a maior biblioteca de recursos digitais para criadores. Com mais de 5.000 templates de sites, milhares de imagens, vídeos, fontes e gráficos, você tem tudo que precisa para criar projetos profissionais. Inclui acesso ilimitado a todos os recursos, downloads ilimitados e atualizações constantes.",
        features: [
            "5.000+ Templates de Sites",
            "Milhares de Imagens",
            "Biblioteca de Vídeos",
            "Fontes e Gráficos",
            "Downloads Ilimitados",
            "Atualizações Constantes",
            "Licenças Comerciais",
            "Suporte Premium"
        ],
        relatedProducts: [1, 5, 6]
    },
    {
        id: 10,
        name: "Wordfence Premium",
        categories: ["Plugins", "Segurança", "SEO", "Todos os itens"],
        rating: 5.00,
        sales: 1020,
        currentPrice: 44.99,
        originalPrice: 60.00,
        description: "v8.1.0 - Proteção completa para WordPress",
        image: "wordfence",
        detailedDescription: "O Wordfence Premium é o plugin de segurança mais completo e eficaz para WordPress. Com ele, você pode proteger seu site contra hackers, malware, ataques de força bruta e muito mais. Inclui firewall WAF, scanner de malware, login security, two-factor authentication, rate limiting e monitoramento em tempo real.",
        features: [
            "Firewall WAF",
            "Scanner de Malware",
            "Login Security",
            "Two-Factor Authentication",
            "Rate Limiting",
            "Monitoramento Tempo Real",
            "Relatórios de Segurança",
            "Suporte Técnico 24/7"
        ],
        relatedProducts: [4, 7, 8]
    },
    {
        id: 11,
        name: "Super Pack - Crocoblock Jet Plugins",
        categories: ["Addons para Elementor", "Crocoblock", "Elementor Pro", "Page Builder", "Plugins"],
        rating: 4.90,
        sales: 967,
        currentPrice: 49.99,
        originalPrice: 60.00,
        description: "Pack completo de plugins Crocoblock",
        image: "crocoblock",
        detailedDescription: "O Super Pack Crocoblock é a coleção completa dos melhores plugins para Elementor. Com ele, você pode criar sites ainda mais avançados e funcionais, incluindo sistemas de post types customizados, formulários avançados, filtros dinâmicos, sliders personalizados e muito mais. Ideal para desenvolvedores que querem expandir as capacidades do Elementor.",
        features: [
            "JetEngine - Post Types",
            "JetSmartFilters",
            "JetTabs e JetAccordion",
            "JetWooBuilder",
            "JetReviews",
            "JetPopup",
            "Integração Total Elementor",
            "Suporte Premium"
        ],
        relatedProducts: [1, 5, 9]
    },
    {
        id: 12,
        name: "Yoast SEO Premium",
        categories: ["Plugins", "SEO", "Todos os itens", "Yoast SEO"],
        rating: 4.88,
        sales: 841,
        currentPrice: 44.99,
        originalPrice: 60.00,
        description: "O Melhor Para o Seu SEO – v25.8 + Addons",
        image: "yoast-seo",
        detailedDescription: "O Yoast SEO Premium é a ferramenta mais completa para otimização de sites para mecanismos de busca. Com análises em tempo real, sugestões inteligentes e ferramentas avançadas de SEO, você pode aumentar significativamente o tráfego orgânico do seu site. Inclui análise de palavras-chave, otimização de conteúdo, schema markup, análise de concorrência e muito mais.",
        features: [
            "Análise de Palavras-chave",
            "Otimização de Conteúdo",
            "Schema Markup",
            "Análise de Concorrência",
            "Redirecionamentos 301",
            "Sitemaps XML",
            "Integração Google Analytics",
            "Suporte Técnico Premium"
        ],
        relatedProducts: [2, 7, 8]
    }
];

// Estado da aplicação
let currentPage = 1;
let productsPerPage = 12;
let filteredProducts = [...products];
let currentSort = 'sales';

// Elementos DOM
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.querySelector('.search-products input');
const categoryFilter = document.querySelector('.search-categories input');
const priceSlider = document.querySelector('.price-slider');
const priceValues = document.querySelector('.price-values');
const sortFilter = document.querySelector('.sort-filter');
const paginationInfo = document.querySelector('.pagination span');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Verificar se há um produto na URL
    const urlParams = new URLSearchParams(window.location.search);
    const produtoId = urlParams.get('produto');
    
    if (produtoId) {
        // Se há um produto na URL, carregar ele diretamente
        const product = products.find(p => p.id == produtoId);
        if (product) {
            loadProductDynamically(product);
            // Mostrar botão voltar
            const backButton = document.querySelector('.back-to-shop');
            if (backButton) backButton.style.display = 'block';
        }
    } else {
        // Se não há produto na URL, mostrar a loja normalmente
        initializeApp();
        setupEventListeners();
        renderProducts();
        updatePagination();
    }
});

function initializeApp() {
    // Configurar valores do slider de preço
    updatePriceSlider();
    
    // Configurar filtros de categoria
    setupCategoryFilters();
}

function setupEventListeners() {
    // Busca de produtos
    if (searchInput) {
        searchInput.addEventListener('input', handleProductSearch);
    }
    
    // Filtro de categorias
    if (categoryFilter) {
        categoryFilter.addEventListener('input', handleCategoryFilter);
    }
    
    // Filtro de preço
    if (priceSlider) {
        priceSlider.addEventListener('input', handlePriceFilter);
    }
    
    // Ordenação
    if (sortFilter) {
        sortFilter.addEventListener('click', handleSortChange);
    }
    
    // Paginação
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('page-numbers') || e.target.classList.contains('next-page')) {
            e.preventDefault();
            handlePagination(e.target);
        }
    });
    
    // Navegação entre páginas
    const prevPageBtn = document.querySelector('.prev-page');
    const nextPageBtn = document.querySelector('.next-page');
    
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => changePage(currentPage - 1));
    }
    
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => changePage(currentPage + 1));
    }
}

function updatePriceSlider() {
    const maxPrice = Math.max(...products.map(p => p.currentPrice));
    priceSlider.max = Math.ceil(maxPrice);
    priceSlider.value = maxPrice;
    
    // Atualizar valores exibidos
    const minPrice = Math.min(...products.map(p => p.currentPrice));
    const step = (maxPrice - minPrice) / 4;
    
    priceValues.innerHTML = `
        <span>R$${minPrice.toFixed(0)}</span>
        <span>R$${(minPrice + step).toFixed(0)}</span>
        <span>R$${(minPrice + step * 2).toFixed(0)}</span>
        <span>R$${(minPrice + step * 3).toFixed(0)}</span>
        <span>R$${maxPrice.toFixed(0)}</span>
    `;
}

function setupCategoryFilters() {
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
    
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const listItem = this.closest('li');
            const categoryLabel = listItem.querySelector('.category-label');
            const category = categoryLabel.textContent;
            
            // Se for "View all", desmarcar todas as outras categorias
            if (category === 'View all' && this.checked) {
                categoryCheckboxes.forEach(cb => {
                    if (cb !== checkbox) {
                        cb.checked = false;
                        cb.closest('li').classList.remove('active');
                    }
                });
                // Mostrar todos os produtos
                filteredProducts = [...products];
                currentPage = 1;
                sortProducts();
                renderProducts();
                updatePagination();
                return;
            }
            
            if (this.checked) {
                listItem.classList.add('active');
                filterByCategory(category);
            } else {
                listItem.classList.remove('active');
                filterByCategory(category);
            }
        });
    });
}

function handleProductSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    filterProducts(searchTerm);
}

function handleCategoryFilter(e) {
    const searchTerm = e.target.value.toLowerCase();
    filterProducts(searchTerm);
}

function handlePriceFilter(e) {
    const maxPrice = parseFloat(e.target.value);
    filterByPrice(maxPrice);
}

function handleSortChange() {
    // Alternar entre diferentes tipos de ordenação
    const sortOptions = ['sales', 'rating', 'price', 'name'];
    const currentIndex = sortOptions.indexOf(currentSort);
    const nextIndex = (currentIndex + 1) % sortOptions.length;
    currentSort = sortOptions[nextIndex];
    
    // Atualizar texto do filtro
    const filterLabel = document.querySelector('.filter-label');
    if (filterLabel) {
        const labels = {
            'sales': 'Mais vendidos',
            'rating': 'Melhor avaliados',
            'price': 'Menor preço',
            'name': 'Nome A-Z'
        };
        filterLabel.textContent = labels[currentSort];
    }
    
    sortProducts();
    renderProducts();
}

function filterProducts(searchTerm = '') {
    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm) ||
                            product.categories.some(cat => cat.toLowerCase().includes(searchTerm));
        
        return matchesSearch;
    });
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function filterByCategory(category) {
    // Obter todas as categorias selecionadas
    const selectedCategories = Array.from(document.querySelectorAll('.category-checkbox:checked'))
        .map(checkbox => {
            const listItem = checkbox.closest('li');
            const categoryLabel = listItem.querySelector('.category-label');
            return categoryLabel.textContent;
        });
    
    if (selectedCategories.length === 0) {
        // Se nenhuma categoria estiver selecionada, mostrar todos os produtos
        filteredProducts = [...products];
    } else {
        // Filtrar produtos que pertencem a pelo menos uma das categorias selecionadas
        filteredProducts = products.filter(product => 
            product.categories.some(cat => 
                selectedCategories.some(selectedCat => 
                    cat.toLowerCase().includes(selectedCat.toLowerCase())
                )
            )
        );
    }
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function filterByPrice(maxPrice) {
    filteredProducts = products.filter(product => product.currentPrice <= maxPrice);
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function sortProducts() {
    filteredProducts.sort((a, b) => {
        switch (currentSort) {
            case 'sales':
                return b.sales - a.sales;
            case 'rating':
                return b.rating - a.rating;
            case 'price':
                return a.currentPrice - b.currentPrice;
            case 'name':
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });
}

function renderProducts() {
    if (!productsGrid) return;
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    
    // Adicionar eventos de clique nos produtos
    productsGrid.querySelectorAll('.product-card').forEach((card, index) => {
        card.addEventListener('click', () => {
            const product = productsToShow[index];
            navigateToProduct(product);
        });
    });
}

function createProductCard(product) {
    const discount = product.originalPrice ? 
        Math.round(((product.originalPrice - product.currentPrice) / product.originalPrice) * 100) : 0;
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            ${discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : ''}
            <div class="product-image ${product.image}">
                ${getProductImage(product)}
            </div>
            <div class="product-info">
                <div class="categories">${product.categories.slice(0, 3).join(', ')}</div>
                ${product.rating ? `<div class="rating">${generateStars(product.rating)}</div>` : ''}
                <h4>${product.name}</h4>
                <div class="sales">${product.sales.toLocaleString()} vendas</div>
                <div class="price">
                    <div class="price-row">
                        <span class="current">R$${product.currentPrice.toFixed(2).replace('.', ',')}</span>
                        ${product.originalPrice ? `<span class="original">R$${product.originalPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                    </div>
                    ${discount > 0 ? `<span class="price-savings">Economize R$${(product.originalPrice - product.currentPrice).toFixed(2).replace('.', ',')}</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

function getProductImage(product) {
    const imageMap = {
        'elementor': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&crop=center',
        'yoast': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center',
        'woocommerce': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop&crop=center',
        'migration': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop&crop=center',
        'astra': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=200&fit=crop&crop=center',
        'education': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=200&fit=crop&crop=center',
        'wp-rocket': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center',
        'smush': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop&crop=center',
        'envato': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=200&fit=crop&crop=center',
        'wordfence': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop&crop=center',
        'crocoblock': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&crop=center',
        'yoast-seo': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center'
    };
    
    const imageUrl = imageMap[product.image];
    
    if (imageUrl) {
        return `<img src="${imageUrl}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                 <div class="fallback-content" style="display: none;">
                     <span>${product.name}</span>
                     <small>${product.description}</small>
                 </div>`;
    }
    
    return `<div class="fallback-content">
                <span>${product.name}</span>
                <small>${product.description}</small>
            </div>`;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function navigateToProduct(product) {
    // Atualizar URL sem recarregar a página
    window.history.pushState({productId: product.id}, '', `?produto=${product.id}`);
    
    // Carregar produto dinamicamente
    loadProductDynamically(product);
    
    // Mostrar botão voltar
    const backButton = document.querySelector('.back-to-shop');
    if (backButton) backButton.style.display = 'block';
}

// Função para carregar produto dinamicamente
function loadProductDynamically(product) {
    // Esconder grid de produtos
    const contentWrapper = document.querySelector('.content-wrapper');
    const productContent = document.querySelector('.product-content');
    
    if (contentWrapper) contentWrapper.style.display = 'none';
    
    // Criar ou atualizar área de produto
    if (productContent) {
        productContent.style.display = 'grid';
        updateProductPage(product);
    }
    
    // Atualizar breadcrumb
    updateBreadcrumb(product);
    
    // Atualizar título da página
    document.title = `${product.name} | Loja Digital`;
}

// Função para atualizar a página do produto
function updateProductPage(product) {
    const productContent = document.querySelector('.product-content');
    if (!productContent) return;
    
    productContent.innerHTML = `
        <div class="product-visual">
            <div class="product-hero">
                <div class="hero-content">
                    <h2>${product.name.toUpperCase()}</h2>
                    <p class="tagline">${product.description}</p>
                    <div class="product-meta-info">
                        <div class="rating">
                            ${generateStars(product.rating)}
                            <span>${product.rating}/5</span>
                        </div>
                        <div class="sales-info">
                            <i class="fas fa-download"></i>
                            <span>${product.sales.toLocaleString()} vendas</span>
                        </div>
                    </div>
                </div>
                <div class="hero-visuals">
                    <div class="product-image ${product.image}">
                        ${getProductImage(product)}
                    </div>
                </div>
            </div>
            
            <div class="product-tabs">
                <button class="tab-button active" data-tab="description">Descrição</button>
                <button class="tab-button" data-tab="reviews">Avaliações</button>
                <button class="tab-button" data-tab="features">Recursos</button>
            </div>
            
            <div class="tab-content active" id="description">
                <h3>Descrição</h3>
                <p>${product.detailedDescription || product.description}</p>
                <div class="product-details">
                    <h4>Detalhes do Produto</h4>
                    <ul>
                        <li><strong>Categorias:</strong> ${product.categories.join(', ')}</li>
                        <li><strong>Avaliação:</strong> ${product.rating}/5 estrelas</li>
                        <li><strong>Vendas:</strong> ${product.sales.toLocaleString()} unidades</li>
                        ${product.originalPrice ? `<li><strong>Desconto:</strong> ${Math.round(((product.originalPrice - product.currentPrice) / product.originalPrice) * 100)}%</li>` : ''}
                    </ul>
                </div>
            </div>
            
            <div class="tab-content" id="reviews">
                <h3>Avaliações</h3>
                <div class="rating-summary">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">${product.rating}/5 avaliação geral</span>
                </div>
                <p class="recommendation">Baseado em avaliações reais dos usuários</p>
            </div>
            
            <div class="tab-content" id="features">
                <h3>Recursos Principais</h3>
                <div class="features-list">
                    ${product.features ? product.features.map(feature => `
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>${feature}</span>
                        </div>
                    `).join('') : `
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Qualidade Premium</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Suporte Técnico</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Atualizações Gratuitas</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Compatibilidade Total</span>
                        </div>
                    `}
                </div>
            </div>
        </div>
        
        <div class="product-sidebar">
            <div class="customer-satisfaction">
                <p>✅ 100% dos compradores disseram que estão satisfeitos.</p>
            </div>
            
            <div class="pricing-section">
                <div class="price-display">
                    <span class="current-price">R$${product.currentPrice.toFixed(2).replace('.', ',')}</span>
                    ${product.originalPrice ? `<span class="original-price">R$${product.originalPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                    ${product.originalPrice ? `<span class="offer-badge">Oferta</span>` : ''}
                </div>
                
                <div class="credit-line">
                    <i class="fas fa-handshake"></i>
                    <span>Compre agora, pague depois com a Linha de Crédito.</span>
                    <a href="#" class="learn-more">Saiba mais</a>
                </div>
            </div>
            
            <div class="purchase-section">
                <div class="quantity-selector">
                    <label for="quantity">Quantidade:</label>
                    <input type="number" id="quantity" value="1" min="1">
                </div>
                
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Adicionar ao carrinho
                </button>
                
                <div class="social-proof">
                    <p>${getRandomCustomerName()} comprou este produto nos últimos 7 dias</p>
                </div>
                
                <button class="demo-btn" onclick="showDemo('${product.name}')">Demonstração</button>
            </div>
            
            <div class="product-meta">
                <div class="meta-item">
                    <i class="fas fa-download"></i>
                    <span>${product.sales.toLocaleString()} Vendas</span>
                </div>
                
                <div class="meta-item">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span>${product.rating}/5 com base na revisão de usuários</span>
                </div>
                
                <div class="meta-item">
                    <strong>Categorias:</strong> ${product.categories.slice(0, 3).join(', ')}
                </div>
            </div>
        </div>
        
        <!-- Produtos Relacionados -->
        <div class="related-products-section">
            <h3>Produtos Relacionados</h3>
            <div class="related-products-grid">
                ${getRelatedProducts(product)}
            </div>
        </div>
    `;
    
    // Configurar sistema de abas
    setupProductTabs();
}

// Função para obter produtos relacionados
function getRelatedProducts(product) {
    if (!product.relatedProducts || product.relatedProducts.length === 0) {
        return '<p class="no-related">Nenhum produto relacionado encontrado.</p>';
    }
    
    const relatedProducts = products.filter(p => product.relatedProducts.includes(p.id));
    
    return relatedProducts.map(relatedProduct => `
        <div class="related-product-card" onclick="navigateToProduct(${JSON.stringify(relatedProduct).replace(/"/g, '&quot;')})">
            <div class="related-product-image ${relatedProduct.image}">
                ${getProductImage(relatedProduct)}
            </div>
            <div class="related-product-info">
                <h4>${relatedProduct.name}</h4>
                <div class="related-product-rating">
                    ${generateStars(relatedProduct.rating)}
                    <span>${relatedProduct.rating}</span>
                </div>
                <div class="related-product-price">
                    <span class="current-price">R$${relatedProduct.currentPrice.toFixed(2).replace('.', ',')}</span>
                    ${relatedProduct.originalPrice ? `<span class="original-price">R$${relatedProduct.originalPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Função para configurar abas do produto
function setupProductTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            switchProductTab(tabName);
        });
    });
}

// Função para trocar abas do produto
function switchProductTab(tabName) {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Remover classe ativa de todas as abas
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Adicionar classe ativa na aba selecionada
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(tabName);
    
    if (activeButton) activeButton.classList.add('active');
    if (activeContent) activeContent.classList.add('active');
}

// Função para atualizar breadcrumb
function updateBreadcrumb(product) {
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <i class="fas fa-home"></i>
            <span>Início > ${product.categories[0]} > ${product.name}</span>
        `;
    }
}

// Função para voltar à loja
function backToShop() {
    // Restaurar URL
    window.history.pushState({}, '', window.location.pathname);
    
    // Esconder produto, mostrar loja
    const productContent = document.querySelector('.product-content');
    const contentWrapper = document.querySelector('.content-wrapper');
    const backButton = document.querySelector('.back-to-shop');
    
    if (productContent) productContent.style.display = 'none';
    if (contentWrapper) contentWrapper.style.display = 'grid';
    if (backButton) backButton.style.display = 'none';
    
    // Restaurar título
    document.title = 'Loja | Acesso Seguro a Temas e PIX';
    
    // Restaurar breadcrumb original
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <i class="fas fa-home"></i>
            <span>Início > Loja</span>
        `;
    }
}

// Função para gerar nome aleatório de cliente
function getRandomCustomerName() {
    const names = ['João Silva', 'Maria Santos', 'Pedro Oliveira', 'Ana Costa', 'Carlos Ferreira', 'Lucia Rodrigues'];
    return names[Math.floor(Math.random() * names.length)];
}

// Função para mostrar demonstração
function showDemo(productName) {
    showNotification(`Abrindo demonstração de ${productName}...`, 'info');
    // Aqui você pode implementar a lógica para abrir a demonstração
}

// Interceptar navegação do navegador (botão voltar/avançar)
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.productId) {
        // Usuário navegou para um produto
        const product = products.find(p => p.id == event.state.productId);
        if (product) {
            loadProductDynamically(product);
            const backButton = document.querySelector('.back-to-shop');
            if (backButton) backButton.style.display = 'block';
        }
    } else {
        // Usuário voltou para a loja
        backToShop();
    }
});

// Verificar URL na inicialização para casos de refresh direto
function checkUrlOnLoad() {
    const urlParams = new URLSearchParams(window.location.search);
    const produtoId = urlParams.get('produto');
    
    if (produtoId) {
        const product = products.find(p => p.id == produtoId);
        if (product) {
            // Aguardar um pouco para garantir que o DOM está carregado
            setTimeout(() => {
                loadProductDynamically(product);
                const backButton = document.querySelector('.back-to-shop');
                if (backButton) backButton.style.display = 'block';
            }, 100);
        }
    }
}

// Executar verificação adicional
checkUrlOnLoad();

function changePage(page) {
    const maxPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (page < 1 || page > maxPages) return;
    
    currentPage = page;
    renderProducts();
    updatePagination();
    
    // Scroll para o topo da área de produtos
    productsGrid.scrollIntoView({ behavior: 'smooth' });
}

function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    // Atualizar informação da página atual
    if (paginationInfo) {
        paginationInfo.textContent = `Páginas ${currentPage}/${totalPages}`;
    }
    
    // Atualizar números das páginas
    const pageNumbers = document.querySelector('.page-numbers');
    if (pageNumbers) {
        pageNumbers.innerHTML = generatePageNumbers(currentPage, totalPages);
    }
    
    // Atualizar estado dos botões de navegação
    const prevBtn = document.querySelector('.prev-page');
    const nextBtn = document.querySelector('.next-page');
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
        prevBtn.style.opacity = currentPage === 1 ? '0.5' : '1';
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.style.opacity = currentPage === totalPages ? '0.5' : '1';
    }
}

function generatePageNumbers(current, total) {
    let pages = '';
    
    if (total <= 7) {
        // Mostrar todas as páginas se houver 7 ou menos
        for (let i = 1; i <= total; i++) {
            pages += `<span class="${i === current ? 'current' : ''}">${i}</span>`;
        }
    } else {
        // Lógica para páginas com elipses
        if (current <= 4) {
            for (let i = 1; i <= 5; i++) {
                pages += `<span class="${i === current ? 'current' : ''}">${i}</span>`;
            }
            pages += '<span>...</span>';
            pages += `<span>${total}</span>`;
        } else if (current >= total - 3) {
            pages += '<span>1</span>';
            pages += '<span>...</span>';
            for (let i = total - 4; i <= total; i++) {
                pages += `<span class="${i === current ? 'current' : ''}">${i}</span>`;
            }
        } else {
            pages += '<span>1</span>';
            pages += '<span>...</span>';
            for (let i = current - 1; i <= current + 1; i++) {
                pages += `<span class="${i === current ? 'current' : ''}">${i}</span>`;
            }
            pages += '<span>...</span>';
            pages += `<span>${total}</span>`;
        }
    }
    
    return pages;
}

function handlePagination(element) {
    if (element.classList.contains('next-page')) {
        changePage(currentPage + 1);
    } else if (element.classList.contains('page-numbers')) {
        const page = parseInt(element.textContent);
        if (!isNaN(page)) {
            changePage(page);
        }
    }
}

// Função para atualizar contadores
function updateCounters() {
    const favoritesCount = document.querySelector('.favorites .badge');
    const cartCount = document.querySelector('.cart .badge');
    const cartPrice = document.querySelector('.cart .price');
    
    // Simular dados do carrinho (em uma aplicação real, viria do localStorage ou backend)
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favoritesCount) {
        favoritesCount.textContent = favorites.length;
    }
    
    if (cartCount) {
        cartCount.textContent = cartItems.length;
    }
    
    if (cartPrice) {
        const total = cartItems.reduce((sum, item) => sum + item.price, 0);
        cartPrice.textContent = `R$${total.toFixed(2).replace('.', ',')}`;
    }
}

// Função para adicionar ao carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // Verificar se o produto já está no carrinho
    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.currentPrice,
            quantity: 1
        });
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCounters();
    
    // Mostrar notificação
    showNotification('Produto adicionado ao carrinho!', 'success');
}

// Função para adicionar aos favoritos
function addToFavorites(productId) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        showNotification('Produto removido dos favoritos!', 'info');
    } else {
        favorites.push(productId);
        showNotification('Produto adicionado aos favoritos!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateCounters();
}

// Função para mostrar notificações
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Adicionar estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Cores baseadas no tipo
    const colors = {
        success: '#4caf50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196f3'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Atualizar contadores na inicialização
updateCounters();

// Exportar funções para uso em outras páginas
window.productUtils = {
    addToCart,
    addToFavorites,
    showNotification,
    updateCounters
};

// Funcionalidade do slider de preço
document.addEventListener('DOMContentLoaded', function() {
    const priceSlider = document.getElementById('price-range');
    const currentPriceDisplay = document.getElementById('current-price');
    
    if (priceSlider && currentPriceDisplay) {
        // Atualizar preço em tempo real
        priceSlider.addEventListener('input', function() {
            const value = this.value;
            currentPriceDisplay.textContent = value;
            
            // Formatar preço em reais
            const formattedPrice = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(value);
            
            currentPriceDisplay.textContent = formattedPrice.replace('R$', '').trim();
        });
        
        // Inicializar com o valor padrão
        const initialValue = priceSlider.value;
        currentPriceDisplay.textContent = initialValue;
    }
    
    // Funcionalidade dos checkboxes de categoria
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
    
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const listItem = this.closest('li');
            const categoryLabel = listItem.querySelector('.category-label');
            const category = categoryLabel.textContent;
            
            // Se for "View all", desmarcar todas as outras categorias
            if (category === 'View all' && this.checked) {
                categoryCheckboxes.forEach(cb => {
                    if (cb !== checkbox) {
                        cb.checked = false;
                        cb.closest('li').classList.remove('active');
                    }
                });
                // Mostrar todos os produtos
                filteredProducts = [...products];
                currentPage = 1;
                sortProducts();
                renderProducts();
                updatePagination();
                return;
            }
            
            if (this.checked) {
                listItem.classList.add('active');
                filterByCategory(category);
            } else {
                listItem.classList.remove('active');
                filterByCategory(category);
            }
        });
    });
    
    // Adicionar funcionalidade para limpar filtros
    const clearFiltersBtn = document.createElement('button');
    clearFiltersBtn.textContent = 'Limpar Filtros';
    clearFiltersBtn.className = 'clear-filters-btn';
    clearFiltersBtn.style.cssText = `
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 8px;
        cursor: pointer;
        font-family: 'Roboto', sans-serif;
        font-weight: 500;
        margin-top: 20px;
        width: 100%;
        transition: all 0.3s ease;
    `;
    
    clearFiltersBtn.addEventListener('click', function() {
        // Desmarcar todos os checkboxes
        categoryCheckboxes.forEach(cb => {
            cb.checked = false;
            cb.closest('li').classList.remove('active');
        });
        
        // Resetar slider de preço
        if (priceSlider) {
            priceSlider.value = priceSlider.max;
            if (currentPriceDisplay) {
                currentPriceDisplay.textContent = priceSlider.max;
            }
        }
        
        // Mostrar todos os produtos
        filteredProducts = [...products];
        currentPage = 1;
        sortProducts();
        renderProducts();
        updatePagination();
    });
    
    // Adicionar botão na sidebar
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.appendChild(clearFiltersBtn);
    }
});
