document.addEventListener('DOMContentLoaded', () => {

    const featuredGrid = document.getElementById('featured-books-grid');
    const bestSellerGrid = document.getElementById('bestsellers-books-grid');
    const newArrivalsGrid = document.getElementById('new-arrivals-books');


    function renderBooks(book) {
        const badgeHTML = book.badge
            ? `<span class="book-badge ${book.badge === 'NEW' ? 'badge-new' : 'badge-bestseller'}">${book.badge}</span>`
            : '';

        const originalPriceHTML = book.originalPrice ? `<del>$${book.originalPrice.toFixed(2)}</del>` : '';

        return `
            <article class="book-card">
                <div class="book-cover ${book.coverClass}">
                    ${badgeHTML}
                    <div class="cover-text">
                        <h3 class="cover-title">${book.title}</h3>
                        <p class="cover-author">${book.author}</p>
                    </div>
                </div>
                <div class="book-info">
                    <h4 class="book-title"><a href="book-detail.html?id=${book.id}">${book.title}</a></h4>
                    <p class="book-author">${book.author}</p>
                    <div class="book-meta">
                        <span class="book-price">$${book.price.toFixed(2)} ${originalPriceHTML}</span>
                        <span class="book-rating"><i class="fa-solid fa-star star"></i> ${book.rating}</span>
                    </div>
                </div>
            </article>
        `;
    }

    if (typeof BOOKS_DATA !== "undefined") {

        if (featuredGrid) {
            const featuredBooks = BOOKS_DATA.slice(0, 5);
            featuredGrid.innerHTML = featuredBooks.map(book => renderBooks(book)).join("");
        }

        if (bestSellerGrid) {
            const bestsellerBooks = BOOKS_DATA.filter(book => book.badge === "BESTSELLER").slice(0, 5);
            bestSellerGrid.innerHTML = bestsellerBooks.map(book => renderBooks(book)).join("");
        }

        if (newArrivalsGrid) {
            const newBooks = BOOKS_DATA.filter(book => book.badge === "NEW").slice(0, 4);
            newArrivalsGrid.innerHTML = newBooks.map(book => renderBooks(book)).join("");
        }

    } else {
        console.error("Không tìm thấy dữ liệu từ file mockData.js. Hãy kiểm tra lại đường dẫn nhúng script!");
    }
})