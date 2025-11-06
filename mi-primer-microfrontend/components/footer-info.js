const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{display:block;background:#0f1724;color:#cfe9ff}
    .wrap{max-width:900px;margin:0 auto;padding:16px;display:flex;justify-content:space-between;align-items:center}
    small{opacity:.9}
    a{color:rgba(255,255,255,0.9);text-decoration:underline}
  </style>
  <div class="wrap">
    <small>© 2025 - Mi primer microfrontend</small>
    <nav aria-label="Enlaces de pie de página"><a href="#">Documentación</a></nav>
  </div>
`;

class FooterInfo extends HTMLElement{
  constructor(){
    super();
    const shadow = this.attachShadow({mode:'open'});
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('footer-info', FooterInfo);
