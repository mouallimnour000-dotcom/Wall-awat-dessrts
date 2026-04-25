// 24 desserts (p1.jpg à p24.jpg)
const DESSERTS = [
    { id: "P1", nom: "Waffle with Berries", prix: 6.50, image: "p1.jpg", categorie: "Gaufre" },
    { id: "P2", nom: "Classic Tiramisu", prix: 5.50, image: "p2.jpg", categorie: "Tiramisu" },
    { id: "P3", nom: "Red Velvet Cake", prix: 4.50, image: "p3.jpg", categorie: "Gâteau" },
    { id: "P4", nom: "Vanilla Bean Crème Brûlée", prix: 7.00, image: "p4.jpg", categorie: "Crème Brûlée" },
    { id: "P5", nom: "Macaron Mix of Five", prix: 8.00, image: "p5.jpg", categorie: "Macaron" },
    { id: "P6", nom: "Pistachio Baklava", prix: 4.00, image: "p6.jpg", categorie: "Baklava" },
    { id: "P7", nom: "Lemon Meringue Pie", prix: 5.00, image: "p7.jpg", categorie: "Tarte" },
    { id: "P8", nom: "Salted Caramel Brownie", prix: 5.50, image: "p8.jpg", categorie: "Brownie" },
    { id: "P9", nom: "Vanilla Panna Cotta", prix: 6.50, image: "p9.jpg", categorie: "Panna Cotta" },
    { id: "P10", nom: "Chocolate Fondant", prix: 6.00, image: "p10.jpg", categorie: "Fondant" },
    { id: "P11", nom: "Carrot Cake", prix: 5.20, image: "p11.jpg", categorie: "Gâteau" },
    { id: "P12", nom: "Mille-feuille", prix: 6.80, image: "p12.jpg", categorie: "Viennoiserie" },
    { id: "P13", nom: "Éclair au chocolat", prix: 4.90, image: "p13.jpg", categorie: "Éclair" },
    { id: "P14", nom: "Tarte Tatin", prix: 7.20, image: "p14.jpg", categorie: "Tarte" },
    { id: "P15", nom: "New York Cheesecake", prix: 6.90, image: "p15.jpg", categorie: "Cheesecake" },
    { id: "P16", nom: "Profiteroles", prix: 7.50, image: "p16.jpg", categorie: "Choux" },
    { id: "P17", nom: "Forêt Noire", prix: 6.30, image: "p17.jpg", categorie: "Gâteau" },
    { id: "P18", nom: "Saint-Honoré", prix: 8.20, image: "p18.jpg", categorie: "Classique" },
    { id: "P19", nom: "Galette des Rois", prix: 5.80, image: "p19.jpg", categorie: "Feuilletée" },
    { id: "P20", nom: "Opéra", prix: 7.40, image: "p20.jpg", categorie: "Gâteau" },
    { id: "P21", nom: "Tarte aux fraises", prix: 6.20, image: "p21.jpg", categorie: "Tarte" },
    { id: "P22", nom: "Muffin myrtille", prix: 3.90, image: "p22.jpg", categorie: "Muffin" },
    { id: "P23", nom: "Cupcake vanille", prix: 4.20, image: "p23.jpg", categorie: "Cupcake" },
    { id: "P24", nom: "Donut glacé", prix: 3.50, image: "p24.jpg", categorie: "Donut" }
];

// ==================== PANIER ====================
function getCart() {
    const cart = localStorage.getItem("dessertCart");
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem("dessertCart", JSON.stringify(cart));
}

