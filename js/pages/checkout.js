
document.addEventListener("DOMContentLoaded", () => {
    const itemsContainer = document.getElementById("cart-items-container");
    const subtotalSpan = document.getElementById("summary-subtotal");
    const shippingSpan = document.getElementById("summary-shipping");
    const totalSpan = document.getElementById("summary-total");
    const bagBadgeHeader = document.querySelector(".bag-badge");
    const subtotalLabel = document.getElementById("summary-subtotal-label");

    let cart = JSON.parse(localStorage.getItem("bookCart")) || [];

    function updateCartUI() {
        if (cart.length === 0) {
            itemsContainer.innerHTML = `<p style="color: var(--text-muted); padding: 24px 0; text-align: center;">No items in your cart.</p>`;
            if (subtotalLabel) subtotalLabel.textContent = "Subtotal (0 items)";
            if (subtotalSpan) subtotalSpan.textContent = "$0.00";
            if (shippingSpan) { shippingSpan.textContent = "$0.00"; shippingSpan.className = ""; }
            if (totalSpan) totalSpan.textContent = "$0.00";
            if (bagBadgeHeader) bagBadgeHeader.textContent = "0";

            localStorage.setItem("bookCart", JSON.stringify([]));
            localStorage.setItem("cartQuantity", 0);
            return;
        }

        let totalCartPrice = 0;
        let totalCartQuantity = 0;
        let htmlContent = "";

        cart.forEach(item => {
            const bookInfo = BOOKS_DATA.find(b => b.id === item.bookId);

            if (bookInfo) {
                const itemTotal = bookInfo.price * item.quantity;
                totalCartPrice += itemTotal;
                totalCartQuantity += item.quantity;

                htmlContent += `
                    <div class="cart-item-card" data-id="${item.bookId}">
                        <div class="cart-item-left">
                            <div class="cart-item-cover ${bookInfo.coverClass}"></div>
                            <div class="cart-item-meta">
                                <h3 class="cart-item-title">${bookInfo.title}</h3>
                                <p class="cart-item-author">by ${bookInfo.author}</p>
                                <button class="btn-remove-item" data-id="${item.bookId}">Remove</button>
                            </div>
                        </div>
                        
                        <div class="cart-item-right">
                            <div class="quantity-controller">
                                <button class="qty-btn btn-minus" data-id="${item.bookId}">&minus;</button>
                                <span class="qty-value">${item.quantity}</span>
                                <button class="qty-btn btn-plus" data-id="${item.bookId}">&plus;</button>
                            </div>
                            <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
                        </div>
                    </div>
                `;
            }
        });

        itemsContainer.innerHTML = htmlContent;

        if (subtotalSpan) {
            if (subtotalLabel) {
                subtotalLabel.textContent = `Subtotal (${totalCartQuantity} item${totalCartQuantity > 1 ? 's' : ''})`;
            }
            subtotalSpan.textContent = `$${totalCartPrice.toFixed(2)}`;
        }

        if (shippingSpan) {
            if (totalCartPrice >= 35.00) {
                shippingSpan.textContent = "Free";
                shippingSpan.className = "shipping-free";
            } else {
                shippingSpan.textContent = "$4.99";
                shippingSpan.className = "";
            }
        }

        if (totalSpan) {
            const shippingCost = totalCartPrice >= 35.00 ? 0 : 4.99;
            const finalTotal = totalCartPrice + shippingCost;
            totalSpan.textContent = `$${finalTotal.toFixed(2)}`;
        }

        if (bagBadgeHeader) {
            bagBadgeHeader.textContent = totalCartQuantity;
        }

        localStorage.setItem("bookCart", JSON.stringify(cart));
        localStorage.setItem("cartQuantity", totalCartQuantity);


        document.querySelectorAll(".btn-plus").forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.dataset.id);
                const targetItem = cart.find(item => item.bookId === id);
                if (targetItem) {
                    targetItem.quantity++;
                    updateCartUI();
                }
            };
        });

        document.querySelectorAll(".btn-minus").forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.dataset.id);
                const targetItem = cart.find(item => item.bookId === id);
                if (targetItem && targetItem.quantity > 1) {
                    targetItem.quantity--;
                    updateCartUI();
                }
            };
        });

        document.querySelectorAll(".btn-remove-item").forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.dataset.id);
                cart = cart.filter(item => item.bookId !== id);
                updateCartUI();
            };
        });
    }

    updateCartUI();
});