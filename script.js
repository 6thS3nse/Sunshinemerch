const products = [
    {
        id: 1,
        name: 'bunny-tshirt',
        price: 28,
        image: 'images/bunny-tshirt.jpg',
        bg: '#f2ece0',
        category: 'tshirts',
        colors: ['#c8e6d0', '#f8d8de', '#fdf6de', '#e8e0f0'],
        colorNames: ['Sage', 'Blush', 'Butter', 'Lavender'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    {
        id: 2,
        name: 'cumpi-tshirt',
        price: 32,
        image: 'images/cumpi-tshirt.jpg',
        bg: '#f2ece0',
        category: 'tshirts',
        colors: ['#c8e6d0', '#f8d8de', '#fdf6de', '#e8e0f0'],
        colorNames: ['Sage', 'Blush', 'Butter', 'Lavender'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    {
        id: 3,
        name: 'Garden Tee',
        price: 30,
        image: 'images/garden-tee.jpg',
        bg: '#dff0e4',
        category: 'tshirts',
        colors: ['#c8e6d0', '#d4e8d4', '#e8f0d8'],
        colorNames: ['Sage', 'Mint', 'Fern'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    {
        id: 4,
        name: 'Mates',
        price: 36,
        image: 'images/mates-tshirt.jpg',
        bg: '#eef4fb',
        category: 'tshirts',
        colors: ['#f0f0f0', '#daeef2', '#e8e0f0', '#f8d8de'],
        colorNames: ['Cloud', 'Sky', 'Lilac', 'Petal'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    // jackets
    {
        id: 5,
        name: 'Fluffy Jacket',
        price: 68,
        image: 'images/fluffy-jacket.jpg',
        bg: '#f2ece0',
        category: 'jackets',
        colors: ['#f0f0f0', '#c8e6d0', '#f8d8de'],
        colorNames: ['Cream', 'Sage', 'Blush'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    {
        id: 6,
        name: 'Green Sweather',
        price: 85,
        image: 'images/green-sweater.jpg',
        bg: '#daeef2',
        category: 'jackets',
        colors: ['#daeef2', '#e8e0f0', '#1a1a2e'],
        colorNames: ['Sky', 'Lilac', 'Midnight'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    {
        id: 7,
        name: 'Cozy Jacket',
        price: 58,
        image: 'images/cozy-jacket.jpg',
        bg: '#f8d8de',
        category: 'jackets',
        colors: ['#f8d8de', '#c8e6d0', '#fdf6de'],
        colorNames: ['Blush', 'Sage', 'Butter'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    {
        id: 8,
        name: 'Denim Jacket',
        price: 72,
        image: 'images/denim-jacket.jpg',
        bg: '#daeef2',
        category: 'jackets',
        colors: ['#8ab4d4', '#c8d8e8', '#1a2a3a'],
        colorNames: ['Light Wash', 'Pale', 'Dark Wash'],
        sizes: ['S', 'M', 'L', 'XL'],
    },
    // pants
    {
        id: 9,
        name: 'Soft Sweatpants',
        price: 44,
        image: 'images/sweatpants.jpg',
        bg: '#e8e0f0',
        category: 'pants',
        colors: ['#e8e0f0', '#c8e6d0', '#f0f0f0'],
        colorNames: ['Lavender', 'Sage', 'Cloud'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
        id: 10,
        name: 'Linen Pants',
        price: 52,
        image: 'images/linen-pants.jpg',
        bg: '#fdf6de',
        category: 'pants',
        colors: ['#fdf6de', '#f2ece0', '#d4c8b0'],
        colorNames: ['Butter', 'Cream', 'Sand'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
        id: 11,
        name: 'Cargo Pants',
        price: 60,
        image: 'images/cargo-pants.jpg',
        bg: '#dff0e4',
        category: 'pants',
        colors: ['#8ab890', '#c8b890', '#3a3a3a'],
        colorNames: ['Olive', 'Tan', 'Charcoal'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
        id: 12,
        name: 'Wide Leg Jeans',
        price: 65,
        image: 'images/wide-jeans.jpg',
        bg: '#daeef2',
        category: 'pants',
        colors: ['#8ab4d4', '#1a2a3a', '#f0f0f0'],
        colorNames: ['Light Wash', 'Dark Wash', 'Ecru'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
    },
];

// selected state per product
const selected = {};
products.forEach(p => {
    selected[p.id] = { colorIdx: 0, size: p.sizes[1] };
});

const cart = [];

const catLabels = { all: '✦ All items', tshirts: '👕 T-Shirts', jackets: '🧥 Jackets', pants: '👖 Pants' };
let activeCategory = 'all';

function filterProducts(cat) {
    activeCategory = cat;
    document.querySelectorAll('.sidebar-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.cat === cat);
    });
    document.getElementById('sectionHeading').textContent = catLabels[cat] || cat;
    const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
    const emptyCat = document.getElementById('emptyCat');
    if (filtered.length === 0) {
        document.getElementById('productGrid').innerHTML = '';
        emptyCat.style.display = 'block';
    } else {
        emptyCat.style.display = 'none';
        renderProducts(filtered);
    }
}

function renderProducts(list = products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = list.map(p => `
        <div class="product-card" data-id="${p.id}">
            <div class="product-preview" id="preview-${p.id}" style="background:${p.bg}">
                <img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                <span class="product-img-fallback">👕</span>
            </div>
            <div class="product-body">
                <div class="product-name">${p.name}</div>
                <div class="product-price">$${p.price}</div>

                <div class="color-label">Color — <span id="colorName-${p.id}">${p.colorNames[0]}</span></div>
                <div class="color-swatches">
                    ${p.colors.map((c, i) => `
                        <div class="swatch ${i === 0 ? 'active' : ''}"
                             style="background:${c}"
                             data-product="${p.id}"
                             data-idx="${i}"
                             title="${p.colorNames[i]}"></div>
                    `).join('')}
                </div>

                <div class="size-label">Size</div>
                <div class="size-options">
                    ${p.sizes.map(s => `
                        <button class="size-btn ${s === selected[p.id].size ? 'active' : ''}"
                                data-product="${p.id}"
                                data-size="${s}">${s}</button>
                    `).join('')}
                </div>

                <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function lighten(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},0.55)`;
}

const imageLightbox = document.createElement('div');
imageLightbox.className = 'image-lightbox';
imageLightbox.innerHTML = '<div class="lightbox-frame"><div class="leaf-particles" id="leafParticles"></div><img class="lightbox-img" src="" alt=""></div>';
document.body.appendChild(imageLightbox);
const lightboxImg = imageLightbox.querySelector('.lightbox-img');
const lightboxFrame = imageLightbox.querySelector('.lightbox-frame');
const leafParticlesEl = imageLightbox.querySelector('.leaf-particles');

const LEAF_MARGIN = 280;
const MAX_LEAVES = 15;
const LEAF_SPEED = 15;
let leafContainer = null;
let leafSpawnInterval = null;
let leafWindInterval = null;

function spawnLeafAroundImage(container) {
    if (container.particles.count >= MAX_LEAVES) return;

    const w = lightboxImg.offsetWidth;
    const h = lightboxImg.offsetHeight;
    const cx = leafParticlesEl.offsetWidth / 2;
    const cy = leafParticlesEl.offsetHeight / 2;
    const halfW = w / 2;
    const halfH = h / 2;
    const side = Math.floor(Math.random() * 4);
    let x, y;

    if (side === 0) { x = cx - halfW + Math.random() * w; y = cy - halfH; }
    else if (side === 1) { x = cx - halfW + Math.random() * w; y = cy + halfH; }
    else if (side === 2) { x = cx - halfW; y = cy - halfH + Math.random() * h; }
    else { x = cx + halfW; y = cy - halfH + Math.random() * h; }

    const rx = x - cx;
    const ry = y - cy;
    const mag = Math.sqrt(rx * rx + ry * ry) || 1;
    const inwardX = -rx / mag;
    const inwardY = -ry / mag;
    const tangentX = -ry / mag;
    const tangentY = rx / mag;
    const blendX = inwardX * 0.45 + tangentX * 0.85;
    const blendY = inwardY * 0.45 + tangentY * 0.85;

    let angleDeg = Math.atan2(blendY, blendX) * (180 / Math.PI);
    if (angleDeg < 0) angleDeg += 360;

    container.particles.addParticle({ x, y }, {
        move: { angle: { value: angleDeg, offset: 18 } },
    });
}

function startLeafEffect() {
    if (typeof tsParticles === 'undefined') {
        console.warn('Leaf particle effect skipped: tsParticles did not load (check internet connection, ad-blocker, or CDN availability).');
        return;
    }
    stopLeafEffect();

    leafParticlesEl.style.width = `${lightboxImg.offsetWidth + LEAF_MARGIN * 2}px`;
    leafParticlesEl.style.height = `${lightboxImg.offsetHeight + LEAF_MARGIN * 2}px`;

    tsParticles.load({
        id: 'leafParticles',
        options: {
            fullScreen: { enable: false },
            background: { color: 'transparent' },
            detectRetina: true,
            fpsLimit: 100,
            smooth: true,
            particles: {
                number: { value: 0, limit: { value: 15, mode: 'delete' } },
                shape: {
                    type: 'text',
                    options: {
                        text: { value: ['🍃', '🍂', '🌿', '🍁'], font: 'Verdana', style: '', weight: '400', fill: true },
                    },
                },
                color: { value: '#7aba8a' },
                size: { value: { min: 9, max: 26 } },
                opacity: {
                    value: { min: 0, max: 0.8 },
                    animation: { enable: true, speed: 0.4, startValue: 'max', destroy: 'min' },
                },
                rotate: {
                    value: { min: 0, max: 360 },
                    direction: 'random',
                    animation: { enable: true, speed: 6 },
                },
                wobble: {
                    enable: true,
                    distance: 4,
                    speed: { min: -2, max: 4 },
                },
                move: {
                    enable: true,
                    speed: { min: LEAF_SPEED, max: LEAF_SPEED },
                    decay: 0,
                    direction: 'none',
                    straight: false,
                    outModes: { default: 'none' },
                },
            },
        },
    }).then(container => {
        if (!container || !imageLightbox.classList.contains('open')) return;
        leafContainer = container;
        leafSpawnInterval = setInterval(() => {
            const burst = 2 + Math.floor(Math.random() * 2); // 2-3 leaves per tick
            for (let i = 0; i < burst; i++) spawnLeafAroundImage(container);
        }, 802);
        leafWindInterval = setInterval(() => applyWindTurbulence(container), 140);
    }).catch(err => {
        console.error('Leaf particle effect failed to start:', err);
    });
}

// random wind: rotate each leaf's heading slightly every tick, then
// re-normalize so speed stays constant — only direction wanders, not pace
function applyWindTurbulence(container) {
    const particles = container?.particles?.array;
    if (!particles) return;

    particles.forEach(p => {
        const v = p.velocity;
        if (!v) return;

        const turn = (Math.random() - 0.5) * 0.3;
        const cos = Math.cos(turn);
        const sin = Math.sin(turn);
        const nx = v.x * cos - v.y * sin;
        const ny = v.x * sin + v.y * cos;

        const mag = Math.sqrt(nx * nx + ny * ny) || 1;
        v.x = (nx / mag) * LEAF_SPEED;
        v.y = (ny / mag) * LEAF_SPEED;
    });
}

function stopLeafEffect() {
    if (leafSpawnInterval) {
        clearInterval(leafSpawnInterval);
        leafSpawnInterval = null;
    }
    if (leafWindInterval) {
        clearInterval(leafWindInterval);
        leafWindInterval = null;
    }
    if (leafContainer) {
        leafContainer.destroy();
        leafContainer = null;
    }
}

lightboxImg.addEventListener('load', () => {
    if (imageLightbox.classList.contains('open')) startLeafEffect();
});

document.addEventListener('click', e => {
    if (e.target.classList.contains('product-img')) {
        lightboxImg.src = e.target.src;
        lightboxImg.alt = e.target.alt;
        imageLightbox.classList.add('open');
        return;
    }
    if (e.target === imageLightbox || e.target === lightboxImg || e.target === lightboxFrame) {
        imageLightbox.classList.remove('open');
        stopLeafEffect();
    }
});

document.addEventListener('click', e => {
    // sidebar category
    if (e.target.classList.contains('sidebar-btn')) {
        filterProducts(e.target.dataset.cat);
    }

    // color swatch
    if (e.target.classList.contains('swatch')) {
        const pid = +e.target.dataset.product;
        const idx = +e.target.dataset.idx;
        selected[pid].colorIdx = idx;
        const product = products.find(p => p.id === pid);
        document.querySelectorAll(`.swatch[data-product="${pid}"]`).forEach(s => s.classList.remove('active'));
        e.target.classList.add('active');
        document.getElementById(`preview-${pid}`).style.background = lighten(product.colors[idx]);
        document.getElementById(`colorName-${pid}`).textContent = product.colorNames[idx];
    }

    // size btn
    if (e.target.classList.contains('size-btn')) {
        const pid = +e.target.dataset.product;
        selected[pid].size = e.target.dataset.size;
        document.querySelectorAll(`.size-btn[data-product="${pid}"]`).forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
    }

    // add to cart
    if (e.target.classList.contains('add-to-cart')) {
        const pid = +e.target.dataset.id;
        const product = products.find(p => p.id === pid);
        const { colorIdx, size } = selected[pid];
        const colorName = product.colorNames[colorIdx];
        const key = `${pid}-${colorIdx}-${size}`;
        const existing = cart.find(i => i.key === key);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ key, pid, name: product.name, price: product.price, color: product.colors[colorIdx], colorName, size, qty: 1 });
        }
        updateCartUI();
        showToast(`${product.name} (${colorName}, ${size}) added to cart`);
    }

    // qty controls
    if (e.target.classList.contains('qty-btn')) {
        const key = e.target.dataset.key;
        const action = e.target.dataset.action;
        const idx = cart.findIndex(i => i.key === key);
        if (idx === -1) return;
        if (action === 'inc') cart[idx].qty++;
        if (action === 'dec') {
            cart[idx].qty--;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        updateCartUI();
    }

    // remove
    if (e.target.classList.contains('remove-btn')) {
        const key = e.target.dataset.key;
        const idx = cart.findIndex(i => i.key === key);
        if (idx !== -1) cart.splice(idx, 1);
        updateCartUI();
    }

    // open cart
    if (e.target.closest('#cartBtn')) openCart();

    // close cart
    if (e.target.id === 'closeCart' || e.target.id === 'cartOverlay') closeCart();
});

function updateCartUI() {
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + i.qty * i.price, 0);

    document.getElementById('cartBadge').textContent = totalItems;

    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');

    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        footerEl.style.display = 'none';
        return;
    }

    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-thumb" style="background:${lighten(item.color)}">${'👕'}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-meta">${item.colorName} · ${item.size}</div>
                <div class="qty-controls">
                    <button class="qty-btn" data-key="${item.key}" data-action="dec">−</button>
                    <span class="qty-num">${item.qty}</span>
                    <button class="qty-btn" data-key="${item.key}" data-action="inc">+</button>
                </div>
            </div>
            <div class="cart-item-right">
                <div class="cart-item-price">$${(item.qty * item.price).toFixed(2)}</div>
                <button class="remove-btn" data-key="${item.key}">Remove</button>
            </div>
        </div>
    `).join('');

    document.getElementById('cartTotal').textContent = `$${totalPrice.toFixed(2)}`;
    footerEl.style.display = 'block';
}

function openCart() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

let toastTimer;
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// smooth scroll for hero btn
document.addEventListener('DOMContentLoaded', () => {
    filterProducts('all');
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
        });
    });
});
