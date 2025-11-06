const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{display:block}
    .card{background:var(--card);border-radius:8px;padding:16px}
    h2{margin:0 0 8px 0;color:var(--accent)}
    p{margin:0;color:var(--muted)}
  </style>
  <section class="card" role="region" aria-label="Contenido principal 1">
    <h2>Contenido principal</h2>
    <p>Soy el componente <code>&lt;content-info&gt;</code>. Puedo funcionar por mi cuenta y mostrar información propia. Este microfrontend está hecho como un Web Component que usa Shadow DOM para encapsular estilos.</p>
  </section>
`;

class ContentInfo extends HTMLElement{
  constructor(){
    super();
    const shadow = this.attachShadow({mode:'open'});
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('content-info', ContentInfo);
