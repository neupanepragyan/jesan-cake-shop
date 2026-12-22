// Edit cakes here. To use a photo, add img:"images/name.jpg"
const cakes = [
  {
    id: "choco",
    name: "Chocolate cake",
    price: 900,
    c: "#f6bfd0",
    img: "images/choco.jpg",
  },
  {
    id: "velvet",
    name: "Red velvet",
    price: 1100,
    c: "#f6bfd0",
    img: "images/velvet.jpg",
  },
  {
    id: "forest",
    name: "Black forest",
    price: 850,
    c: "#f6bfd0",
    img: "images/forest.jpg",
  },
  {
    id: "butter",
    name: "Butterscotch",
    price: 800,
    c: "#f6bfd0",
    img: "images/butter.jpg",
  },
  {
    id: "fruit",
    name: "Fresh fruit",
    price: 1000,
    c: "#f6bfd0",
    img: "images/fruit.jpg",
  },
  {
    id: "pink",
    name: "Pink birthday cake",
    price: 900,
    c: "#f6bfd0",
    img: "images/pink.jpg",
  },
  {
    id: "rose",
    name: "Two-tier rose cake",
    price: 2500,
    c: "#f6bfd0",
    img: "images/rose.jpg",
  },
  { id: "doll", name: "Doll cake", price: 2200, c: "#f6bfd0", img: "images/doll.jpg" },
  { id: "cups", name: "Dessert cup", price: 250, c: "#f6bfd0", img: "images/cups.jpg" },
  {
    id: "slice",
    name: "Chocolate slice cake",
    price: 900,
    c: "#f6bfd0",
    img: "images/slice.jpg",
  },
  {
    id: "mothers",
    name: "Mother’s Day cake",
    price: 1000,
    c: "#f6bfd0",
    img: "images/mothers.jpg",
  },
  {
    id: "newyear",
    name: "New Year cake",
    price: 1800,
    c: "#f6bfd0",
    img: "images/newyear.jpg",
  },
  {
    id: "kids",
    name: "Kids’ theme cake",
    price: 2800,
    c: "#f6bfd0",
    img: "images/kids.jpg",
  },
  {
    id: "theme",
    name: "Two-tier cartoon cake",
    price: 2800,
    c: "#f6bfd0",
    img: "images/theme.jpg",
  },
  {
    id: "cartoon",
    name: "Cartoon face cake",
    price: 1200,
    c: "#f6bfd0",
    img: "images/cartoon.jpg",
  },
  {
    id: "pastry",
    name: "Cookies and pastries",
    price: 200,
    c: "#f6bfd0",
    img: "images/pastry.jpg",
  },
];
const $ = (s) => document.querySelector(s);
const load = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};
let cart = load();
const save = () => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch {}
  $("#count").textContent = cart.length;
};
const pic = (c) =>
  `<div class="pic" style="--c:${c.c};${c.img ? `background-image:url(${c.img})` : ""}"></div>`;
const clean = (s) => s.replace(/[&<>"]/g, (m) => `&#${m.charCodeAt(0)};`);
save();

const grid = $("#grid");
if (grid) {
  const show = (q) =>
    (grid.innerHTML =
      cakes
        .filter((c) => c.name.toLowerCase().includes(q))
        .slice(0, +grid.dataset.limit || 99)
        .map(
          (c) =>
            `<a class="card" href="cake.html?id=${c.id}">${pic(c)}<h3>${c.name}</h3>From Rs ${c.price}</a>`,
        )
        .join("") || "<p>No cakes match. Try another word.</p>");
  show("");
  $("#search")?.addEventListener("input", (e) => show(e.target.value.toLowerCase()));
}

if ($("#detail")) {
  const c =
    cakes.find((x) => x.id === new URLSearchParams(location.search).get("id")) ||
    cakes[0];
  $("#detail").innerHTML =
    `${pic(c)}<h1>${c.name}</h1><form id="add"><label ${["cups", "pastry"].includes(c.id) ? "hidden" : ""}>Size<select name="size"><option value="1">1 pound</option><option value="2">2 pounds</option><option value="3">3 pounds</option></select></label><label>Message on cake<input name="msg" maxlength="40"></label><p><b id="price">Rs ${c.price}</b></p><button class="btn">Add to cart</button> <span id="done" role="status"></span></form>`;
  const f = $("#add");
  f.size.onchange = () => ($("#price").textContent = "Rs " + c.price * f.size.value);
  f.onsubmit = (e) => {
    e.preventDefault();
    cart.push({
      name: c.name,
      size: +f.size.value,
      msg: f.msg.value,
      price: c.price * f.size.value,
    });
    save();
    $("#done").textContent = "Added to cart";
  };
}

if ($("#cart")) {
  const total = () => cart.reduce((t, i) => t + i.price, 0);
  const draw = () => {
    $("#order").hidden = !cart.length;
    $("#cart").innerHTML = cart.length
      ? cart
          .map(
            (i, n) =>
              `<div class="row"><span>${i.name}, ${i.size} ${["Dessert cup", "Cookies and pastries"].includes(i.name) ? "portion" : "lb"} ${i.msg ? `“${clean(i.msg)}”` : ""}</span><span>Rs ${i.price} <button data-n="${n}">Remove</button></span></div>`,
          )
          .join("") + `<h2>Total: Rs ${total()}</h2>`
      : `<p>Your cart is empty. <a href="menu.html">Choose a cake</a>.</p>`;
  };
  $("#cart").onclick = (e) => {
    if (e.target.dataset.n) {
      cart.splice(e.target.dataset.n, 1);
      save();
      draw();
    }
  };
  const f = $("#order");
  f.date.min = new Date(Date.now() + 864e5).toLocaleDateString("en-CA");
  f.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    const text = [
      "DEMO ORDER",
      ...cart.map(
        (i) =>
          `${i.name}, ${i.size} ${["Dessert cup", "Cookies and pastries"].includes(i.name) ? "portion" : "lb"}, message: ${i.msg || "none"}, Rs ${i.price}`,
      ),
      `Total: Rs ${total()}`,
      `${d.name}, ${d.phone}`,
      `${d.how} on ${d.date} ${d.address}`,
    ].join("\n");
    window.open("https://wa.me/9779828492338?text=" + encodeURIComponent(text), "_blank");
  };
  draw();
}
