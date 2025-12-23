class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%);
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                }
                
                .nav-container {
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                .nav-link {
                    transition: all 0.3s ease;
                }
                
                .nav-link:hover {
                    transform: translateY(-2px);
                }
                
                @media (max-width: 640px) {
                    .nav-menu {
                        display: none;
                    }
                    
                    .mobile-menu-button {
                        display: block;
                    }
                }
            </style>

        `;
    }
}

customElements.define('custom-navbar', CustomNavbar);