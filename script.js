(() => {
  "use strict";

  const WHATSAPP_NUMBER = "923009627264";
  const CART_KEY = "mj-traders-cart-v1";
  const products = [
    {id:"laptop-student",name:"Everyday Performance Laptop",category:"laptops",price:164999,tag:"Popular pick",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",description:"A versatile everyday laptop for study, work and home. Ask our team about available configurations and stock."},
    {id:"laptop-premium",name:"Premium Slim Laptop",category:"laptops",price:219999,tag:"Featured",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",description:"A sleek, portable laptop for focused work and life on the move. Contact MJ Traders to confirm specifications and availability."},
    {id:"laptop-work",name:"Business Laptop",category:"laptops",price:189999,tag:"Work ready",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80",description:"A practical computer option for productivity. Exact model, processor, memory and storage depend on current stock."},
    {id:"chromebook-14",name:"14-inch Chromebook",category:"chromebooks",price:89999,tag:"Everyday",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",description:"A convenient Chromebook for browsing, learning and cloud-based tasks. Please ask us about the model and availability."},
    {id:"chromebook-compact",name:"Compact Chromebook",category:"chromebooks",price:76999,tag:"Study pick",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",description:"A compact, easy-to-carry Chromebook for everyday online use. Confirm specifications and availability with our team."},
    {id:"usb-c-charger",name:"USB-C Laptop Charger",category:"accessories",price:7499,tag:"Essential",image:"https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",description:"A handy replacement or spare charger. Wattage, connector compatibility and availability should be confirmed before purchase."},
    {id:"wireless-mouse",name:"Wireless Optical Mouse",category:"accessories",price:2499,tag:"Bestseller",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",description:"A comfortable everyday mouse for work or home. Ask about available colors and connection types."},
    {id:"mechanical-keyboard",name:"Compact Keyboard",category:"accessories",price:6499,tag:"Desk favorite",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",description:"A useful keyboard upgrade for a more comfortable desk setup. Layout and connection options vary by stock."},
    {id:"headphones",name:"Wireless Headphones",category:"accessories",price:8999,tag:"On the go",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",description:"Enjoy audio at home or on the go. Contact us to check current models, color and connectivity."},
    {id:"laptop-bag",name:"Laptop Carry Bag",category:"accessories",price:3999,tag:"Travel ready",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",description:"A practical carry option to help protect your laptop while travelling. Check size compatibility and stock with us."},
    {id:"portable-ssd",name:"Portable SSD Storage",category:"accessories",price:14999,tag:"More space",image:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80",description:"Portable storage for files and backups. Capacity, interface and compatibility depend on the item in stock."},
    {id:"usb-hub",name:"Multiport USB-C Hub",category:"accessories",price:5999,tag:"Stay connected",image:"https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80",description:"Add useful connections to a compatible USB-C laptop. Ask us about ports and device compatibility before ordering."}
  ];

  const formatPrice = amount => `Rs. ${Number(amount).toLocaleString("en-PK")}`;
  const categoryNames = {laptops:"Laptops",chromebooks:"Chromebooks",accessories:"Accessories"};
  const placeholderImage = "https://placehold.co/900x700/191919/C7A45A?text=MJ+Traders";
  let cart = loadCart();
  let lastFocusedElement = null;

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0)
        .map(item => ({id:item.id,quantity:Math.min(item.quantity,99)}));
    } catch (error) {
      console.warn("Could not load the saved MJ Traders cart.", error);
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Could not save the MJ Traders cart.", error);
      showNotice("Your cart changed, but could not be saved in this browser.");
    }
  }

  function safeImage(image) {
    return image.replace(/"/g, "&quot;");
  }

  function productCard(product) {
    return `<article class="product-card">
      <button class="product-image-wrap" type="button" data-view-product="${product.id}" aria-label="View details for ${product.name}">
        <img class="product-image" src="${safeImage(product.image)}" alt="${product.name}" loading="lazy" data-fallback="${placeholderImage}">
        <span class="product-tag">${product.tag}</span>
      </button>
      <div class="product-info"><p class="product-category">${categoryNames[product.category]}</p>
        <button class="product-name product-name-button" type="button" data-view-product="${product.id}">${product.name}</button>
        <p class="product-price">${formatPrice(product.price)}</p>
        <div class="product-actions"><button type="button" data-view-product="${product.id}">Quick view</button><button class="add-cart" type="button" data-add-cart="${product.id}">Add to cart</button></div>
      </div>
    </article>`;
  }

  function renderFeatured() {
    const target = document.querySelector("[data-featured-products]");
    if (target) target.innerHTML = products.slice(0, 4).map(productCard).join("");
    const bestSellers = document.querySelector("[data-best-sellers]");
    if (bestSellers) {
      const favorites = ["wireless-mouse","headphones","portable-ssd","usb-c-charger"];
      bestSellers.innerHTML = favorites.map(id => products.find(product => product.id === id)).filter(Boolean).map(productCard).join("");
    }
  }

  function renderCatalog() {
    const target = document.querySelector("[data-catalog-products]");
    if (!target) return;
    const search = (document.querySelector("[data-product-search]")?.value || "").trim().toLowerCase();
    const category = document.querySelector("[data-category-filter]")?.value || "all";
    const sort = document.querySelector("[data-sort-products]")?.value || "featured";
    let matching = products.filter(product => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesSearch = `${product.name} ${categoryNames[product.category]} ${product.description}`.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });
    if (sort === "price-low") matching.sort((a,b) => a.price - b.price);
    if (sort === "price-high") matching.sort((a,b) => b.price - a.price);
    if (sort === "name") matching.sort((a,b) => a.name.localeCompare(b.name));
    target.innerHTML = matching.map(productCard).join("");
    const empty = document.querySelector("[data-empty-state]");
    if (empty) empty.hidden = matching.length > 0;
    const resultCount = document.querySelector("[data-result-count]");
    if (resultCount) resultCount.textContent = `${matching.length} ${matching.length === 1 ? "product" : "products"}`;
    document.querySelectorAll("[data-category-count]").forEach(node => {
      const key = node.dataset.categoryCount;
      node.textContent = `(${key === "all" ? products.length : products.filter(item => item.category === key).length})`;
    });
    document.querySelectorAll(".category-filter").forEach(button => button.classList.toggle("active",button.dataset.category === category));
  }

  function buildSharedUI() {
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.dataset.overlay = "";
    overlay.setAttribute("aria-hidden","true");
    const drawer = document.createElement("aside");
    drawer.className = "cart-drawer";
    drawer.id = "cart-drawer";
    drawer.setAttribute("aria-label","Shopping cart");
    drawer.setAttribute("aria-modal","true");
    drawer.setAttribute("role","dialog");
    drawer.setAttribute("aria-hidden","true");
    drawer.innerHTML = `<div class="drawer-head"><h2>Your cart <span data-drawer-count></span></h2><button class="drawer-close" type="button" data-close-cart aria-label="Close shopping cart">×</button></div>
      <div class="cart-items" data-cart-items></div>
      <div class="drawer-foot"><div class="cart-subtotal"><span>Subtotal</span><span data-cart-subtotal>Rs. 0</span></div><p class="cart-disclaimer">Order details are sent to MJ Traders via WhatsApp. Availability and final pricing will be confirmed by our team.</p><a class="button whatsapp-order" data-whatsapp-order href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">Order via WhatsApp <span aria-hidden="true">↗</span></a></div>`;
    const modal = document.createElement("section");
    modal.className = "detail-modal";
    modal.id = "product-detail-modal";
    modal.setAttribute("role","dialog");
    modal.setAttribute("aria-modal","true");
    modal.setAttribute("aria-label","Product details");
    modal.setAttribute("aria-hidden","true");
    modal.innerHTML = `<div class="detail-content" data-detail-content></div>`;
    document.body.append(overlay,drawer,modal);
    document.querySelectorAll("[data-open-cart]").forEach(button => button.setAttribute("aria-controls","cart-drawer"));
  }

  function cartProducts() {
    return cart.map(line => ({...products.find(product => product.id === line.id),quantity:line.quantity})).filter(item => item.id);
  }

  function renderCart() {
    const items = cartProducts();
    const count = items.reduce((sum,item) => sum + item.quantity,0);
    const subtotal = items.reduce((sum,item) => sum + item.price * item.quantity,0);
    document.querySelectorAll("[data-cart-count]").forEach(node => node.textContent = String(count));
    const drawerCount = document.querySelector("[data-drawer-count]");
    if (drawerCount) drawerCount.textContent = count ? `(${count})` : "";
    const list = document.querySelector("[data-cart-items]");
    if (list) list.innerHTML = items.length ? items.map(item => `<article class="cart-line">
      <img src="${safeImage(item.image)}" alt="" loading="lazy" data-fallback="${placeholderImage}">
      <div><h3>${item.name}</h3><p class="cart-line-price">${formatPrice(item.price)}</p><div class="quantity-control" aria-label="Quantity for ${item.name}">
      <button type="button" data-quantity="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div></div>
      <button class="remove-item" type="button" data-remove-cart="${item.id}" aria-label="Remove ${item.name} from cart">×</button>
    </article>`).join("") : `<p class="cart-empty">Your cart is waiting for something good.</p>`;
    const total = document.querySelector("[data-cart-subtotal]");
    if (total) total.textContent = formatPrice(subtotal);
    const orderLink = document.querySelector("[data-whatsapp-order]");
    if (orderLink) {
      const message = items.length ? `Hello MJ Traders, I would like to enquire about this order:%0A${items.map(item => `• ${item.name} x ${item.quantity} — ${formatPrice(item.price * item.quantity)}`).join("%0A")}%0AEstimated subtotal: ${formatPrice(subtotal)}%0APlease confirm availability and final price.` : "Hello MJ Traders, I would like to enquire about your products.";
      orderLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(decodeURIComponent(message))}`;
    }
  }

  function changeCart(id, amount) {
    const item = cart.find(line => line.id === id);
    if (!item && amount > 0) cart.push({id,quantity:1});
    else if (item) {
      item.quantity += amount;
      if (item.quantity <= 0) cart = cart.filter(line => line.id !== id);
      else item.quantity = Math.min(item.quantity,99);
    }
    saveCart();
    renderCart();
  }

  function openCart() {
    lastFocusedElement = document.activeElement;
    document.querySelector("[data-overlay]")?.classList.add("is-open");
    const drawer = document.querySelector(".cart-drawer");
    drawer?.classList.add("is-open");
    drawer?.setAttribute("aria-hidden","false");
    document.body.classList.add("no-scroll");
    drawer?.querySelector("[data-close-cart]")?.focus();
  }

  function closePanels() {
    document.querySelector("[data-overlay]")?.classList.remove("is-open");
    document.querySelector(".cart-drawer")?.classList.remove("is-open");
    document.querySelector(".detail-modal")?.classList.remove("is-open");
    document.querySelector(".cart-drawer")?.setAttribute("aria-hidden","true");
    document.querySelector(".detail-modal")?.setAttribute("aria-hidden","true");
    document.body.classList.remove("no-scroll");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  function openProduct(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    lastFocusedElement = document.activeElement;
    const modal = document.querySelector(".detail-modal");
    const content = document.querySelector("[data-detail-content]");
    content.innerHTML = `<img class="detail-image" src="${safeImage(product.image)}" alt="${product.name}" data-fallback="${placeholderImage}">
      <div class="detail-copy"><button class="drawer-close detail-close" type="button" data-close-panel aria-label="Close product details">×</button>
      <p class="product-category">${categoryNames[product.category]}</p><h2>${product.name}</h2><p class="detail-price">${formatPrice(product.price)}</p><p class="detail-description">${product.description}</p>
      <p class="privacy-note">Prices shown are indicative. Please confirm current availability and final price with MJ Traders.</p><button class="button button-dark" type="button" data-add-cart="${product.id}">Add to cart</button></div>`;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden","false");
    document.querySelector("[data-overlay]")?.classList.add("is-open");
    document.body.classList.add("no-scroll");
    modal.querySelector("[data-close-panel]")?.focus();
  }

  function showNotice(message) {
    let notice = document.querySelector("[data-site-notice]");
    if (!notice) {
      notice = document.createElement("div");
      notice.dataset.siteNotice = "";
      notice.className = "site-notice";
      notice.setAttribute("role","status");
      document.body.append(notice);
    }
    notice.textContent = message;
    notice.classList.add("is-visible");
    window.setTimeout(() => notice.classList.remove("is-visible"),3500);
  }

  function initWhatsAppForm() {
    const form = document.querySelector("[data-whatsapp-form]");
    if (!form) return;
    form.addEventListener("submit",event => {
      event.preventDefault();
      const details = new FormData(form);
      const message = [
        `Name: ${details.get("name")}`,
        `Email: ${details.get("email")}`,
        `Subject: ${details.get("subject")}`,
        `Message: ${details.get("message")}`
      ].join("\n");
      window.location.href = `https://wa.me/923009627264?text=${encodeURIComponent(message)}`;
    });
  }

  function init() {
    document.querySelectorAll("[data-year]").forEach(node => node.textContent = String(new Date().getFullYear()));
    renderFeatured();
    renderCatalog();
    buildSharedUI();
    renderCart();
    initWhatsAppForm();

    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    if (initialCategory && categoryNames[initialCategory]) {
      const filter = document.querySelector("[data-category-filter]");
      if (filter) { filter.value = initialCategory; renderCatalog(); }
    }

    document.addEventListener("click",event => {
      const addButton = event.target.closest("[data-add-cart]");
      if (addButton) {
        changeCart(addButton.dataset.addCart,1);
        showNotice("Added to your cart.");
        if (addButton.closest(".detail-modal")) closePanels();
        return;
      }
      const viewButton = event.target.closest("[data-view-product]");
      if (viewButton) { openProduct(viewButton.dataset.viewProduct); return; }
      const openButton = event.target.closest("[data-open-cart]");
      if (openButton) { openCart(); return; }
      if (event.target.closest("[data-close-cart]") || event.target.closest("[data-close-panel]") || event.target.matches("[data-overlay]")) { closePanels(); return; }
      const qtyButton = event.target.closest("[data-quantity]");
      if (qtyButton) { changeCart(qtyButton.dataset.quantity,Number(qtyButton.dataset.change)); return; }
      const removeButton = event.target.closest("[data-remove-cart]");
      if (removeButton) { cart = cart.filter(item => item.id !== removeButton.dataset.removeCart); saveCart(); renderCart(); return; }
      const categoryButton = event.target.closest(".category-filter");
      if (categoryButton) {
        const filter = document.querySelector("[data-category-filter]");
        if (filter) { filter.value = categoryButton.dataset.category; renderCatalog(); }
      }
      if (event.target.closest("[data-clear-filters]")) {
        const search = document.querySelector("[data-product-search]");
        const filter = document.querySelector("[data-category-filter]");
        const sort = document.querySelector("[data-sort-products]");
        if (search) search.value = "";
        if (filter) filter.value = "all";
        if (sort) sort.value = "featured";
        renderCatalog();
      }
    });
    document.querySelector("[data-product-search]")?.addEventListener("input",renderCatalog);
    document.querySelector("[data-category-filter]")?.addEventListener("change",renderCatalog);
    document.querySelector("[data-sort-products]")?.addEventListener("change",renderCatalog);
    document.querySelectorAll(".menu-toggle").forEach(button => button.addEventListener("click",() => {
      const nav = document.getElementById(button.getAttribute("aria-controls"));
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded",String(!expanded));
      nav?.classList.toggle("is-open",!expanded);
    }));
    document.addEventListener("keydown",event => {
      if (event.key === "Escape") closePanels();
      if (event.key === "Tab") {
        const activePanel = document.querySelector(".cart-drawer.is-open, .detail-modal.is-open");
        if (!activePanel) return;
        const focusable = [...activePanel.querySelectorAll('button:not([disabled]),a[href],input,textarea,select,[tabindex]:not([tabindex="-1"])')];
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener("error",event => {
      const image = event.target;
      if (image instanceof HTMLImageElement && image.dataset.fallback && image.src !== image.dataset.fallback) image.src = image.dataset.fallback;
    },true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init);
  else init();
})();
