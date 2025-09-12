// JavaScript específico para a página de produto
document.addEventListener('DOMContentLoaded', function() {
    initializeProductPage();
    setupEventListeners();
    startCountdownTimer();
});

// Inicializar página de produto
function initializeProductPage() {
    // Verificar se há parâmetros na URL para carregar produto específico
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        loadProductData(productId);
    }
    
    // Inicializar funcionalidades básicas
    setupTabs();
    setupServices();
    setupAddToCart();
}

// Configurar event listeners
function setupEventListeners() {
    // Zoom da imagem
    const zoomIcon = document.querySelector('.product-visual-area__zoom-icon');
    if (zoomIcon) {
        zoomIcon.addEventListener('click', function() {
            // Simular zoom da imagem
            showNotification('Funcionalidade de zoom será implementada em breve!', 'info');
        });
    }
    
    // Botão de favoritos (se existir)
    const favoriteBtn = document.querySelector('.favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', toggleFavorite);
    }
}

// Sistema de abas
function setupTabs() {
    const tabButtons = document.querySelectorAll('.product-tabs__button');
    const tabContents = document.querySelectorAll('.product-tabs__content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            switchTab(tabName, tabButtons, tabContents);
        });
    });
}

// Trocar aba
function switchTab(tabName, tabButtons, tabContents) {
    // Remover classe ativa de todas as abas
    tabButtons.forEach(btn => btn.classList.remove('product-tabs__button--active'));
    tabContents.forEach(content => content.classList.remove('product-tabs__content--active'));
    
    // Adicionar classe ativa na aba selecionada
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(tabName);
    
    if (activeButton) activeButton.classList.add('product-tabs__button--active');
    if (activeContent) activeContent.classList.add('product-tabs__content--active');
    
    // Scroll suave para o conteúdo da aba
    if (activeContent) {
        activeContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Configurar serviços adicionais
function setupServices() {
    const serviceOptions = document.querySelectorAll('.product-info-area__service-option input[type="checkbox"]');
    
    serviceOptions.forEach(checkbox => {
        checkbox.addEventListener('change', updateTotalPrice);
    });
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
    const totalPriceElement = document.querySelector('.product-info-area__total-price');
    
    if (totalPriceElement) {
        totalPriceElement.textContent = `R$${totalPrice.toFixed(2).replace('.', ',')}`;
    }
    
    // Atualizar botão de adicionar ao carrinho
    const addToCartBtn = document.querySelector('.product-info-area__add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.innerHTML = `
            <i class="fas fa-shopping-cart"></i>
            Adicionar ao carrinho - R$${totalPrice.toFixed(2).replace('.', ',')}
        `;
    }
}

// Configurar botão adicionar ao carrinho
function setupAddToCart() {
    const addToCartBtn = document.querySelector('.product-info-area__add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', handleAddToCart);
    }
}

// Adicionar ao carrinho
function handleAddToCart() {
    const productName = document.getElementById('productTitle').textContent;
    const totalPrice = document.querySelector('.total-price').textContent;
    const selectedServices = getSelectedServices();
    
    // Criar item do carrinho
    const cartItem = {
        id: Date.now(),
        name: productName,
        price: parseFloat(totalPrice.replace('R$', '').replace(',', '.')),
        services: selectedServices,
        timestamp: new Date().toISOString()
    };
    
    // Adicionar ao localStorage
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    cartItems.push(cartItem);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    // Atualizar contador do carrinho
    updateCartCounter();
    
    // Mostrar notificação de sucesso
    showNotification('Produto adicionado ao carrinho com sucesso!', 'success');
    
    // Resetar seleções
    resetServiceSelections();
}

// Obter serviços selecionados
function getSelectedServices() {
    const selectedServices = [];
    const serviceOptions = document.querySelectorAll('.product-info-area__service-option input[type="checkbox"]:checked');
    
    serviceOptions.forEach(checkbox => {
        const serviceName = checkbox.closest('.product-info-area__service-option').querySelector('.product-info-area__service-name').textContent;
        const servicePrice = parseFloat(checkbox.value);
        selectedServices.push({ name: serviceName, price: servicePrice });
    });
    
    return selectedServices;
}

// Resetar seleções de serviços
function resetServiceSelections() {
    const serviceOptions = document.querySelectorAll('.service-option input[type="checkbox"]');
    serviceOptions.forEach(checkbox => {
        checkbox.checked = false;
    });
    updateTotalPrice();
}

// Atualizar contador do carrinho
function updateCartCounter() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const cartBadge = document.querySelector('.cart .badge');
    
    if (cartBadge) {
        cartBadge.textContent = cartItems.length;
    }
}

// Iniciar timer de contagem regressiva
function startCountdownTimer() {
    const timerElements = {
        days: document.querySelector('.timer-value:nth-child(1)'),
        hours: document.querySelector('.timer-value:nth-child(3)'),
        minutes: document.querySelector('.timer-value:nth-child(5)'),
        seconds: document.querySelector('.timer-value:nth-child(7)')
    };
    
    // Definir tempo final (3 horas a partir de agora)
    const endTime = new Date().getTime() + (3 * 60 * 60 * 1000); // 3 horas
    
    function updateTimer() {
        const now = new Date().getTime();
        const timeLeft = endTime - now;
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            if (timerElements.days) timerElements.days.textContent = days.toString().padStart(2, '0');
            if (timerElements.hours) timerElements.hours.textContent = hours.toString().padStart(2, '0');
            if (timerElements.minutes) timerElements.minutes.textContent = minutes.toString().padStart(2, '0');
            if (timerElements.seconds) timerElements.seconds.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Timer expirado
            if (timerElements.days) timerElements.days.textContent = '00';
            if (timerElements.hours) timerElements.hours.textContent = '00';
            if (timerElements.minutes) timerElements.minutes.textContent = '00';
            if (timerElements.seconds) timerElements.seconds.textContent = '00';
        }
    }
    
    // Atualizar timer a cada segundo
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Carregar dados do produto
function loadProductData(productId) {
    // Dados dos produtos (mesmo array do script.js)
    const products = [
        {
            id: 1,
            name: "Pack do Web Design + de 2900 sites + Elementor PRO",
            categories: ["Addons para Elementor", "Crocoblock", "Elementor Pro", "Page Builder", "Plugins"],
            rating: 4.97,
            sales: 15141,
            currentPrice: 29.90,
            originalPrice: 89.90,
            description: "Recursos Personalizados para Mais Engajamento e Conversão",
            detailedDescription: "O Elementor Pro é o plugin de criação de páginas mais avançado e intuitivo do WordPress. Com ele, você pode criar sites profissionais sem conhecimento de código, usando apenas o mouse. Inclui mais de 100 widgets profissionais, temas completos, formulários avançados, popups, animações e muito mais."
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
            detailedDescription: "O Pacote Yoast é a combinação perfeita de SEO e Performance para seu WordPress. Inclui o Yoast SEO Premium para otimização completa de mecanismos de busca e o WP Rocket Pro para máxima velocidade."
        },
        {
            id: 3,
            name: "WooCommerce",
            categories: ["eCommerce", "Plugins", "WooCommerce"],
            rating: 4.8,
            sales: 8920,
            currentPrice: 49.90,
            originalPrice: 99.90,
            description: "Sistema completo de e-commerce para WordPress",
            detailedDescription: "Transforme seu WordPress em uma loja online completa com WooCommerce. Inclui gestão de produtos, carrinho de compras, pagamentos, envios e muito mais."
        }
    ];
    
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
        
        // Atualizar descrição se existir
        updateProductDescription(product);
    } else {
        // Produto não encontrado, usar dados padrão
        console.warn('Produto não encontrado, usando dados padrão');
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

// Atualizar descrição do produto
function updateProductDescription(product) {
    const descriptionContent = document.querySelector('.description-content');
    if (descriptionContent && product.detailedDescription) {
        // Atualizar o primeiro parágrafo com a descrição detalhada
        const firstParagraph = descriptionContent.querySelector('p');
        if (firstParagraph) {
            firstParagraph.textContent = product.detailedDescription;
        }
    }
}

// Toggle favoritos
function toggleFavorite() {
    const productName = document.getElementById('productTitle').textContent;
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.includes(productName)) {
        favorites = favorites.filter(name => name !== productName);
        showNotification('Produto removido dos favoritos!', 'info');
    } else {
        favorites.push(productName);
        showNotification('Produto adicionado aos favoritos!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCounter();
}

// Atualizar contador de favoritos
function updateFavoritesCounter() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const favoritesBadge = document.querySelector('.favorites .badge');
    
    if (favoritesBadge) {
        favoritesBadge.textContent = favorites.length;
    }
}

// Mostrar notificação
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
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        font-family: 'Roboto', sans-serif;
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
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Inicializar contadores ao carregar a página
function initializeCounters() {
    updateCartCounter();
    updateFavoritesCounter();
}

// Executar inicialização dos contadores
document.addEventListener('DOMContentLoaded', initializeCounters);
