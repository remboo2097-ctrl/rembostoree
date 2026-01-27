function route(event) {
  event.preventDefault();
  const path = event.target.getAttribute("href");
  window.history.pushState({}, "", path);
  renderPage();
}

function renderPage() {
  const app = document.getElementById("app");
  const path = window.location.pathname.replace("/", "");

  if (!path) {
    app.innerHTML = "";
    return;
  }

  const product = products[path];

  if (!product) {
    app.innerHTML = "<h2>Produk tidak ditemukan</h2>";
    return;
  }

  let optionsHTML = product.options
    .map(p => `<option>${p.name} - Rp ${p.price}</option>`)
    .join("");

  app.innerHTML = `
    <div style="margin-top:40px">
      <h2>${product.title}</h2>
      <select style="padding:10px;width:80%;max-width:400px">
        ${optionsHTML}
      </select>
    </div>
  `;
}

window.addEventListener("popstate", renderPage);
window.addEventListener("load", renderPage);
