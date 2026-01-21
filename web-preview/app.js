// 页面切换
const tabItems = document.querySelectorAll('.tab-item');
const pages = document.querySelectorAll('.page');

tabItems.forEach(item => {
    item.addEventListener('click', () => {
        // 移除所有active类
        tabItems.forEach(t => t.classList.remove('active'));
        pages.forEach(p => p.style.display = 'none');

        // 添加active类到当前点击的tab
        item.classList.add('active');

        // 显示对应的页面
        const pageId = item.dataset.page;
        document.getElementById(pageId).style.display = 'block';

        // 如果是购物车页面，更新结算信息
        if (pageId === 'cartPage') {
            updateCheckoutInfo();
        } else {
            document.querySelector('.checkout-bar').style.display = 'none';
        }
    });
});

// ==================== 购物车相关逻辑 ====================

// 商品数据
let cartItems = [
    {
        id: 1,
        name: '红富士苹果',
        spec: '500g / 箱装',
        image: '🍎',
        price: 15.9,
        originalPrice: 19.9,
        quantity: 2,
        discount: 4.0,
        selected: false,
        isFavorite: false
    },
    {
        id: 2,
        name: '草莓',
        spec: '1盒 / 约500g',
        image: '🍓',
        price: 29.9,
        originalPrice: 37.9,
        quantity: 1,
        discount: 8.0,
        selected: false,
        isFavorite: true
    },
    {
        id: 3,
        name: '进口香蕉',
        spec: '500g',
        image: '🍌',
        price: 9.9,
        originalPrice: 12.9,
        quantity: 1,
        discount: 3.0,
        selected: false,
        isFavorite: false
    }
];

let currentTab = 'all'; // all 或 favorite
let isAllSelected = false;

// 购物车分类切换
const cartTabs = document.querySelectorAll('.cart-tab');
cartTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        cartTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        currentTab = this.dataset.tab;
        renderCartList();
        updateCheckoutInfo();
    });
});

// 渲染购物车列表
function renderCartList() {
    const cartList = document.querySelector('.cart-list');
    const filteredItems = currentTab === 'all' 
        ? cartItems 
        : cartItems.filter(item => item.isFavorite);
    
    cartList.innerHTML = filteredItems.map(item => `
        <div class="cart-item" data-item="${item.id}">
            <div class="checkbox ${item.selected ? 'selected' : ''}" onclick="toggleSelect(${item.id})">
                <span class="check-mark">✓</span>
            </div>
            <div class="cart-goods-image">${item.image}</div>
            <div class="cart-goods-info">
                <div class="cart-goods-name">${item.name}</div>
                <div class="cart-goods-spec">${item.spec}</div>
                <div class="cart-goods-price-row">
                    <div class="cart-goods-price">
                        <span class="price-symbol">¥</span>
                        <span class="price-value">${item.price}</span>
                        <span class="price-original">¥${item.originalPrice}</span>
                    </div>
                    <div class="quantity-control">
                        <button class="qty-btn minus" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span class="qty">${item.quantity}</span>
                        <button class="qty-btn plus" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-goods-discount">优惠 ¥${item.discount.toFixed(1)}</div>
            </div>
        </div>
    `).join('');
    
    // 更新全选状态
    updateSelectAll();
    updateCheckoutInfo();
}

// 切换单选
function toggleSelect(itemId) {
    const item = cartItems.find(i => i.id === itemId);
    if (item) {
        item.selected = !item.selected;
        renderCartList();
    }
}

// 切换全选
document.getElementById('selectAll').addEventListener('click', function() {
    isAllSelected = !isAllSelected;
    cartItems.forEach(item => {
        item.selected = isAllSelected;
    });
    renderCartList();
});

// 更新全选状态
function updateSelectAll() {
    const selectAll = document.getElementById('selectAll');
    const filteredItems = currentTab === 'all' 
        ? cartItems 
        : cartItems.filter(item => item.isFavorite);
    const allSelected = filteredItems.length > 0 && filteredItems.every(item => item.selected);
    selectAll.classList.toggle('selected', allSelected);
    isAllSelected = allSelected;
}

// 修改数量
function changeQuantity(itemId, delta) {
    const item = cartItems.find(i => i.id === itemId);
    if (item) {
        const newQuantity = item.quantity + delta;
        if (newQuantity >= 1 && newQuantity <= 99) {
            item.quantity = newQuantity;
            renderCartList();
        }
    }
}

