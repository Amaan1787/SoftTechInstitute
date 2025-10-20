class IncludeHTML extends HTMLElement {
  connectedCallback() {
    const file = this.getAttribute('src');
    if (!file) return;
    
    fetch(file)
      .then(response => response.text())
      .then(html => {
        this.innerHTML = html;
      })
      .catch(error => {
        console.error('Failed to load:', file, error);
        this.innerHTML = '<!-- include failed -->';
      });
  }
}

customElements.define('include-html', IncludeHTML);
