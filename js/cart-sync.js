function syncHeaderBadge() {
    const bagBadgeHeader = document.querySelector(".bag-badge");
    if (bagBadgeHeader) {
        const saveQuantity = localStorage.getItem("cartQuantity") || "0";
        bagBadgeHeader.textContent = saveQuantity;

    }
}

document.addEventListener("DOMContentLoaded", syncHeaderBadge); 