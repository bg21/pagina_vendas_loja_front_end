// Dados do produto Slider Revolution (exemplo)
const productData = {
    id: 'slider-revolution',
    name: 'Slider Revolution',
    version: '6.7.37',
    currentPrice: 44.99,
    originalPrice: 60.00,
    sales: 745,
    rating: 5.0,
    reviews: 1,
    lastUpdate: 'August 29, 2025',
    launchDate: 'setembro 11, 2023',
    categories: ['CodeCanyon', 'Page Builder', 'Plugins'],
    tags: ['Conteúdo dinâmico', 'Creative', 'Drag and drop', 'Page Builder', 'Revolution Slider', 'Site', 'Slider', 'Visual'],
    description: `
        O Slider Revolution é um plugin que faz muito sucesso. Ele é extremamente interativo e cria designs muito bonitos. 
        Além disso, ele é fácil de usar. Tudo isso faz com que pages muito bonitas e diferentes sejam criadas, sendo 
        possível colocar muita informação em um espaço menor. Assim, ele deixa muitos outros plugins para trás.
        
        O Slider Revolution 6 é uma nova forma de criar conteúdo rico e dinâmico para seus sites. Com o editor visual, 
        você pode criar sliders, carrosséis, headers hero, módulos de conteúdo, sites completos, soluções dinâmicas e 
        efeitos especiais com add-ons, tudo isso sem experiência em codificação. Mais de 200 templates estão incluídos. 
        Facilmente personalizado.
    `,
    features: [
        {
            title: 'Construa qualquer coisa visualmente',
            description: 'O Slider Revolution dá aos designers a liberdade de criar qualquer coisa. Ele suporta vídeos e feeds de redes sociais, permite criar camadas de slide e controlar seu timing. Com essa liberdade e recursos, os designers podem construir qualquer conteúdo visual e criar sites que superem as expectativas dos clientes.'
        },
        {
            title: 'Designer de nível profissional',
            description: 'Os recursos do plugin permitem designs de slide de nível profissional, garantindo visuais únicos e bem feitos. Um poderoso editor visual com ferramentas para criar qualquer coisa que você imagine, enfatizando sua facilidade de uso, intuitividade, agilidade e centenas de opções. O Slider Revolution mantém a agilidade e responsividade do site, garantindo uma experiência consistente e boa em dispositivos móveis (celular, tablet) e desktop.'
        },
        {
            title: 'Efeitos de animação',
            description: 'Quanto mais interativos são os slides, mais eles chamam nossa atenção e despertam curiosidade. Com o Slider Revolution, além do design incrível e profissional, vídeos e mídias que ele possibilita incluir, o site do seu cliente poderá ter slides com animações.'
        }
    ],
    additionalServices: [
        { name: 'Tradução do Plugin', price: 49.90, description: 'Tradução completa do plugin para português brasileiro' },
        { name: 'Instalação do Plugin', price: 59.90, description: 'Instalação e configuração inicial do plugin' },
        { name: 'Consultoria Técnica', price: 397.90, description: 'Sessão de consultoria técnica personalizada' }
    ],
    relatedProducts: [
        {
            id: 'dokan',
            name: 'Tema DOKAN + DOKAN Pro (Pack completo)',
            categories: ['Afiliados', 'Dropshipping', 'eCommerce'],
            sales: 429,
            currentPrice: 44.99,
            originalPrice: 65.00,
            rating: 5.0,
            image: 'dokan'
        },
        {
            id: 'wcfm',
            name: 'WCFM - Wocommerce Frontend Manager Ultimate (Pack Completo)',
            categories: ['Afiliados', 'Dropshipping', 'Todos os itens'],
            sales: 291,
            currentPrice: 44.99,
            originalPrice: 55.00,
            rating: 5.0,
            image: 'wcfm'
        },
        {
            id: 'wp-mail-smtp',
            name: 'WP Mail SMTP PRO - v4.6.0',
            categories: ['Todos os itens', 'Plugins', 'Email (SMTP)'],
            sales: 403,
            currentPrice: 44.99,
            originalPrice: 60.00,
            rating: 5.0,
            image: 'wp-mail'
        },
        {
            id: 'jetwoobuilder',
            name: 'Crocoblock - JetWooBuilder - v2.2.0',
            categories: ['Crocoblock', 'Elementor Pro', 'Todos os itens'],
            sales: 30,
            currentPrice: 39.99,
            originalPrice: null,
            rating: 4.5,
            image: 'jetwoo'
        }
    ]
};

