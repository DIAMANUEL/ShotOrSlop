class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: linear-gradient(90deg, #1e293b 0%, #0f172a 100%);
                }
                
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                .social-icon {
                    transition: all 0.3s ease;
                }
                
                .social-icon:hover {
                    transform: translateY(-3px);
                    color: #818cf8;
                }
            </style>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);