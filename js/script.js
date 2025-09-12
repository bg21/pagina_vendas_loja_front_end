// Debug: Verificar se o script está sendo carregado
console.log('🚀 Script.js carregado com sucesso!');

// Limpar cache do localStorage se necessário
function clearOldCache() {
    const cacheVersion = 'v1.0.1';
    const storedVersion = localStorage.getItem('cacheVersion');
    
    if (storedVersion !== cacheVersion) {
        console.log('🔄 Limpando cache antigo...');
        localStorage.clear();
        sessionStorage.clear();
        localStorage.setItem('cacheVersion', cacheVersion);
        console.log('✅ Cache limpo com sucesso!');
    }
}

// Executar limpeza de cache
clearOldCache();

// Função para gerar slug automaticamente
function generateSlug(name) {
    return name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove acentos
        .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
        .replace(/\s+/g, '-') // Substitui espaços por hífens
        .replace(/-+/g, '-') // Remove hífens duplicados
        .trim('-'); // Remove hífens do início e fim
}

// Verificar se há parâmetro produto na URL
function checkProductParameter() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('produto');
    
    if (productId) {
        // Esconder a loja principal e mostrar a página de produto
        const mainContent = document.querySelector('.content-wrapper');
        const productContent = document.getElementById('productContent');
        
        if (mainContent && productContent) {
            mainContent.style.display = 'none';
            productContent.style.display = 'block';
            
            // Carregar dados do produto
            loadProductData(productId);
        }
    }
}

// Verificar se há slug de produto na URL
function checkProductSlug() {
    // Primeiro, verificar se há parâmetro slug na URL
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug');
    
    if (slug) {
        console.log('Verificando slug via parâmetro:', slug);
        const product = products.find(p => p.slug === slug);
        
        if (product) {
            console.log('Produto encontrado pelo slug:', product.name);
            loadProductDynamically(product);
            return true;
        }
    }
    
    // Se não houver parâmetro, verificar o pathname
    const pathname = window.location.pathname;
    const pathSlug = pathname.split('/').pop(); // Último segmento da URL
    
    console.log('Verificando slug via pathname:', pathSlug);
    
    // Se não for a página principal, procurar produto pelo slug
    if (pathSlug && pathSlug !== 'loja' && pathSlug !== 'index.html') {
        const product = products.find(p => p.slug === pathSlug);
        
        if (product) {
            console.log('Produto encontrado pelo slug:', product.name);
            loadProductDynamically(product);
            return true;
        }
    }
    
    return false;
}

// Carregar dados do produto específico
function loadProductData(productId) {
    // Encontrar o produto nos dados
    const product = products.find(p => p.id == productId);
    
    if (product) {
        // Atualizar título da página
        document.title = `${product.name} | Loja`;
        
        // Atualizar breadcrumb
        const breadcrumbProduct = document.getElementById('breadcrumbProduct');
        if (breadcrumbProduct) {
            breadcrumbProduct.textContent = product.name;
        }
        
        // Atualizar título do produto
        const productTitle = document.getElementById('productTitle');
        if (productTitle) {
            productTitle.textContent = product.name;
        }
        
        // Atualizar preços
        const currentPrice = document.querySelector('.product-info-area__current-price');
        const originalPrice = document.querySelector('.product-info-area__original-price');
        
        if (currentPrice) {
            currentPrice.textContent = `R$${product.currentPrice.toFixed(2).replace('.', ',')}`;
        }
        
        if (originalPrice && product.originalPrice) {
            originalPrice.textContent = `R$${product.originalPrice.toFixed(2).replace('.', ',')}`;
        } else if (originalPrice) {
            originalPrice.style.display = 'none';
        }
        
        // Atualizar informações meta
        updateProductMeta(product);
        
        // Inicializar funcionalidades da página de produto
        initializeProductPage();
    }
}

// Atualizar informações meta do produto
function updateProductMeta(product) {
    // Atualizar vendas
    const salesElement = document.querySelector('.product-meta-info__item:first-child span');
    if (salesElement) {
        salesElement.textContent = `${product.sales} Vendas`;
    }
    
    // Atualizar avaliação
    const ratingElement = document.querySelector('.product-meta-info__item:nth-child(2) span');
    if (ratingElement) {
        ratingElement.textContent = `${product.rating}/5 com base em ${Math.floor(product.sales * 0.1)} avaliações`;
    }
    
    // Atualizar categorias
    const categoriesElement = document.querySelector('.product-meta-info__item:nth-child(7)');
    if (categoriesElement) {
        categoriesElement.innerHTML = `<strong>Categorias:</strong> ${product.categories.join(', ')}`;
    }
}

