const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{display:block}
    .card{background:linear-gradient(180deg,#fff,#f6fbff);border-radius:8px;padding:16px;border:1px solid rgba(30,136,229,0.06)}
    h3{margin:0 0 8px 0}
    ul{margin:0;padding-left:1.1rem;color:var(--muted)}
  </style>
  <section class="card" role="region" aria-label="Contenido secundario">
    <h3>Contenido secundario</h3>
    <p>Este es <code>&lt;content2-info&gt;</code>, un segundo microfrontend que puede cargar su propio estado o lógica.</p>
    <ul>
      <li>Elemento A</li>
      <li>Elemento B</li>
      <li>Elemento C</li>
    </ul>
  </section>
`;

class Content2Info extends HTMLElement{
  constructor(){
    super();
    const shadow = this.attachShadow({mode:'open'});
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('content2-info', Content2Info);
