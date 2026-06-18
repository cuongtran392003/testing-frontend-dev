
class MainFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="main-footer">
    <div class="container footer-wrapper">

        <div class="footer-links-block">

            <div class="footer-col brand-col">s
                <a href="index.html" class="logo logo-light">
                    <span class="logo-circle">P</span>
                    <span class="logo-text">Pages & Co.</span>
                </a>
                <p class="footer-brand-desc">An independent bookshop for readers who like to take their time. Open since
                    1998.</p>
                <div class="social-icons">
                    <a href="#" aria-label="LinkedIn">in</a>
                    <a href="#" aria-label="X">x</a>
                    <a href="#" aria-label="Facebook">f</a>
                </div>
            </div>

            <div class="footer-col">
                <h3 class="footer-col-title">SHOP</h3>
                <ul class="footer-col-list">
                    <li><a href="#">New arrivals</a></li>
                    <li><a href="#">Bestsellers</a></li>
                    <li><a href="#">Fiction</a></li>
                    <li><a href="#">Children</a></li>
                    <li><a href="#">Gift cards</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h3 class="footer-col-title">ABOUT</h3>
                <ul class="footer-col-list">
                    <li><a href="#">Our story</a></li>
                    <li><a href="#">Events</a></li>
                    <li><a href="#">Visit the shop</a></li>
                    <li><a href="#">Journal</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h3 class="footer-col-title">HELP</h3>
                <ul class="footer-col-list">
                    <li><a href="#">Shipping</a></li>
                    <li><a href="#">Returns</a></li>
                    <li><a href="#">FAQ</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>

        </div>

        <div class="footer-newsletter-block">
            <span class="newsletter-subtitle">THE READING ROOM</span>
            <p class="newsletter-text">One handpicked recommendation in your inbox each week.</p>

            <form class="newsletter-form" onsubmit="event.preventDefault();">
                <input type="email" placeholder="Email address" required>
                <button type="submit" class="btn-newsletter-submit">Join</button>
            </form>
        </div>

    </div>

    <div class="container footer-bottom">
        <div class="bottom-left">
            <span>&copy; 2026 Pages & Co.</span>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
        </div>
        <div class="bottom-right">
            <span>Free shipping on orders over $35</span>
        </div>
    </div>
</footer>
        `;

        this.initModalEvents();
    }


}

customElements.define('main-footer', MainFooter);