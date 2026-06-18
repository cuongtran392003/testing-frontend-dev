
function handleAddToBag(id) {

    let cart = JSON.parse(localStorage.getItem("bookCart")) || [];

    const existingBook = cart.find(item => item.bookId === id);
    if (existingBook) {
        existingBook.quantity += 1;
    } else {
        cart.push({ bookId: id, quantity: 1 });
    }
    localStorage.setItem("bookCart", JSON.stringify(cart));
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartQuantity", totalQty);

    window.location.href = `checkout.html?id=${id}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const detailWrapper = document.getElementById("book-detail-wrapper");
    const relatedGrid = document.getElementById("related-books-grid");
    const bcTitle = document.getElementById("bc-title");

    const urlParams = new URLSearchParams(window.location.search);
    const bookId = parseInt(urlParams.get("id")) || 1; 

    const currentBook = BOOKS_DATA.find(b => b.id === bookId);
    if (currentBook) {
        bcTitle.textContent = currentBook.title;
        document.title = `Pages & Co. | ${currentBook.title}`;

        const originalPriceHTML = currentBook.originalPrice
            ? `<del>$${currentBook.originalPrice.toFixed(2)}</del>`
            : '';

        detailWrapper.innerHTML = `
            <div class="detail-cover-wrapper">
                <div class="book-cover ${currentBook.coverClass}">
                    <div class="cover-text">
                        <h3 class="cover-title">${currentBook.title}</h3>
                        <p class="cover-author">${currentBook.author}</p>
                    </div>
                </div>
            </div>

            <div class="detail-info-wrapper">
                <span class="detail-genre-badge">${currentBook.genre}</span>
                <h1 class="detail-title">${currentBook.title}</h1>
                <p class="detail-author">by ${currentBook.author}</p>
                
                <div class="detail-meta-row">
                    <span class="rating"><i class="fa-solid fa-star"></i> ${currentBook.rating}</span>
                    <span class="divider">|</span>
                    <span>312 pages</span>
                    <span class="divider">|</span>
                    <span>2023</span>
                </div>

                <div class="detail-price-row">
                    $${currentBook.price.toFixed(2)} ${originalPriceHTML}
                </div>

                <p class="detail-description">
                    A widowed keeper and a runaway girl share a winter on a remote island, 
                    learning what it means to keep a light burning for someone else. 
                    This critically acclaimed novel explores themes of isolation, connection, 
                    and the stories we leave behind.
                </p>

                <div class="detail-actions">
                    <button class="btn-add-to-bag" onclick="handleAddToBag(${currentBook.id})">Add to bag — $${currentBook.price.toFixed(2)}</button>
                    <button class="btn-wishlist"><i class="fa-regular fa-heart"></i> Wishlist</button>
                </div>

                <div class="detail-specs-grid">
                    <div class="spec-item"><span class="spec-label">Format</span><span class="spec-value">Paperback</span></div>
                    <div class="spec-item"><span class="spec-label">Pages</span><span class="spec-value">312 pages</span></div>
                    <div class="spec-item"><span class="spec-label">Published</span><span class="spec-value">2023</span></div>
                    <div class="spec-item"><span class="spec-label">Publisher</span><span class="spec-value">Harbor & Vale</span></div>
                    <div class="spec-item"><span class="spec-label">Language</span><span class="spec-value">English</span></div>
                    <div class="spec-item"><span class="spec-label">ISBN</span><span class="spec-value">978-1-23456-001-2</span></div>
                </div>
            </div>
        `;

        renderRelatedBooks(currentBook);

    } else {
        detailWrapper.innerHTML = `<p style="text-align: center; color: red; padding: 40px;">Sản phẩm không tồn tại hoặc đã bị xóa!</p>`;
    }

    function renderRelatedBooks(book) {
        const related = BOOKS_DATA.filter(b => b.genre === book.genre && b.id !== book.id).slice(0, 4);

        if (related.length === 0) {
            const fallback = BOOKS_DATA.filter(b => b.id !== book.id).slice(0, 4);
            related.push(...fallback);
        }

        relatedGrid.innerHTML = related.map(b => {
            const badgeHTML = b.badge ? `<span class="book-badge ${b.badge === 'NEW' ? 'badge-new' : 'badge-bestseller'}">${b.badge}</span>` : '';
            const originalPriceHTML = b.originalPrice ? `<del>$${b.originalPrice.toFixed(2)}</del>` : '';
            return `
                <article class="book-card">
                    <div class="book-cover ${b.coverClass}">
                        ${badgeHTML}
                        <div class="cover-text">
                            <h3 class="cover-title">${b.title}</h3>
                            <p class="cover-author">${b.author}</p>
                        </div>
                    </div>
                    <div class="book-info">
                        <h4 class="book-title"><a href="book-detail.html?id=${b.id}">${b.title}</a></h4>
                        <p class="book-author">${b.author}</p>
                        <div class="book-meta">
                            <span class="book-price">$${b.price.toFixed(2)} ${originalPriceHTML}</span>
                            <span class="book-rating"><i class="fa-solid fa-star star"></i> ${b.rating}</span>
                        </div>
                    </div>
                </article>
            `;
        }).join("");
    }
});