// ==================== PAGE MENU ====================
function initMenuPage() {
    const container = document.getElementById("menuGrid");
    if (!container) return;

    let quantities = {};

    function renderMenu() {
        container.innerHTML = "";
        DESSERTS.forEach(dessert => {
            const qty = quantities[dessert.id] || 1;
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <img src="${dessert.image}" alt="${dessert.nom}" class="product-img" onerror="this.src='placeholder.jpg'">
                <div class="product-info">
                    <div class="product-category">${dessert.categorie}</div>
                    <div class="product-name">${dessert.nom} (${dessert.id})</div>
                    <div class="product-price">$${dessert.prix.toFixed(2)}</div>
                    <div class="counter-box">
                        <button class="counter-btn dec" data-id="${dessert.id}"><img src="moins.svg" alt="-"></button>
                        <span class="quantity-val" id="qty-${dessert.id}">${qty}</span>
                        <button class="counter-btn inc" data-id="${dessert.id}"><img src="plus.svg" alt="+"></button>
                    </div>
                    <button class="add-cart-btn" data-id="${dessert.id}" data-nom="${dessert.nom}" data-prix="${dessert.prix}">
                        <img src="panier.svg" alt="🛒" class="cart-icon-btn"> Ajouter · <span id="price-${dessert.id}">$${(dessert.prix * qty).toFixed(2)}</span>
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
        attachMenuEvents();
    }

    function attachMenuEvents() {
        document.querySelectorAll(".counter-btn.dec").forEach(btn => {
            btn.removeEventListener("click", handleDec);
            btn.addEventListener("click", handleDec);
        });
        document.querySelectorAll(".counter-btn.inc").forEach(btn => {
            btn.removeEventListener("click", handleInc);
            btn.addEventListener("click", handleInc);
        });
        document.querySelectorAll(".add-cart-btn").forEach(btn => {
            btn.removeEventListener("click", handleAddToCart);
            btn.addEventListener("click", handleAddToCart);
        });
    }

    function handleDec(e) {
        const id = e.currentTarget.getAttribute("data-id");
        let val = quantities[id] || 1;
        if (val > 1) val--;
        else val = 1;
        quantities[id] = val;
        updateDisplay(id, val);
    }

    function handleInc(e) {
        const id = e.currentTarget.getAttribute("data-id");
        let val = quantities[id] || 1;
        val++;
        quantities[id] = val;
        updateDisplay(id, val);
    }

    function updateDisplay(id, newVal) {
        const span = document.getElementById(`qty-${id}`);
        if (span) span.innerText = newVal;
        const dessert = DESSERTS.find(d => d.id === id);
        if (dessert) {
            const priceSpan = document.getElementById(`price-${id}`);
            if (priceSpan) priceSpan.innerText = `$${(dessert.prix * newVal).toFixed(2)}`;
        }
    }

    function handleAddToCart(e) {
        const id = e.currentTarget.getAttribute("data-id");
        const nom = e.currentTarget.getAttribute("data-nom");
        const prix = parseFloat(e.currentTarget.getAttribute("data-prix"));
        const qty = quantities[id] || 1;
        let cart = getCart();
        const existingIndex = cart.findIndex(item => item.id === id);
        if (existingIndex !== -1) {
            cart[existingIndex].quantite += qty;
        } else {
            cart.push({ id, nom, prix, quantite: qty });
        }
        saveCart(cart);
        alert(`✅ ${qty}x ${nom} ajouté au panier !`);
    }

    renderMenu();
}

//  PAGE COMMANDES 
function initOrdersPage() {
    const cartContainer = document.getElementById("cartItemsList");
    const totalDisplay = document.getElementById("totalDisplay");
    const addByCodeBtn = document.getElementById("addByCodeBtn");
    const showModalBtn = document.getElementById("showProductListBtn");
    const modal = document.getElementById("productModal");
    const closeModal = document.querySelector(".modal-close");
    const confirmBtn = document.getElementById("confirmOrderBtn");

    if (!cartContainer) return;

    function renderCart() {
        let cart = getCart();
        cartContainer.innerHTML = "";
        if (cart.length === 0) {
            cartContainer.innerHTML = "<p>📭 Votre panier est vide. Ajoutez des desserts via la carte ou par code P1...P24.</p>";
            totalDisplay.innerHTML = "";
            return;
        }
        let total = 0;
        cart.forEach((item, idx) => {
            const itemTotal = item.prix * item.quantite;
            total += itemTotal;
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div class="cart-item-info"><strong>${item.nom}</strong> (${item.id})<br>$${item.prix.toFixed(2)}/u</div>
                <div class="cart-quantity">
                    <button data-idx="${idx}" data-delta="-1"><img src="moins.svg" alt="-"></button>
                    <span>${item.quantite}</span>
                    <button data-idx="${idx}" data-delta="1"><img src="plus.svg" alt="+"></button>
                </div>
                <div>$${itemTotal.toFixed(2)}</div>
                <button class="cart-remove" data-idx="${idx}"><img src="supprimer.svg" alt="🗑️"></button>
            `;
            cartContainer.appendChild(div);
        });
        totalDisplay.innerHTML = `<div class="total-row">💰 Total commande : <strong>$${total.toFixed(2)}</strong></div>`;
        attachCartEvents();
    }

    function attachCartEvents() {
        document.querySelectorAll(".cart-quantity button").forEach(btn => {
            btn.removeEventListener("click", handleQtyChange);
            btn.addEventListener("click", handleQtyChange);
        });
        document.querySelectorAll(".cart-remove").forEach(btn => {
            btn.removeEventListener("click", handleRemove);
            btn.addEventListener("click", handleRemove);
        });
    }

    function handleQtyChange(e) {
        const idx = parseInt(e.currentTarget.getAttribute("data-idx"));
        const delta = parseInt(e.currentTarget.getAttribute("data-delta"));
        let cart = getCart();
        if (cart[idx]) {
            let newQty = cart[idx].quantite + delta;
            if (newQty < 1) newQty = 1;
            cart[idx].quantite = newQty;
            saveCart(cart);
            renderCart();
        }
    }

    function handleRemove(e) {
        const idx = parseInt(e.currentTarget.getAttribute("data-idx"));
        let cart = getCart();
        cart.splice(idx, 1);
        saveCart(cart);
        renderCart();
    }

    function addByCode() {
        const code = document.getElementById("productCode").value.trim().toUpperCase();
        let qty = parseInt(document.getElementById("codeQty").value);
        if (isNaN(qty) || qty < 1) qty = 1;
        const product = DESSERTS.find(p => p.id === code);
        if (!product) {
            alert(`❌ Code ${code} invalide. Utilisez P1 à P24`);
            return;
        }
        let cart = getCart();
        const existIdx = cart.findIndex(i => i.id === product.id);
        if (existIdx !== -1) {
            cart[existIdx].quantite += qty;
        } else {
            cart.push({ id: product.id, nom: product.nom, prix: product.prix, quantite: qty });
        }
        saveCart(cart);
        renderCart();
        document.getElementById("productCode").value = "";
        alert(`➕ ${qty}x ${product.nom} ajouté !`);
    }

    function showModalProducts() {
        const modalList = document.getElementById("modalProductList");
        modalList.innerHTML = "";
        DESSERTS.forEach(p => {
            const div = document.createElement("div");
            div.className = "prod-item-modal";
            div.innerHTML = `<strong>${p.id}</strong> – ${p.nom} <span style="color:#bf5e0e;">$${p.prix.toFixed(2)}</span>`;
            modalList.appendChild(div);
        });
        modal.style.display = "flex";
    }

    if (addByCodeBtn) addByCodeBtn.addEventListener("click", addByCode);
    if (showModalBtn) showModalBtn.addEventListener("click", showModalProducts);
    if (closeModal) closeModal.addEventListener("click", () => modal.style.display = "none");
    if (modal) window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
    if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
            const cart = getCart();
            if (cart.length === 0) { alert("Votre panier est vide."); return; }
            const total = cart.reduce((acc, i) => acc + i.prix * i.quantite, 0).toFixed(2);
            alert(`🎉 Commande confirmée ! Total : $${total}. Merci et à bientôt !`);
            localStorage.removeItem("dessertCart");
            renderCart();
        });
    }

    renderCart();
}

// INITIALISATION 
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("menuGrid")) initMenuPage();
    if (document.getElementById("cartItemsList")) initOrdersPage();
});