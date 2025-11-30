/**
 * 24julex Admin Panel JavaScript
 * Handles data management, charts, and interactions
 */

// ========================================
// MOCK DATA
// ========================================

let products = [
    { id: 1, name: 'Layered Chain Necklace', category: 'necklaces', price: 2499, stock: 45, status: 'active', image: '../assets/images/hero-necklace.png' },
    { id: 2, name: 'Minimalist Bracelet', category: 'bracelets', price: 1899, stock: 32, status: 'active', image: '../assets/images/product-bracelet.png' },
    { id: 3, name: 'Geometric Hoops', category: 'earrings', price: 1599, stock: 28, status: 'active', image: '../assets/images/hero-necklace.png' },
    { id: 4, name: 'Stacking Rings Set', category: 'rings', price: 2199, stock: 18, status: 'active', image: '../assets/images/product-bracelet.png' },
    { id: 5, name: 'Statement Pendant', category: 'necklaces', price: 3299, stock: 8, status: 'active', image: '../assets/images/hero-necklace.png' },
    { id: 6, name: 'Delicate Chain Anklet', category: 'anklets', price: 1399, stock: 15, status: 'active', image: '../assets/images/product-bracelet.png' },
];

let orders = [
    { id: 'ORD-1247', customer: 'Priya Sharma', product: 'Layered Chain Necklace', amount: 2499, status: 'fulfilled', date: '2025-11-28' },
    { id: 'ORD-1246', customer: 'Arjun Patel', product: 'Geometric Hoops', amount: 1599, status: 'processing', date: '2025-11-28' },
    { id: 'ORD-1245', customer: 'Neha Gupta', product: 'Stacking Rings Set', amount: 2199, status: 'fulfilled', date: '2025-11-27' },
    { id: 'ORD-1244', customer: 'Rahul Kumar', product: 'Minimalist Bracelet', amount: 1899, status: 'processing', date: '2025-11-27' },
    { id: 'ORD-1243', customer: 'Ananya Singh', product: 'Statement Pendant', amount: 3299, status: 'fulfilled', date: '2025-11-26' },
];

// ========================================
// PRODUCTS PAGE
// ========================================

function renderProducts(filter = '') {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    const filtered = filter
        ? products.filter(p => p.category === filter || p.name.toLowerCase().includes(filter.toLowerCase()))
        : products;

    tbody.innerHTML = filtered.map(product => `
    <tr>
      <td><img src="${product.image}" alt="${product.name}" class="product-image-preview"></td>
      <td>${product.name}</td>
      <td style="text-transform: capitalize;">${product.category}</td>
      <td>₹${product.price.toLocaleString()}</td>
      <td>${product.stock}</td>
      <td><span class="status-badge ${product.stock < 10 ? 'status-pending' : 'status-success'}">${product.stock < 10 ? 'Low Stock' : 'In Stock'}</span></td>
      <td>
        <button class="admin-btn admin-btn-secondary admin-btn-sm" onclick="editProduct(${product.id})">Edit</button>
        <button class="admin-btn admin-btn-danger admin-btn-sm" onclick="deleteProduct(${product.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function openAddProductModal() {
    document.getElementById('modalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('productModal').classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modalTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productModal').classList.remove('hidden');
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== id);
        renderProducts();
    }
}

// Form submission
const productForm = document.getElementById('productForm');
if (productForm) {
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = document.getElementById('productId').value;
        const productData = {
            name: document.getElementById('productName').value,
            category: document.getElementById('productCategory').value,
            price: parseInt(document.getElementById('productPrice').value),
            stock: parseInt(document.getElementById('productStock').value),
            description: document.getElementById('productDescription').value,
            status: 'active',
            image: '../assets/images/hero-necklace.png'
        };

        if (id) {
            // Update existing
            const index = products.findIndex(p => p.id === parseInt(id));
            products[index] = { ...products[index], ...productData };
        } else {
            // Add new
            const newId = Math.max(...products.map(p => p.id)) + 1;
            products.push({ id: newId, ...productData });
        }

        renderProducts();
        closeProductModal();
    });
}

// Search and filter
const searchInput = document.getElementById('productSearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        renderProducts(e.target.value);
    });
}

const categoryFilter = document.getElementById('categoryFilter');
if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
        renderProducts(e.target.value);
    });
}

// ========================================
// ORDERS PAGE
// ========================================

function renderOrders(filter = '') {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;

    const filtered = filter
        ? orders.filter(o => o.status === filter || o.id.toLowerCase().includes(filter.toLowerCase()))
        : orders;

    tbody.innerHTML = filtered.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.product}</td>
      <td>₹${order.amount.toLocaleString()}</td>
      <td><span class="status-badge ${order.status === 'fulfilled' ? 'status-success' : 'status-pending'}">${order.status}</span></td>
      <td>${new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
      <td>
        <button class="admin-btn admin-btn-secondary admin-btn-sm" onclick="viewOrder('${order.id}')">View</button>
      </td>
    </tr>
  `).join('');
}

function viewOrder(id) {
    alert(`Viewing order ${id} - Full order details would be shown here`);
}

// ========================================
// INVENTORY PAGE
// ========================================

function renderInventory() {
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;

    tbody.innerHTML = products.map(product => {
        const stockStatus = product.stock < 10 ? 'Low Stock' : product.stock < 20 ? 'Medium' : 'In Stock';
        const statusClass = product.stock < 10 ? 'status-pending' : product.stock < 20 ? 'status-pending' : 'status-success';

        return `
      <tr>
        <td>${product.name}</td>
        <td style="text-transform: capitalize;">${product.category}</td>
        <td>${product.stock}</td>
        <td><span class="status-badge ${statusClass}">${stockStatus}</span></td>
        <td>
          <button class="admin-btn admin-btn-secondary admin-btn-sm" onclick="adjustStock(${product.id})">Adjust</button>
        </td>
      </tr>
    `;
    }).join('');
}

function adjustStock(id) {
    const newStock = prompt('Enter new stock quantity:');
    if (newStock !== null) {
        const product = products.find(p => p.id === id);
        product.stock = parseInt(newStock);
        renderInventory();
    }
}

// ========================================
// CHARTS (Dashboard)
// ========================================

function drawSalesChart() {
    const canvas = document.getElementById('salesChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Sample data for 7 days
    const data = [12000, 15000, 13500, 18000, 16500, 19000, 21000];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const max = Math.max(...data);
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw axes
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--admin-border').trim();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw bars
    const barWidth = chartWidth / data.length * 0.7;
    const barGap = chartWidth / data.length * 0.3;

    data.forEach((value, index) => {
        const barHeight = (value / max) * chartHeight;
        const x = padding + index * (barWidth + barGap) + barGap / 2;
        const y = height - padding - barHeight;

        // Bar
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--admin-accent').trim();
        ctx.fillRect(x, y, barWidth, barHeight);

        // Label
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--admin-text-secondary').trim();
        ctx.font = '12px DM Sans';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barWidth / 2, height - padding + 20);

        // Value
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--admin-text-primary').trim();
        ctx.fillText(`₹${(value / 1000).toFixed(1)}k`, x + barWidth / 2, y - 5);
    });
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Render appropriate page content
    if (document.getElementById('productsTableBody')) {
        renderProducts();
    }

    if (document.getElementById('ordersTableBody')) {
        renderOrders();
    }

    if (document.getElementById('inventoryTableBody')) {
        renderInventory();
    }

    if (document.getElementById('salesChart')) {
        drawSalesChart();
    }
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('productModal');
    if (modal && e.target === modal) {
        closeProductModal();
    }
});