// Inicializar funcionalidades da página de produto
function initializeProductPage() {
    // Sistema de abas
    const tabButtons = document.querySelectorAll('.product-tabs__button');
    const tabContents = document.querySelectorAll('.product-tabs__content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            switchTab(tabName, tabButtons, tabContents);
        });
    });
    
    // Serviços adicionais
    const serviceOptions = document.querySelectorAll('.product-info-area__service-option input[type="checkbox"]');
    serviceOptions.forEach(checkbox => {
        checkbox.addEventListener('change', updateTotalPrice);
    });
    
    // Botão adicionar ao carrinho
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', handleAddToCart);
    }
}

// Função para trocar abas
function switchTab(tabName, tabButtons, tabContents) {
    // Remover classe ativa de todas as abas
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Adicionar classe ativa na aba selecionada
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(tabName);
    
    if (activeButton) activeButton.classList.add('product-tabs__button--active');
    if (activeContent) activeContent.classList.add('product-tabs__content--active');
}

// Atualizar preço total
function updateTotalPrice() {
    const basePrice = 29.90; // Preço base do produto
    const serviceOptions = document.querySelectorAll('.product-info-area__service-option input[type="checkbox"]:checked');
    let servicesPrice = 0;
    
    serviceOptions.forEach(checkbox => {
        servicesPrice += parseFloat(checkbox.value);
    });
    
    const totalPrice = basePrice + servicesPrice;
    const totalPriceElement = document.querySelector('.total-price');
    
    if (totalPriceElement) {
        totalPriceElement.textContent = `R$${totalPrice.toFixed(2).replace('.', ',')}`;
    }
}

// Adicionar ao carrinho
function handleAddToCart() {
    const productName = document.getElementById('productTitle').textContent;
    const totalPrice = document.querySelector('.total-price').textContent;
    
    // Simular adição ao carrinho
    alert(`Produto "${productName}" adicionado ao carrinho por ${totalPrice}`);
    
    // Atualizar contador do carrinho
    const cartBadge = document.querySelector('.cart .badge');
    if (cartBadge) {
        const currentCount = parseInt(cartBadge.textContent) || 0;
        cartBadge.textContent = currentCount + 1;
    }
}