// Estado da aplicação
let selectedServices = [];
let quantity = 1;
let currentTab = 'description';

// Elementos DOM
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const quantityInput = document.getElementById('quantity');
const addToCartBtn = document.querySelector('.add-to-cart-btn');
const demoBtn = document.querySelector('.demo-btn');
const serviceOptions = document.querySelectorAll('.service-option input[type="checkbox"]');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeProductPage();
    setupEventListeners();
    updateProductInfo();
});

function initializeProductPage() {
    // Verificar se há parâmetros na URL para carregar produto específico
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const productName = urlParams.get('name');
    
    if (productId && productName) {
        // Aqui você poderia carregar dados específicos do produto
        // Por enquanto, vamos usar os dados padrão
        console.log(`Carregando produto: ${productName} (ID: ${productId})`);
    }
    
    // Atualizar contadores se disponível
    if (window.productUtils && window.productUtils.updateCounters) {
        window.productUtils.updateCounters();
    }
}

function setupEventListeners() {
    // Sistema de abas
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    // Controle de quantidade
    if (quantityInput) {
        quantityInput.addEventListener('change', (e) => {
            quantity = parseInt(e.target.value) || 1;
            if (quantity < 1) {
                quantity = 1;
                e.target.value = 1;
            }
        });
    }
    
    // Botão adicionar ao carrinho
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', handleAddToCart);
    }
    
    // Botão demonstração
    if (demoBtn) {
        demoBtn.addEventListener('click', handleDemo);
    }
    
    // Serviços adicionais
    serviceOptions.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const serviceName = e.target.closest('.service-option').querySelector('.service-name').textContent;
            const servicePrice = parseFloat(e.target.closest('.service-option').querySelector('.service-price').textContent.replace('R$', '').replace(',', '.'));
            
            if (e.target.checked) {
                selectedServices.push({ name: serviceName, price: servicePrice });
            } else {
                selectedServices = selectedServices.filter(service => service.name !== serviceName);
            }
            
            updateTotalPrice();
        });
    });
    

}

