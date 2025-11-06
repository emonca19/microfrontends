const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{display:block;background:linear-gradient(90deg,#1e88e5,#42a5f5);color:white}
    .wrap{max-width:900px;margin:0 auto;padding:20px 16px;display:flex;align-items:center;gap:12px}
    h1{margin:0;font-size:1.25rem}
    p{margin:0;opacity:.95}
  </style>
  <div class="wrap">
    <div class="logo" aria-hidden>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" />
        <path d="M7 12h10" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>
    <div>
      <h1>Mi primer microfrontend</h1>
      <p>Componente <code>&lt;header-info&gt;</code> — independiente y encapsulado</p>
    </div>
  </div>
`;

class HeaderInfo extends HTMLElement{
  constructor(){
    super();
    const shadow = this.attachShadow({mode:'open'});
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('header-info', HeaderInfo);