// Dados dos produtos (simulando um banco de dados)
const products = [
    {
        id: 1,
        slug: "elementor-pro-3-8",
        name: "Elementor Pro 3.8",
        categories: ["Page Builder", "Elementor", "Plugins", "Design"],
        rating: 4.97,
        sales: 15141,
        currentPrice: 79.80,
        originalPrice: 133.00,
        description: "O Page Builder Mais Avançado do WordPress - Versão 3.8",
        image: "elementor",
        detailedDescription: "O Elementor Pro 3.8 é a versão mais recente do plugin de criação de páginas mais avançado e intuitivo do WordPress. Com ele, você pode criar sites profissionais sem conhecimento de código, usando apenas o mouse. Inclui mais de 100 widgets profissionais, temas completos, formulários avançados, popups, animações e muito mais. Ideal para desenvolvedores, designers e empreendedores que querem criar sites de alta qualidade rapidamente.",
        features: [
            "100+ Widgets Profissionais",
            "Temas Completos",
            "Formulários Avançados",
            "Sistema de Popups",
            "Animações CSS3",
            "Responsivo Total",
            "Suporte Premium 24/7",
            "Atualizações Vitalícias",
            "Novos Recursos da v3.8",
            "Performance Otimizada"
        ],
        relatedProducts: [2, 3]
    },
    {
        id: 2,
        slug: "yoast-seo-premium",
        name: "YoastSEO Premium",
        categories: ["SEO", "Plugins", "Otimização", "Marketing"],
        rating: 4.88,
        sales: 841,
        currentPrice: 44.99,
        originalPrice: 60.00,
        description: "O Melhor Plugin de SEO para WordPress - Versão Premium",
        image: "yoast-seo",
        detailedDescription: "O YoastSEO Premium é a ferramenta mais completa para otimização de sites para mecanismos de busca. Com análises em tempo real, sugestões inteligentes e ferramentas avançadas de SEO, você pode aumentar significativamente o tráfego orgânico do seu site. Inclui análise de palavras-chave, otimização de conteúdo, schema markup, análise de concorrência e muito mais.",
        features: [
            "Análise de Palavras-chave",
            "Otimização de Conteúdo",
            "Schema Markup",
            "Análise de Concorrência",
            "Redirecionamentos 301",
            "Sitemaps XML",
            "Integração Google Analytics",
            "Suporte Técnico Premium",
            "Relatórios Avançados",
            "Otimização para Mobile"
        ],
        relatedProducts: [1, 3]
    },
    {
        id: 3,
        slug: "wp-rocket-premium",
        name: "WP Rocket Premium",
        categories: ["Performance", "Plugins", "Cache", "Velocidade"],
        rating: 5.00,
        sales: 1130,
        currentPrice: 44.99,
        originalPrice: 60.00,
        description: "O Plugin de Cache Mais Eficiente do WordPress - Versão Premium",
        image: "wp-rocket",
        detailedDescription: "O WP Rocket Premium é o plugin de cache mais eficiente e fácil de usar do WordPress. Com ele, você pode aumentar significativamente a velocidade do seu site com apenas alguns cliques. Inclui cache de páginas, minificação de CSS/JS, lazy loading de imagens, CDN, otimização de banco de dados e muito mais. Resultados visíveis em minutos.",
        features: [
            "Cache de Páginas",
            "Minificação CSS/JS",
            "Lazy Loading de Imagens",
            "CDN Integration",
            "Otimização de Banco",
            "Cache de Objetos",
            "Preload de Links",
            "Suporte Técnico 24/7",
            "Otimização de Imagens",
            "Compressão GZIP"
        ],
        relatedProducts: [1, 2]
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
// const priceSlider = document.querySelector('.price-slider'); // Removido - não existe mais
// const priceValues = document.querySelector('.price-values'); // Removido - não existe mais
const sortFilter = document.querySelector('.sort-filter');
const paginationInfo = document.querySelector('.pagination span');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM carregado, inicializando aplicação...');
    console.log('📊 Total de produtos disponíveis:', products.length);
    
    // Primeiro, verificar se há um slug de produto na URL
    if (checkProductSlug()) {
        console.log('Produto carregado via slug');
        return;
    }
    
    // Verificar se há um produto na URL via parâmetro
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
        console.log('Inicializando loja...');
        initializeApp();
        setupEventListeners();
        renderProducts();
        updatePagination();
        console.log('Loja inicializada com', filteredProducts.length, 'produtos');
    }
});

function initializeApp() {
    console.log('Inicializando aplicação...');
    
    // Configurar valores do slider de preço
    updatePriceSlider();
    
    // Configurar filtros de categoria
    setupCategoryFilters();
    
    // IMPORTANTE: Garantir que os produtos sejam renderizados na inicialização
    console.log('Renderizando produtos na inicialização...');
    renderProducts();
    updatePagination();
    updateCounters();
    
    console.log('Aplicação inicializada');
}

function setupEventListeners() {
    console.log('Configurando event listeners...');
    
    // Busca de produtos
    if (searchInput) {
        searchInput.addEventListener('input', handleProductSearch);
        console.log('Event listener de busca configurado');
    } else {
        console.error('searchInput não encontrado');
    }
    
    // Filtro de categorias
    if (categoryFilter) {
        categoryFilter.addEventListener('input', handleCategoryFilter);
        console.log('Event listener de filtro de categoria configurado');
    } else {
        console.error('categoryFilter não encontrado');
    }
    
    // Filtro de preço - agora é gerenciado no DOMContentLoaded
    // if (priceSlider) {
    //     priceSlider.addEventListener('input', handlePriceFilter);
    // }
    
    // Ordenação
    if (sortFilter) {
        sortFilter.addEventListener('click', handleSortChange);
        console.log('Event listener de ordenação configurado');
    } else {
        console.error('sortFilter não encontrado');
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
        console.log('Event listener de página anterior configurado');
    } else {
        console.error('prevPageBtn não encontrado');
    }
    
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => changePage(currentPage + 1));
        console.log('Event listener de próxima página configurado');
    } else {
        console.error('nextPageBtn não encontrado');
    }
    
    console.log('Event listeners configurados');
}

