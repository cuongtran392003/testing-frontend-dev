
class MainHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header class="main-header">
                <div class="container header-wrapper">
                    <div class="header-left">
                        <a href="index.html" class="logo">
                            <span class="logo-circle">P</span>
                            <span class="logo-text">Pages & Co.</span>
                        </a>
                        <nav class="main-nav">
                            <a href="index.html" class="nav-link">Home</a>
                            <a href="all-books.html" class="nav-link">Shop All</a>
                            <a href="#" class="nav-link">Fiction</a>
                            <a href="#" class="nav-link">Mystery</a>
                            <a href="#" class="nav-link">Children</a>
                            <a href="#" class="nav-link">Poetry</a>
                        </nav>
                    </div>
                    <div class="header-center">
                        <div class="search-box">
                            <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input type="search" placeholder="Search titles, authors...">
                        </div>
                    </div>
                    <div class="header-right">
                        <a href="#" class="btn-signin">Sign in</a>
                        <a href="checkout.html" class="btn-bag">
                            <span class="btn-bag-text">Bag</span>
                            <span class="bag-badge">0</span>
                        </a>
                    </div>
                </div>
            </header>

            <div class="auth-modal-overlay" id="signin-modal">
                <div class="auth-modal-card">
                    <button class="modal-close-btn" id="modal-close-btn">&times;</button>
                    <div class="modal-logo">P</div>
                    <h2 class="modal-title">Welcome back</h2>
                    <p class="modal-subtitle">Sign in to access your bag, orders and wishlist.</p>
                    <form class="modal-form" onsubmit="event.preventDefault(); alert('Signed in successfully!');">
                        <div class="form-group-modal">
                            <label for="modal-email">EMAIL</label>
                            <input type="email" id="modal-email" placeholder="you@example.com" required>
                        </div>
                        <div class="form-group-modal">
                            <label for="modal-password">PASSWORD</label>
                            <input type="password" id="modal-password" placeholder="••••••••" required>
                        </div>
                        <button type="submit" class="btn-modal-signin">Sign in</button>
                    </form>
                    <p class="modal-footer-text">New here? <a href="#">Create an account</a></p>
                </div>
            </div>
        `;

        this.initModalEvents();
    }

    initModalEvents() {
        const signInBtn = this.querySelector(".btn-signin");
        const modal = this.querySelector("#signin-modal");
        const closeBtn = this.querySelector("#modal-close-btn");

        if (signInBtn && modal) {
            signInBtn.addEventListener("click", (e) => {
                e.preventDefault();
                modal.classList.add("active");
            });
        }

        if (closeBtn && modal) {
            closeBtn.addEventListener("click", () => {
                modal.classList.remove("active");
            });
        }

        if (modal) {
            modal.addEventListener("click", (e) => {
                if (e.target === modal) {
                    modal.classList.remove("active");
                }
            });
        }
    }
}

customElements.define('main-header', MainHeader);