function switchTab(tabName) {
    // Remover classe ativa de todas as abas
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Adicionar classe ativa na aba selecionada
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(tabName);
    
    if (activeButton) activeButton.classList.add('active');
    if (activeContent) activeContent.classList.add('active');
    
    currentTab = tabName;
    
    // Scroll suave para o conteúdo da aba
    if (activeContent) {
        activeContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function handleAddToCart() {
    // Calcular preço total incluindo serviços
    const basePrice = productData.currentPrice * quantity;
    const servicesPrice = selectedServices.reduce((total, service) => total + service.price, 0);
    const totalPrice = basePrice + servicesPrice;
    
    // Criar item do carrinho
    const cartItem = {
        id: productData.id,
        name: productData.name,
        basePrice: productData.currentPrice,
        quantity: quantity,
        services: selectedServices,
        totalPrice: totalPrice,
        timestamp: new Date().toISOString()
    };
    
    // Adicionar ao localStorage
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    cartItems.push(cartItem);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    // Atualizar contadores
    if (window.productUtils && window.productUtils.updateCounters) {
        window.productUtils.updateCounters();
    }
    
    // Mostrar notificação
    showNotification('Produto adicionado ao carrinho!', 'success');
    
    // Resetar seleções
    selectedServices = [];
    quantity = 1;
    if (quantityInput) quantityInput.value = 1;
    serviceOptions.forEach(checkbox => checkbox.checked = false);
    updateTotalPrice();
}

function handleDemo() {
    // Abrir demonstração em nova aba
    const demoUrl = 'https://www.sliderrevolution.com/demo/';
    window.open(demoUrl, '_blank');
    
    // Mostrar notificação
    showNotification('Abrindo demonstração em nova aba...', 'info');
}

function updateTotalPrice() {
    const basePrice = productData.currentPrice * quantity;
    const servicesPrice = selectedServices.reduce((total, service) => total + service.price, 0);
    const totalPrice = basePrice + servicesPrice;
    
    // Atualizar preço total se houver elemento para isso
    const totalPriceElement = document.querySelector('.total-price');
    if (totalPriceElement) {
        totalPriceElement.textContent = `R$${totalPrice.toFixed(2).replace('.', ',')}`;
    }
    
    // Atualizar botão de adicionar ao carrinho
    if (addToCartBtn) {
        addToCartBtn.innerHTML = `
            <i class="fas fa-shopping-cart"></i>
            Adicionar ao carrinho - R$${totalPrice.toFixed(2).replace('.', ',')}
        `;
    }
}

function updateProductInfo() {
    // Atualizar informações do produto na página
    const productName = document.querySelector('.product-banner h1');
    if (productName) {
        productName.textContent = `${productData.name} - Crie Conteúdos Dinâmicos Para seus Sites – v${productData.version}`;
    }
    
    // Atualizar preços
    const currentPriceElement = document.querySelector('.current-price');
    const originalPriceElement = document.querySelector('.original-price');
    
    if (currentPriceElement) {
        currentPriceElement.textContent = `R$${productData.currentPrice.toFixed(2).replace('.', ',')}`;
    }
    
    if (originalPriceElement) {
        originalPriceElement.textContent = `R$${productData.originalPrice.toFixed(2).replace('.', ',')}`;
    }
    
    // Atualizar vendas
    const salesElement = document.querySelector('.meta-item:first-child span');
    if (salesElement) {
        salesElement.textContent = `${productData.sales} Vendas`;
    }
    
    // Atualizar avaliação
    const ratingElement = document.querySelector('.meta-item:nth-child(2) span');
    if (ratingElement) {
        ratingElement.textContent = `${productData.rating}/5 com base na revisão de ${productData.reviews}`;
    }
    
    // Atualizar datas
    const updateElement = document.querySelector('.meta-item:nth-child(3) span');
    const launchElement = document.querySelector('.meta-item:nth-child(4) span');
    
    if (updateElement) {
        updateElement.textContent = `Última atualização ${productData.lastUpdate}`;
    }
    
    if (launchElement) {
        launchElement.textContent = `Lançado ${productData.launchDate}`;
    }
    
    // Atualizar categorias e tags
    const categoriesElement = document.querySelector('.meta-item:nth-child(5)');
    const tagsElement = document.querySelector('.meta-item:nth-child(6)');
    
    if (categoriesElement) {
        categoriesElement.innerHTML = `<strong>Categorias:</strong> ${productData.categories.join(', ')}`;
    }
    
    if (tagsElement) {
        tagsElement.innerHTML = `<strong>Tag:</strong> ${productData.tags.join(', ')}`;
    }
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

// Função para navegar para produto relacionado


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

// Função para navegar para produto relacionado
function navigateToRelatedProduct(productId) {
    // Aqui você pode implementar a navegação para a página do produto relacionado
    // Por enquanto, vamos mostrar uma notificação
    showNotification(`Navegando para ${productId}...`, 'info');
    
    // Em uma implementação real, você redirecionaria para a página do produto
    // window.location.href = `produto.html?id=${productId}`;
}

// Função para adicionar aos favoritos
function addToFavorites() {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.includes(productData.id)) {
        favorites = favorites.filter(id => id !== productData.id);
        showNotification('Produto removido dos favoritos!', 'info');
    } else {
        favorites.push(productData.id);
        showNotification('Produto adicionado aos favoritos!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Atualizar contadores se disponível
    if (window.productUtils && window.productUtils.updateCounters) {
        window.productUtils.updateCounters();
    }
}

// Função para compartilhar produto
function shareProduct() {
    if (navigator.share) {
        navigator.share({
            title: productData.name,
            text: `Confira ${productData.name} - ${productData.description}`,
            url: window.location.href
        });
    } else {
        // Fallback para navegadores que não suportam Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copiado para a área de transferência!', 'success');
        });
    }
}

// Função para notificar sobre atualizações
function notifyUpdates() {
    const email = prompt('Digite seu e-mail para ser notificado sobre atualizações:');
    if (email && email.includes('@')) {
        // Aqui você implementaria a lógica para salvar o e-mail
        showNotification('E-mail registrado com sucesso!', 'success');
    } else if (email !== null) {
        showNotification('E-mail inválido!', 'error');
    }
}

// Adicionar eventos globais
document.addEventListener('click', function(e) {
    // Botão de favoritos
    if (e.target.closest('.favorite-btn')) {
        e.preventDefault();
        addToFavorites();
    }
    
    // Botão de compartilhar
    if (e.target.closest('.share-btn')) {
        e.preventDefault();
        shareProduct();
    }
    
    // Botão de notificação
    if (e.target.closest('.notification-btn')) {
        e.preventDefault();
        notifyUpdates();
    }
});

// Função para scroll suave para seções
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Função para atualizar preço em tempo real
function updatePriceInRealTime() {
    const basePrice = productData.currentPrice;
    const servicesPrice = selectedServices.reduce((total, service) => total + service.price, 0);
    const totalPrice = (basePrice + servicesPrice) * quantity;
    
    // Atualizar preço total se houver elemento para isso
    const totalPriceElement = document.querySelector('.total-price');
    if (totalPriceElement) {
        totalPriceElement.textContent = `R$${totalPrice.toFixed(2).replace('.', ',')}`;
    }
}

// Observar mudanças na quantidade e serviços para atualizar preço
if (quantityInput) {
    quantityInput.addEventListener('input', updatePriceInRealTime);
}

serviceOptions.forEach(checkbox => {
    checkbox.addEventListener('change', updatePriceInRealTime);
});

// Função para inicializar tooltips
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = e.target.getAttribute('title');
    
    tooltip.style.cssText = `
        position: absolute;
        background: #333;
        color: white;
        padding: 8px 12px;
        border-radius: 5px;
        font-size: 0.8rem;
        z-index: 10000;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(tooltip);
    
    // Posicionar tooltip
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    e.target.tooltip = tooltip;
}

function hideTooltip(e) {
    if (e.target.tooltip) {
        document.body.removeChild(e.target.tooltip);
        e.target.tooltip = null;
    }
}

// Inicializar tooltips quando a página carregar
document.addEventListener('DOMContentLoaded', initializeTooltips);

// Função para salvar preferências do usuário
function saveUserPreferences() {
    const preferences = {
        selectedServices: selectedServices,
        quantity: quantity,
        lastViewed: new Date().toISOString()
    };
    
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

// Função para carregar preferências do usuário
function loadUserPreferences() {
    const preferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');
    
    if (preferences.selectedServices) {
        selectedServices = preferences.selectedServices;
        // Marcar checkboxes correspondentes
        serviceOptions.forEach(checkbox => {
            const serviceName = checkbox.closest('.service-option').querySelector('.service-name').textContent;
            checkbox.checked = selectedServices.some(service => service.name === serviceName);
        });
    }
    
    if (preferences.quantity) {
        quantity = preferences.quantity;
        if (quantityInput) quantityInput.value = quantity;
    }
    
    updateTotalPrice();
}

// Carregar preferências ao inicializar
document.addEventListener('DOMContentLoaded', loadUserPreferences);

// Salvar preferências antes de sair da página
window.addEventListener('beforeunload', saveUserPreferences);