function updatePriceSlider() {
    console.log('Atualizando slider de preço...');
    
    const maxPrice = Math.max(...products.map(p => p.currentPrice));
    const minPrice = Math.min(...products.map(p => p.currentPrice));
    
    console.log('Preço mínimo:', minPrice, 'Preço máximo:', maxPrice);
    
    // Atualizar sliders
    const priceSliderMin = document.getElementById('price-min');
    const priceSliderMax = document.getElementById('price-max');
    const priceInputMin = document.getElementById('price-input-min');
    const priceInputMax = document.getElementById('price-input-max');
    
    console.log('Elementos encontrados:', {
        priceSliderMin: !!priceSliderMin,
        priceSliderMax: !!priceSliderMax,
        priceInputMin: !!priceInputMin,
        priceInputMax: !!priceInputMax
    });
    
    if (priceSliderMin && priceSliderMax && priceInputMin && priceInputMax) {
        priceSliderMin.min = minPrice;
        priceSliderMin.max = maxPrice;
        priceSliderMin.value = minPrice;
        
        priceSliderMax.min = minPrice;
        priceSliderMax.max = maxPrice;
        priceSliderMax.value = maxPrice;
        
        priceInputMin.min = minPrice;
        priceInputMin.max = maxPrice;
        priceInputMin.value = minPrice;
        
        priceInputMax.min = minPrice;
        priceInputMax.max = maxPrice;
        priceInputMax.value = maxPrice;
        
        console.log('Sliders de preço configurados');
    } else {
        console.error('Alguns elementos do slider de preço não foram encontrados');
    }
}

function setupCategoryFilters() {
    console.log('Configurando filtros de categoria...');
    
    // Configurar expansão/colapso dos grupos de categoria
    const categoryHeaders = document.querySelectorAll('.category-header');
    categoryHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryGroup = this.closest('.category-group');
            categoryGroup.classList.toggle('expanded');
        });
    });
    
    // Configurar links de categoria
    const categoryLinks = document.querySelectorAll('.category-link');
    console.log('Encontrados', categoryLinks.length, 'links de categoria');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryData = this.getAttribute('data-category');
            const categoryLabel = this.querySelector('.category-label');
            const category = categoryLabel.textContent;
            
            console.log('Categoria clicada:', category, 'Data:', categoryData);
            
            // Remover classe ativa de todos os links
            categoryLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe ativa ao link clicado
            this.classList.add('active');
            
            // Filtrar produtos baseado na categoria
            filterByCategoryData(categoryData, category);
        });
    });
}

