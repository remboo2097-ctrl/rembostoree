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
    document.title = "RemboStore"
    app.innerHTML = "<p>Pilih produk di atas</p>"
    return
  }

  const product = PRODUCTS[path]
  if (!product) {
    app.innerHTML = "<h2>Produk tidak ditemukan</h2>"
    return
  }

  document.title = product.title + " | RemboStore"
  document.getElementById("meta-desc")
    .setAttribute("content", product.description)

  app.innerHTML = productTemplate(product)
  initOrder(product)
}

function productTemplate(p) {
  return `
  <div class="card">
    <h2>${p.title}</h2>
    <p>${p.description}</p>

    <form id="orderForm">
      <select id="item" required>
        <option value="">Pilih Produk</option>
        ${p.items.map(i =>
          `<option value="${i.name}|${i.price}">
            ${i.name} - Rp ${i.price.toLocaleString()}
          </option>`
        ).join("")}
      </select>

      <input id="name" placeholder="Nama" required>
      <input id="contact" placeholder="WhatsApp / Email" required>

      <button>Pesan</button>
    </form>

    <div id="pay" style="display:none">
      <p id="timer"></p>
      <img src="${p.qr}" width="200">
      <a id="waBtn">Konfirmasi WhatsApp</a>
    </div>
  </div>
  `
}

function initOrder(p) {
  const form = document.getElementById("orderForm")
  const pay = document.getElementById("pay")
  const waBtn = document.getElementById("waBtn")

  form.addEventListener("submit", e => {
    e.preventDefault()

    const [item, price] =
      document.getElementById("item").value.split("|")
    const name = document.getElementById("name").value
    const contact = document.getElementById("contact").value

    waBtn.href =
      `https://wa.me/${p.adminWa}?text=` +
      encodeURIComponent(
        `PESANAN REMBOSTORE
Nama: ${name}
Kontak: ${contact}
Produk: ${item}
Harga: Rp ${price}`
      )

    pay.style.display = "block"
    startTimer(p.timer)
  })
}

function startTimer(seconds) {
  let s = seconds
  const el = document.getElementById("timer")

  const t = setInterval(() => {
    el.textContent =
      Math.floor(s/60).toString().padStart(2,"0") + ":" +
      (s%60).toString().padStart(2,"0")
    if (--s < 0) clearInterval(t)
  }, 1000)
}