// 更新结算信息
function updateCheckoutInfo() {
    const filteredItems = currentTab === 'all' 
        ? cartItems 
        : cartItems.filter(item => item.isFavorite);
    
    const selectedItems = filteredItems.filter(item => item.selected);
    
    // 计算总数
    const totalQuantity = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const originalTotal = selectedItems.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0);
    const totalDiscount = selectedItems.reduce((sum, item) => sum + (item.discount * item.quantity), 0);
    
    // 更新显示
    document.getElementById('totalPrice').textContent = totalPrice.toFixed(2);
    document.getElementById('originalPrice').textContent = `¥${originalTotal.toFixed(2)}`;
    
    // 更新优惠金额和商品数量
    const checkoutRows = document.querySelector('.checkout-info');
    if (selectedItems.length > 0) {
        // 优惠金额
        let discountRow = checkoutRows.querySelector('.checkout-row .checkout-value.discount');
        if (!discountRow) {
            const quantityRow = checkoutRows.querySelector('.checkout-row .checkout-quantity');
            const discountRow = document.createElement('div');
            discountRow.className = 'checkout-row';
            discountRow.innerHTML = `
                <span class="checkout-label">优惠</span>
                <span class="checkout-value discount">-¥${totalDiscount.toFixed(2)}</span>
            `;
            checkoutRows.insertBefore(discountRow, quantityRow);
        } else {
            discountRow.textContent = `-¥${totalDiscount.toFixed(2)}`;
        }
        
        // 更新商品数量
        const quantityEl = checkoutRows.querySelector('.checkout-quantity');
        quantityEl.textContent = `共${totalQuantity}件`;
        
        // 显示结算栏
        document.querySelector('.checkout-bar').style.display = 'flex';
    } else {
        // 隐藏优惠金额
        const discountRow = checkoutRows.querySelector('.checkout-row .checkout-value.discount');
        if (discountRow && discountRow.parentElement) {
            discountRow.parentElement.style.display = 'none';
        }
        
        // 更新商品数量
        const quantityEl = checkoutRows.querySelector('.checkout-quantity');
        if (quantityEl) {
            quantityEl.textContent = `共${totalQuantity}件`;
        }
        
        // 隐藏结算栏
        document.querySelector('.checkout-bar').style.display = selectedItems.length > 0 ? 'flex' : 'none';
    }
}

// 清空购物车
document.querySelector('.clear-btn').addEventListener('click', () => {
    if (confirm('确定要清空购物车吗？')) {
        cartItems = [];
        renderCartList();
    }
});

// 结算按钮
document.querySelector('.checkout-btn').addEventListener('click', () => {
    showToast('进入结算页面');
});

// ==================== 其他页面逻辑 ====================

// Banner轮播
const bannerSlides = document.querySelectorAll('.banner-slide');
let currentSlide = 0;

function updateBanner() {
    bannerSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    currentSlide = (currentSlide + 1) % bannerSlides.length;
}

setInterval(updateBanner, 3000);

// 分类标签切换（首页）
const categoryTabs = document.querySelectorAll('.category-tab-item');
categoryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        categoryTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// 分类菜单切换（商品列表页）
const categoryMenuItems = document.querySelectorAll('.category-menu .category-item');
categoryMenuItems.forEach(item => {
    item.addEventListener('click', function() {
        categoryMenuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// 筛选标签切换
const filterItems = document.querySelectorAll('.filter-item');
filterItems.forEach(item => {
    item.addEventListener('click', function() {
        filterItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// 添加到购物车动画
document.querySelectorAll('.card-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// 特惠商品卡片点击
document.querySelectorAll('.special-offer-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (!e.target.closest('.card-btn')) {
            console.log('查看商品详情');
        }
    });
});

// 商家卡片点击
document.querySelectorAll('.merchant-card').forEach(card => {
    card.addEventListener('click', function() {
        console.log('进入商家详情');
    });
});

// 搜索栏点击
document.querySelector('.search-input-wrapper').addEventListener('click', () => {
    showToast('进入搜索页面');
});

// 查看更多
document.querySelectorAll('.view-more').forEach(item => {
    item.addEventListener('click', () => {
        showToast('查看更多特惠商品');
    });
});

// 菜单项点击
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
        showToast('进入相应页面');
    });
});

// 活动Banner点击
document.querySelectorAll('.activity-item').forEach(item => {
    item.addEventListener('click', () => {
        showToast('进入活动页面');
    });
});

// Toast提示
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.8);
        color: #fff;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 1000;
        animation: fadeIn 0.3s;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// 添加样式动画
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
        to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
    @keyframes fadeOut {
        from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        to { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
    }
`;
document.head.appendChild(style);

// 初始化购物车列表
renderCartList();
console.log('Z视界 App 预览已加载！');
console.log('购物车页面已实现：全部/收藏分类、全选/单选、结算信息');