function filterByCategoryData(categoryData, categoryName) {
    console.log('Filtrando por categoria:', categoryData, categoryName);
    
    if (categoryData === 'all') {
        filteredProducts = [...products];
        console.log('Mostrando todos os produtos');
    } else {
        // Mapear categorias para filtros
        const categoryMapping = {
            'elementor-pro': ['Elementor Pro', 'Elementor', 'Page Builder'],
            'elementor-addons': ['Addons para Elementor', 'Crocoblock', 'Elementor'],
            'elementor-templates': ['Elementor', 'Templates', 'Page Builder'],
            'seo': ['SEO', 'Yoast SEO'],
            'performance': ['Performance', 'WP Rocket', 'Cache'],
            'security': ['Segurança', 'Wordfence'],
            'ecommerce': ['WooCommerce', 'E-commerce', 'Plugins Wocoomerce'],
            'forms': ['Formulários', 'Contact Form'],
            'social': ['Social Media', 'Redes Sociais'],
            'advogados': ['Advogados', 'Direito', 'Jurídico'],
            'dentistas': ['Dentistas', 'Odontologia', 'Dental'],
            'medicos': ['Médicos', 'Saúde', 'Medical'],
            'restaurantes': ['Restaurantes', 'Food', 'Gastronomia'],
            'imobiliaria': ['Imobiliária', 'Real Estate', 'Imóveis'],
            'fitness': ['Fitness', 'Academia', 'Esportes'],
            'educacao': ['Educação', 'LMS', 'LearnDash'],
            'ecommerce-temas': ['E-commerce', 'WooCommerce', 'Loja'],
            'landing-pages': ['Landing Page', 'Templates'],
            'blog-templates': ['Blog', 'Templates'],
            'portfolio': ['Portfólio', 'Portfolio'],
            'corporate': ['Corporativo', 'Empresa'],
            'canva-feed': ['Canva', 'Feed', 'Instagram'],
            'canva-stories': ['Canva', 'Stories', 'Instagram'],
            'canva-posts': ['Canva', 'Posts', 'Social Media'],
            'canva-banners': ['Canva', 'Banners', 'Publicidade']
        };
        
        const searchTerms = categoryMapping[categoryData] || [categoryName];
        
        filteredProducts = products.filter(product => 
            product.categories.some(cat => 
                searchTerms.some(term => 
                    cat.toLowerCase().includes(term.toLowerCase())
                )
            )
        );
        
        console.log('Produtos filtrados:', filteredProducts.length, 'para categoria:', categoryData);
    }
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function handleProductSearch(e) {
    console.log('Buscando produtos:', e.target.value);
    
    const searchTerm = e.target.value.toLowerCase();
    filterProducts(searchTerm);
}

function handleCategoryFilter(e) {
    console.log('Filtrando categorias:', e.target.value);
    
    const searchTerm = e.target.value.toLowerCase();
    filterProducts(searchTerm);
}

function handlePriceFilter(e) {
    console.log('Filtrando por preço:', e.target.value);
    
    const maxPrice = parseFloat(e.target.value);
    filterByPrice(maxPrice);
}

function handleSortChange() {
    console.log('Mudando ordenação...');
    
    // Alternar entre diferentes tipos de ordenação
    const sortOptions = ['sales', 'rating', 'price', 'name'];
    const currentIndex = sortOptions.indexOf(currentSort);
    const nextIndex = (currentIndex + 1) % sortOptions.length;
    currentSort = sortOptions[nextIndex];
    
    console.log('Nova ordenação:', currentSort);
    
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
    console.log('Filtrando produtos com termo:', searchTerm);
    
    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm) ||
                            product.categories.some(cat => cat.toLowerCase().includes(searchTerm));
        
        return matchesSearch;
    });
    
    console.log('Produtos filtrados:', filteredProducts.length);
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function filterByCategory(category) {
    console.log('Filtrando por categoria:', category);
    
    // Filtrar produtos que pertencem à categoria selecionada
    if (category === 'View all') {
        filteredProducts = [...products];
        console.log('Mostrando todos os produtos');
    } else {
        filteredProducts = products.filter(product => 
            product.categories.some(cat => 
                cat.toLowerCase().includes(category.toLowerCase())
            )
        );
        console.log('Produtos filtrados por categoria:', filteredProducts.length);
    }
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function filterByPrice(maxPrice) {
    console.log('Filtrando por preço máximo:', maxPrice);
    
    filteredProducts = products.filter(product => product.currentPrice <= maxPrice);
    
    console.log('Produtos filtrados por preço:', filteredProducts.length);
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function filterByPriceRange(minPrice, maxPrice) {
    console.log('Filtrando por faixa de preço:', minPrice, '-', maxPrice);
    
    filteredProducts = products.filter(product => 
        product.currentPrice >= minPrice && product.currentPrice <= maxPrice
    );
    
    console.log('Produtos filtrados por faixa de preço:', filteredProducts.length);
    
    currentPage = 1;
    sortProducts();
    renderProducts();
    updatePagination();
}

function sortProducts() {
    console.log('Ordenando produtos por:', currentSort);
    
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
    
    console.log('Produtos ordenados');
}

function renderProducts() {
    console.log('🎨 Renderizando produtos...', filteredProducts.length, 'produtos filtrados');
    console.log('🔍 productsGrid encontrado:', !!productsGrid);
    
    if (!productsGrid) {
        console.error('❌ productsGrid não encontrado!');
        return;
    }
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    console.log('Mostrando produtos', startIndex, 'até', endIndex, 'de', filteredProducts.length);
    
    const htmlContent = productsToShow.map(product => createProductCard(product)).join('');
    console.log('📝 HTML gerado:', htmlContent.length, 'caracteres');
    console.log('🖼️ Produtos a renderizar:', productsToShow.length);
    
    productsGrid.innerHTML = htmlContent;
    
    // Adicionar eventos de clique nos produtos
    productsGrid.querySelectorAll('.product-card').forEach((card, index) => {
        card.addEventListener('click', () => {
            const product = productsToShow[index];
            navigateToProduct(product);
        });
    });
}

function createProductCard(product) {
    console.log('Criando card para produto:', product.name);
    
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
    console.log('Obtendo imagem para produto:', product.name, 'tipo:', product.image);
    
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
        'yoast-seo': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center',
        'advogado': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=200&fit=crop&crop=center',
        'dentista': 'https://images.unsplash.com/photo-1606811841689-23dfddceeee3?w=400&h=200&fit=crop&crop=center',
        'canva-feed': 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=200&fit=crop&crop=center',
        'canva-stories': 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=200&fit=crop&crop=center',
        'landing': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&crop=center'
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
    console.log('Gerando estrelas para rating:', rating);
    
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
    console.log('Navegando para produto:', product.name);
    
    // Redirecionar para a página de produto usando o slug
    const slug = product.slug || generateSlug(product.name);
    window.location.href = `https://localhost/breviares/ebooks/paginas-vendas/loja/${slug}`;
}

// Função para carregar produto dinamicamente
function loadProductDynamically(product) {
    console.log('Carregando produto dinamicamente:', product.name);
    
    // Esconder grid de produtos
    const contentWrapper = document.querySelector('.content-wrapper');
    const productContent = document.querySelector('.product-content');
    
    console.log('Elementos encontrados:', {
        contentWrapper: !!contentWrapper,
        productContent: !!productContent
    });
    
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
    console.log('Atualizando página do produto:', product.name);
    
    const productContent = document.querySelector('.product-content');
    if (!productContent) {
        console.error('productContent não encontrado');
        return;
    }
    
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
    const tabButtons = document.querySelectorAll('.product-tabs__button');
    const tabContents = document.querySelectorAll('.product-tabs__content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            switchProductTab(tabName);
        });
    });
}

