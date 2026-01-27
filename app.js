function route(e) {
  e.preventDefault()
  history.pushState({}, "", e.target.href)
  render()
}

window.onpopstate = render
render()

function render() {
  const path = location.pathname.replace("/", "")
  const app = document.getElementById("app")

  if (!path) {
    app.innerHTML = "<p>Pilih produk</p>"
    return
  }

  const product = PRODUCTS[path]
  if (!product) {
    app.innerHTML = "<h2>Produk tidak ditemukan</h2>"
    return
  }

  app.innerHTML = productTemplate(product)
  initOrder(product)
}
