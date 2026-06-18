
document.addEventListener("DOMContentLoaded", () => {
    const booksGrid = document.getElementById("all-books-grid");
    const totalCountSpan = document.getElementById("total-count");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const sortSelect = document.getElementById("sort-select");

    let currentGenre = "all";
    let currentBooksList = [...BOOKS_DATA];

    function generateBookCardHTML(book) {
        const badgeHTML = book.badge ? `<span class="book-badge ${book.badge === 'NEW' ? 'badge-new' : 'badge-bestseller'}">${book.badge}</span>` : '';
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

    function render() {
        // Thực hiện lọc theo thể loại (Genre Filter)
        let filtered = BOOKS_DATA.filter(book => {
            if (currentGenre === "all") return true;
            return book.genre === currentGenre;
        });

        // Thực hiện sắp xếp (Sorting logic)
        const sortValue = sortSelect.value;
        if (sortValue === "price-low") {
            filtered.sort((a, b) => a.price - b.price); 
            filtered.sort((a, b) => b.price - a.price); 
        } else if (sortValue === "rating") {
            filtered.sort((a, b) => b.rating - a.rating); 
        } else if (sortValue === "featured") {
            filtered.sort((a, b) => a.id - b.id); 
        }

        booksGrid.innerHTML = filtered.map(book => generateBookCardHTML(book)).join("");
        totalCountSpan.textContent = filtered.length;
    }

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            document.querySelector(".tab-btn.active").classList.remove("active");
            button.classList.add("active");

            currentGenre = button.getAttribute("data-genre");
            render();
        });
    });

    sortSelect.addEventListener("change", render);

    render();
});