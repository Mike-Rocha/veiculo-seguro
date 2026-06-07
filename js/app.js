// 1. DADOS DOS PRODUTOS
// js/app.js

const products = [
    { 
        id: 'caneca', 
        name: 'Caneca Anônimos', 
        price: 9990, 
        img: 'img/caneca.png' // Caminho para sua imagem local
    },
    { 
        id: 'bone', 
        name: 'Boné Anônimos', 
        price: 14990, 
        img: 'img/bone.png' 
    },
    { 
        id: 'camisa', 
        name: 'Camisa Anônimos', 
        price: 7990, 
        img: 'img/camisa-anonimos.png' 
    },

    { 
        id: 'camisa', 
        name: 'Outra Camisa', 
        price: 7990, 
        img: 'img/camisa.jpeg' 
    },

    { 
        id: 'camisa', 
        name: 'Camisa', 
        price: 79, 
        img: 'img/camisa.jpeg' 
    },
    
    // ... adicione os outros
];
// 2. ESTADO DA APLICAÇÃO
let cart = JSON.parse(localStorage.getItem('choque-cart')) || {};

// 3. SELETORES
const grid = document.getElementById('grid');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const toast = document.getElementById('toast');

// 4. FUNÇÕES DE UTILIDADE
const formatPrice = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v / 100);

function showToast() {
    toast.classList.replace('toast-hidden', 'toast-visible');
    setTimeout(() => toast.classList.replace('toast-visible', 'toast-hidden'), 2000);
}

// 5. RENDERIZAÇÃO
function renderProducts(list) {
    grid.innerHTML = list.map((p, index) => `
        <article class="product-card bg-zinc-900 rounded-3xl p-4 border border-white/5 hover:border-choque-yellow/50 animate-in" style="animation-delay: ${index * 0.1}s">
            <div class="relative aspect-square rounded-2xl bg-zinc-800 overflow-hidden mb-6 flex items-center justify-center p-6 cursor-pointer" onclick="openProductModal('${p.id}')">
                <img src="${p.img}" class="w-full h-full object-contain" alt="${p.name}">
            </div>
            <div class="px-2">
                <h3 class="font-bold text-lg mb-1">${p.name}</h3>
                <p class="text-choque-yellow font-black text-xl mb-4">${formatPrice(p.price)}</p>
                <button onclick="addToCart('${p.id}')" class="w-full bg-white text-black py-3 rounded-xl font-bold hover:bg-choque-yellow transition-colors flex items-center justify-center gap-2 active:scale-95">
                    Adicionar
                </button>
            </div>
        </article>
    `).join('');
}

function updateCartUI() {
    localStorage.setItem('choque-cart', JSON.stringify(cart));
    const items = Object.entries(cart);
    const totalQty = items.reduce((acc, [_, qty]) => acc + qty, 0);
    
    cartCount.textContent = totalQty;
    
    if (items.length === 0) {
        cartItemsContainer.innerHTML = `<div class="text-center py-10 text-zinc-500">Carrinho vazio</div>`;
        cartTotal.textContent = formatPrice(0);
        return;
    }

    let totalValue = 0;
    cartItemsContainer.innerHTML = items.map(([id, qty]) => {
        const p = products.find(x => x.id === id);
        totalValue += p.price * qty;
        return `
            <div class="flex gap-4 bg-zinc-900 p-4 rounded-2xl border border-white/5">
                <img src="${p.img}" class="w-16 h-16 object-contain bg-zinc-800 rounded-lg">
                <div class="flex-1">
                    <h4 class="font-bold text-sm">${p.name}</h4>
                    <div class="flex items-center justify-between mt-2">
                        <div class="flex items-center bg-zinc-800 rounded-lg px-2">
                            <button onclick="changeQty('${id}', -1)" class="p-1 hover:text-choque-yellow">-</button>
                            <span class="mx-2 text-xs">${qty}</span>
                            <button onclick="changeQty('${id}', 1)" class="p-1 hover:text-choque-yellow">+</button>
                        </div>
                        <span class="text-choque-yellow font-bold text-sm">${formatPrice(p.price * qty)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    cartTotal.textContent = formatPrice(totalValue);
}

// 6. AÇÕES
window.addToCart = (id) => {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    showToast();
};

window.changeQty = (id, delta) => {
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    updateCartUI();
};

window.openProductModal = (id) => {
    const p = products.find(x => x.id === id);
    const modal = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    
    content.innerHTML = `
        <div class="flex flex-col md:flex-row">
            <div class="md:w-1/2 bg-zinc-900 p-8 flex items-center justify-center">
                <img src="${p.img}" class="max-h-64 object-contain">
            </div>
            <div class="md:w-1/2 p-8 md:p-12">
                <h4 class="text-3xl font-black mb-2">${p.name}</h4>
                <p class="text-2xl font-bold text-choque-yellow mb-6">${formatPrice(p.price)}</p>
                <p class="text-zinc-400 mb-8">Equipamento de alta qualidade testado em condições extremas.</p>
                <button onclick="addToCart('${p.id}'); closeModal()" class="w-full py-4 rounded-2xl bg-choque-yellow text-black font-black uppercase tracking-widest">Adicionar ao Carrinho</button>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
};

window.closeModal = () => document.getElementById('modalOverlay').classList.add('hidden');

// 7. EVENT LISTENERS
document.getElementById('openCartBtn').addEventListener('click', () => document.getElementById('cartOverlay').classList.remove('hidden'));
document.getElementById('closeCartBtn').addEventListener('click', () => document.getElementById('cartOverlay').classList.add('hidden'));
document.getElementById('clearCartBtn').addEventListener('click', () => { cart = {}; updateCartUI(); });

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (Object.keys(cart).length === 0) return alert("Seu carrinho está vazio!");
    const msg = `⚡ *Novo Pedido Choque Running*%0A%0A` + 
        Object.entries(cart).map(([id, q]) => {
            const p = products.find(x => x.id === id);
            return `• ${p.name} (x${q})`;
        }).join('%0A') + `%0A%0A*Total: ${cartTotal.textContent}*`;
    window.open(`https://wa.me/5581981728010?text=${msg}`, '_blank');
});

document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', (e) => {
    if (e.target.dataset.close === 'drawer') document.getElementById('cartOverlay').classList.add('hidden');
    if (e.target.dataset.close === 'modal') closeModal();
}));

document.getElementById('searchInput').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    renderProducts(products.filter(p => p.name.toLowerCase().includes(q)));
});

// Inicialização
renderProducts(products);
updateCartUI();