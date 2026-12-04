const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const grid = document.querySelector("#products");
const status = document.querySelector("#catalog-status");
const template = document.querySelector("#product-template");
const bagDialog = document.querySelector("#bag");
const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 2 });

let products = [];
let categoryId = null;
const bag = readBag();

async function getJson(path) {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }
    return response.json();
}

function readBag() {
    try {
        const stored = JSON.parse(localStorage.getItem("tienda-y2k-bolsa") || "{}");
        return stored && typeof stored === "object" ? stored : {};
    } catch {
        return {};
    }
}

function renderBag() {
    const list = document.querySelector("#bag-items");
    list.replaceChildren();
    let count = 0;
    let total = 0;
    for (const product of products) {
        const quantity = bag[product.id];
        if (!product.available || !Number.isInteger(quantity) || quantity < 1) {
            continue;
        }
        count += quantity;
        total += quantity * product.price;
        const row = document.createElement("li");
        const text = document.createElement("span");
        text.textContent = quantity + " × " + product.name;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Quitar";
        remove.setAttribute("aria-label", "Quitar una unidad de " + product.name);
        remove.addEventListener("click", () => updateBag(product.id, -1));
        row.append(text, remove);
        list.append(row);
    }
    if (count === 0) {
        const empty = document.createElement("li");
        empty.textContent = "Tu bolsa está vacía.";
        list.append(empty);
    }
    document.querySelector("#bag-count").textContent = count;
    document.querySelector("#bag-total").textContent = money.format(total);
}

function updateBag(productId, amount) {
    const current = Number.isInteger(bag[productId]) ? bag[productId] : 0;
    const quantity = current + amount;
    if (quantity > 0) {
        bag[productId] = quantity;
    } else {
        delete bag[productId];
    }
    try {
        localStorage.setItem("tienda-y2k-bolsa", JSON.stringify(bag));
    } catch {
        // La bolsa sigue disponible en esta pestaña si el navegador bloquea el almacenamiento.
    }
    renderBag();
}

function renderProducts() {
    const query = search.value.trim().toLocaleLowerCase("es-CO");
    const visible = products.filter(product =>
        (categoryId === null || product.category.id === categoryId)
        && product.name.toLocaleLowerCase("es-CO").includes(query)
    );
    grid.replaceChildren();
    status.textContent = visible.length ? "" : "No encontramos prendas con estos filtros.";
    for (const product of visible) {
        const card = template.content.cloneNode(true);
        if (product.image) {
            const image = document.createElement("img");
            image.alt = product.name;
            image.loading = "lazy";
            image.addEventListener("error", () => image.remove(), { once: true });
            image.src = "/imagenes/" + encodeURIComponent(product.image);
            card.querySelector(".product-media").append(image);
        }
        card.querySelector(".product-category").textContent = product.category.name;
        card.querySelector("h3").textContent = product.name;
        card.querySelector(".price").textContent = money.format(product.price);
        const add = card.querySelector(".add-button");
        add.textContent = product.available ? "Agregar" : "Agotado";
        add.disabled = !product.available;
        add.setAttribute("aria-label", add.textContent + " " + product.name);
        add.addEventListener("click", () => updateBag(product.id, 1));
        grid.append(card);
    }
}

function addFilter(name, id) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(id === categoryId));
    button.addEventListener("click", () => {
        categoryId = id;
        for (const filter of filters.children) {
            filter.setAttribute("aria-pressed", String(filter === button));
        }
        renderProducts();
    });
    filters.append(button);
}

document.querySelector("#open-bag").addEventListener("click", () => bagDialog.showModal());
search.disabled = true;
renderBag();

async function startCatalog() {
    try {
        const [catalog, categories] = await Promise.all([getJson("/api/products"), getJson("/api/categories")]);
        products = catalog;
        filters.replaceChildren();
        addFilter("Todo", null);
        for (const category of categories) {
            addFilter(category.name, category.id);
        }
        search.disabled = false;
        search.addEventListener("input", renderProducts);
        renderProducts();
        renderBag();
    } catch {
        status.textContent = "No pudimos cargar el catálogo. Recarga la página para intentarlo de nuevo.";
    }
}

startCatalog();