// Função para trocar abas do produto
function switchProductTab(tabName) {
    const tabButtons = document.querySelectorAll('.product-tabs__button');
    const tabContents = document.querySelectorAll('.product-tabs__content');
    
    // Remover classe ativa de todas as abas
    tabButtons.forEach(btn => btn.classList.remove('product-tabs__button--active'));
    tabContents.forEach(content => content.classList.remove('product-tabs__content--active'));
    
    // Adicionar classe ativa na aba selecionada
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(tabName);
    
    if (activeButton) activeButton.classList.add('product-tabs__button--active');
    if (activeContent) activeContent.classList.add('product-tabs__content--active');
}

// Função para atualizar breadcrumb
function updateBreadcrumb(product) {
    console.log('Atualizando breadcrumb para produto:', product.name);
    
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <i class="fas fa-home"></i>
            <span>Início > ${product.categories[0]} > ${product.name}</span>
        `;
        console.log('Breadcrumb atualizado');
    } else {
        console.error('breadcrumb não encontrado');
    }
}

// Função para voltar à loja
function backToShop() {
    console.log('Voltando para a loja...');
    
    // Restaurar URL
    window.history.pushState({}, '', window.location.pathname);
    
    // Esconder produto, mostrar loja
    const productContent = document.querySelector('.product-content');
    const contentWrapper = document.querySelector('.content-wrapper');
    const backButton = document.querySelector('.back-to-shop');
    
    console.log('Elementos encontrados:', {
        productContent: !!productContent,
        contentWrapper: !!contentWrapper,
        backButton: !!backButton
    });
    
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
    
    // IMPORTANTE: Re-renderizar os produtos quando voltar para a loja
    console.log('Re-renderizando produtos ao voltar para a loja...');
    renderProducts();
    updatePagination();
    updateCounters();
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
    console.log('Verificando URL na inicialização...');
    
    const urlParams = new URLSearchParams(window.location.search);
    const produtoId = urlParams.get('produto');
    
    console.log('Produto ID na URL:', produtoId);
    
    if (produtoId) {
        const product = products.find(p => p.id == produtoId);
        if (product) {
            console.log('Produto encontrado na URL:', product.name);
            // Aguardar um pouco para garantir que o DOM está carregado
            setTimeout(() => {
                loadProductDynamically(product);
                const backButton = document.querySelector('.back-to-shop');
                if (backButton) backButton.style.display = 'block';
            }, 100);
        } else {
            console.error('Produto não encontrado na URL:', produtoId);
        }
    } else {
        console.log('Nenhum produto na URL, carregando loja normal');
        // IMPORTANTE: Garantir que os produtos sejam renderizados quando não há produto na URL
        setTimeout(() => {
            console.log('Renderizando produtos na inicialização...');
            renderProducts();
            updatePagination();
            updateCounters();
        }, 100);
    }
}

// Executar verificação adicional
checkUrlOnLoad();

function changePage(page) {
    console.log('Mudando para página:', page);
    
    const maxPages = Math.ceil(filteredProducts.length / productsPerPage);
    console.log('Páginas disponíveis:', maxPages);
    
    if (page < 1 || page > maxPages) {
        console.log('Página inválida, não mudando');
        return;
    }
    
    currentPage = page;
    renderProducts();
    updatePagination();
    
    // Scroll para o topo da área de produtos
    if (productsGrid) {
    productsGrid.scrollIntoView({ behavior: 'smooth' });
    }
}

function updatePagination() {
    console.log('Atualizando paginação...');
    
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    console.log('Total de páginas:', totalPages, 'Página atual:', currentPage);
    
    // Atualizar informação da página atual
    if (paginationInfo) {
        paginationInfo.textContent = `Páginas ${currentPage}/${totalPages}`;
        console.log('Informação de paginação atualizada');
    } else {
        console.error('paginationInfo não encontrado');
    }
    
    // Atualizar números das páginas
    const pageNumbers = document.querySelector('.page-numbers');
    if (pageNumbers) {
        pageNumbers.innerHTML = generatePageNumbers(currentPage, totalPages);
        console.log('Números de página atualizados');
    } else {
        console.error('pageNumbers não encontrado');
    }
    
    // Atualizar estado dos botões de navegação
    const prevBtn = document.querySelector('.prev-page');
    const nextBtn = document.querySelector('.next-page');
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
        prevBtn.style.opacity = currentPage === 1 ? '0.5' : '1';
        console.log('Botão anterior atualizado');
    } else {
        console.error('prevBtn não encontrado');
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.style.opacity = currentPage === totalPages ? '0.5' : '1';
        console.log('Botão próximo atualizado');
    } else {
        console.error('nextBtn não encontrado');
    }
}

function generatePageNumbers(current, total) {
    console.log('Gerando números de página:', current, 'de', total);
    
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
    
    console.log('Números de página gerados:', pages);
    return pages;
}

function handlePagination(element) {
    console.log('Manipulando paginação, elemento:', element);
    
    if (element.classList.contains('next-page')) {
        console.log('Próxima página clicada');
        changePage(currentPage + 1);
    } else if (element.classList.contains('page-numbers')) {
        const page = parseInt(element.textContent);
        console.log('Número de página clicado:', page);
        if (!isNaN(page)) {
            changePage(page);
        }
    }
}

// Função para atualizar contadores
function updateCounters() {
    console.log('Atualizando contadores...');
    
    const favoritesCount = document.querySelector('.favorites .badge');
    const cartCount = document.querySelector('.cart .badge');
    const cartPrice = document.querySelector('.cart .price');
    
    console.log('Elementos encontrados:', {
        favoritesCount: !!favoritesCount,
        cartCount: !!cartCount,
        cartPrice: !!cartPrice
    });
    
    // Simular dados do carrinho (em uma aplicação real, viria do localStorage ou backend)
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favoritesCount) {
        favoritesCount.textContent = favorites.length;
        console.log('Contador de favoritos atualizado:', favorites.length);
    }
    
    if (cartCount) {
        cartCount.textContent = cartItems.length;
        console.log('Contador de carrinho atualizado:', cartItems.length);
    }
    
    if (cartPrice) {
        const total = cartItems.reduce((sum, item) => sum + item.price, 0);
        cartPrice.textContent = `R$${total.toFixed(2).replace('.', ',')}`;
        console.log('Preço total do carrinho atualizado:', total);
    }
}

// Função para adicionar ao carrinho
function addToCart(productId) {
    console.log('Adicionando produto ao carrinho:', productId);
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Produto não encontrado:', productId);
        return;
    }
    
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // Verificar se o produto já está no carrinho
    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        console.log('Quantidade do produto aumentada');
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.currentPrice,
            quantity: 1
        });
        console.log('Produto adicionado ao carrinho');
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCounters();
    
    // Mostrar notificação
    showNotification('Produto adicionado ao carrinho!', 'success');
}

// Função para adicionar aos favoritos
function addToFavorites(productId) {
    console.log('Adicionando produto aos favoritos:', productId);
    
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        console.log('Produto removido dos favoritos');
        showNotification('Produto removido dos favoritos!', 'info');
    } else {
        favorites.push(productId);
        console.log('Produto adicionado aos favoritos');
        showNotification('Produto adicionado aos favoritos!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateCounters();
}

// Função para mostrar notificações
function showNotification(message, type = 'info') {
    console.log('Mostrando notificação:', message, 'tipo:', type);
    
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
    const priceSliderMin = document.getElementById('price-min');
    const priceSliderMax = document.getElementById('price-max');
    const priceInputMin = document.getElementById('price-input-min');
    const priceInputMax = document.getElementById('price-input-max');
    
    if (priceSliderMin && priceSliderMax && priceInputMin && priceInputMax) {
        // Atualizar inputs quando sliders mudarem
        priceSliderMin.addEventListener('input', function() {
            priceInputMin.value = this.value;
            filterByPriceRange(parseInt(this.value), parseInt(priceSliderMax.value));
        });
        
        priceSliderMax.addEventListener('input', function() {
            priceInputMax.value = this.value;
            filterByPriceRange(parseInt(priceSliderMin.value), parseInt(this.value));
        });
        
        // Atualizar sliders quando inputs mudarem
        priceInputMin.addEventListener('input', function() {
            priceSliderMin.value = this.value;
            filterByPriceRange(parseInt(this.value), parseInt(priceSliderMax.value));
        });
        
        priceInputMax.addEventListener('input', function() {
            priceSliderMax.value = this.value;
            filterByPriceRange(parseInt(priceSliderMin.value), parseInt(this.value));
        });
    }
    
    // Funcionalidade dos links de categoria
    const categoryLinks = document.querySelectorAll('.category-link');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryData = this.getAttribute('data-category');
            const categoryLabel = this.querySelector('.category-label');
            const category = categoryLabel.textContent;
            
            // Remover classe ativa de todos os links
            categoryLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe ativa ao link clicado
            this.classList.add('active');
            
            // Filtrar produtos usando a nova função
            filterByCategoryData(categoryData, category);
        });
    });
    
    // Adicionar funcionalidade para limpar filtros
    const clearFiltersBtn = document.createElement('button');
    clearFiltersBtn.textContent = 'Limpar Filtros';
    clearFiltersBtn.className = 'clear-filters-btn';
    clearFiltersBtn.style.cssText = `
        background: var(--primary-600);
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 8px;
        cursor: pointer;
        font-family: var(--font-secondary);
        font-weight: 500;
        margin-top: 20px;
        width: 100%;
        transition: all 0.3s ease;
    `;
    
    clearFiltersBtn.addEventListener('click', function() {
        // Remover classe ativa de todos os links de categoria
        categoryLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Colapsar todos os grupos de categoria
        const categoryGroups = document.querySelectorAll('.category-group');
        categoryGroups.forEach(group => {
            group.classList.remove('expanded');
        });
        
        // Ativar "Ver todos" por padrão
        const viewAllLink = document.querySelector('[data-category="all"]');
        if (viewAllLink) {
            viewAllLink.classList.add('active');
        }
        
        // Resetar sliders de preço
        const priceSliderMin = document.getElementById('price-min');
        const priceSliderMax = document.getElementById('price-max');
        const priceInputMin = document.getElementById('price-input-min');
        const priceInputMax = document.getElementById('price-input-max');
        
        if (priceSliderMin && priceSliderMax && priceInputMin && priceInputMax) {
            priceSliderMin.value = 9;
            priceSliderMax.value = 800;
            priceInputMin.value = 9;
            priceInputMax.value = 800;
        }
        
        // Limpar campo de busca
        const searchInput = document.querySelector('.search-products input');
        if (searchInput) {
            searchInput.value = '';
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
    
    // Verificar se há parâmetro produto na URL
    checkProductParameter();
});
