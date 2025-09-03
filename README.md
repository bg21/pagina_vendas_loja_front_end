# 🚀 Loja Digital - Clone do Mercado Online Digital

Um site de e-commerce completo e responsivo, criado com HTML, CSS e JavaScript puro, baseado no design do Mercado Online Digital.

## ✨ Características

- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Interface Moderna**: Design limpo e profissional inspirado no site original
- **Funcionalidades Completas**: Sistema de produtos, filtros, busca e navegação
- **Sem Backend**: Funciona completamente no frontend com localStorage
- **Integração Hotmart**: Preparado para checkout externo

## 🎯 Funcionalidades Principais

### 🏠 Página Principal (index.html)
- **Grid de Produtos**: Exibição em cards com informações completas
- **Sistema de Filtros**: Por categoria, preço e busca
- **Paginação**: Navegação entre páginas de produtos
- **Sidebar**: Categorias, filtros de preço e comentários recentes
- **Header Completo**: Logo, busca, carrinho e navegação

### 📱 Página de Produto (produto.html)
- **Visualização Detalhada**: Hero section com informações do produto
- **Sistema de Abas**: Descrição detalhada, avaliações e recursos
- **Descrições Completas**: Textos profissionais e informativos
- **Produtos Relacionados**: Sugestões inteligentes de produtos similares
- **Informações Completas**: Preços, vendas, avaliações e metadados

### 🛠️ Funcionalidades JavaScript
- **Gestão de Estado**: Filtros, paginação e navegação
- **Sistema de Carrinho**: Adicionar/remover produtos
- **Favoritos**: Lista de produtos favoritos
- **Notificações**: Sistema de alertas visuais
- **LocalStorage**: Persistência de dados no navegador
- **Carregamento Dinâmico**: Produtos carregam sem recarregar a página
- **Navegação SPA**: URLs amigáveis e histórico do navegador funcional

## 🚀 Como Usar

### 1. Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]

# Navegue para a pasta
cd loja

# Abra o arquivo index.html no navegador
# Ou use um servidor local
```

**Nota:** O projeto está organizado com arquivos CSS na pasta `css/` e JavaScript na pasta `js/` para melhor estruturação.

### 2. Estrutura de Arquivos
```
loja/
├── css/
│   └── styles.css          # Estilos CSS completos
├── js/
│   ├── script.js           # JavaScript da página principal
│   └── produto-detalhes.js # JavaScript da página de produto
├── index.html              # Página principal da loja
├── produto.html            # Página de produto individual
└── README.md               # Este arquivo
```

### 3. Navegação
- **Página Principal**: Lista todos os produtos com filtros
- **Página de Produto**: Clique em qualquer produto para ver detalhes (carregamento dinâmico)
- **Voltar à Loja**: Use o botão "Voltar à Loja" ou o botão voltar do navegador
- **URLs Amigáveis**: Cada produto tem sua própria URL (ex: `?produto=1`)

## 🎨 Personalização

### Cores e Estilos
O site usa um sistema de cores consistente:
- **Azul Principal**: #1e3c72 (header e elementos principais)
- **Azul Claro**: #4fc3f7 (destaques e ícones)
- **Roxo**: #667eea (banners e gradientes)
- **Vermelho**: #f44336 (botões de ação e badges)

### Adicionar Novos Produtos
Para adicionar novos produtos, edite o array `products` no arquivo `script.js`:

```javascript
const products = [
    {
        id: 13,
        name: "Novo Produto",
        categories: ["Categoria 1", "Categoria 2"],
        rating: 4.8,
        sales: 1000,
        currentPrice: 29.99,
        originalPrice: 39.99,
        description: "Descrição resumida do produto",
        image: "novo-produto",
        detailedDescription: "Descrição completa e detalhada do produto com todas as informações importantes para o cliente.",
        features: [
            "Recurso 1",
            "Recurso 2",
            "Recurso 3"
        ],
        relatedProducts: [1, 2, 3] // IDs dos produtos relacionados
    }
    // ... outros produtos
];
```

### Modificar Categorias
Edite a lista de categorias no HTML e JavaScript para personalizar as opções de filtro.

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px  
- **Mobile**: < 768px

## 🔧 Funcionalidades Técnicas

### Sistema de Filtros
- **Busca por texto**: Filtra por nome, descrição ou categoria
- **Filtro por categoria**: Clique nas categorias da sidebar
- **Filtro por preço**: Slider para definir preço máximo
- **Ordenação**: Por vendas, avaliação, preço ou nome

### Sistema de Paginação
- **Navegação inteligente**: Mostra páginas relevantes
- **Controles**: Botões anterior/próximo
- **Números de página**: Com elipses para muitas páginas

### Gestão de Estado
- **LocalStorage**: Salva carrinho e favoritos
- **Filtros ativos**: Mantém estado entre navegações
- **Preferências**: Lembra escolhas do usuário
- **Histórico de Navegação**: Botões voltar/avançar funcionam perfeitamente
- **Estado da Página**: Mantém posição e filtros ativos

## 🚀 Integração com Hotmart

Para integrar com o checkout da Hotmart:

1. **Substitua o botão "Adicionar ao carrinho"** por um link para a Hotmart
2. **Use o sistema de localStorage** para passar informações do produto
3. **Implemente webhooks** para sincronização de status

Exemplo de integração:
```javascript
function redirectToHotmart(productId) {
    const product = products.find(p => p.id === productId);
    const hotmartUrl = `https://pay.hotmart.com/[SEU_ID]?prod=${productId}&name=${encodeURIComponent(product.name)}`;
    window.location.href = hotmartUrl;
}
```

## 🎯 Melhorias Futuras

- [ ] Sistema de avaliações e comentários
- [ ] Filtros avançados (múltiplas categorias)
- [ ] Sistema de cupons e descontos
- [ ] Histórico de visualizações
- [ ] Comparador de produtos
- [ ] Sistema de notificações push
- [ ] Integração com APIs externas

## 🐛 Solução de Problemas

### Produtos não aparecem
- Verifique se o arquivo `script.js` está sendo carregado
- Confirme se o elemento `#productsGrid` existe no HTML

### Estilos não aplicam
- Verifique se o arquivo `css/styles.css` está sendo carregado
- Confirme se o Font Awesome está funcionando

### JavaScript não funciona
- Abra o console do navegador (F12) para ver erros
- Verifique se os arquivos JavaScript estão na pasta `js/`
- Confirme se os caminhos nos arquivos HTML estão corretos

## 📄 Licença

Este projeto é para fins educacionais e de demonstração. O design é inspirado no Mercado Online Digital.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests
- Compartilhar feedback

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Verifique a documentação
- Teste em diferentes navegadores

---

**Desenvolvido com ❤️ usando HTML, CSS e JavaScript puro**
