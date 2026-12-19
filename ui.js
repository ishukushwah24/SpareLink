const icons = {
  "map-pin":
    '<svg\n  class="lucide lucide-map-pin"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />\n  <circle cx="12" cy="10" r="3" />\n</svg>\n',
  moon: '<svg\n  class="lucide lucide-moon"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />\n</svg>\n',
  search:
    '<svg\n  class="lucide lucide-search"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n</svg>\n',
  "radio-tower":
    '<svg\n  class="lucide lucide-radio-tower"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />\n  <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />\n  <circle cx="12" cy="9" r="2" />\n  <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />\n  <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />\n  <path d="M9.5 18h5" />\n  <path d="m8 22 4-11 4 11" />\n</svg>\n',
  upload:
    '<svg\n  class="lucide lucide-upload"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 3v12" />\n  <path d="m17 8-5-5-5 5" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n</svg>\n',
  inbox:
    '<svg\n  class="lucide lucide-inbox"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />\n  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />\n</svg>\n',
  disc: '<svg\n  class="lucide lucide-disc"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="12" r="10" />\n  <circle cx="12" cy="12" r="2" />\n</svg>\n',
  cable:
    '<svg\n  class="lucide lucide-cable"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />\n  <path d="M17 21v-2" />\n  <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />\n  <path d="M21 21v-2" />\n  <path d="M3 5V3" />\n  <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />\n  <path d="M7 5V3" />\n</svg>\n',
  radar:
    '<svg\n  class="lucide lucide-radar"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />\n  <path d="M4 6h.01" />\n  <path d="M2.29 9.62a10 10 0 1 0 19.02-1.27" />\n  <path d="M16.24 7.76a6 6 0 1 0-8.01 8.91" />\n  <path d="M12 18h.01" />\n  <path d="M17.99 11.66a6 6 0 0 1-2.22 5.01" />\n  <circle cx="12" cy="12" r="2" />\n  <path d="m13.41 10.59 5.66-5.66" />\n</svg>\n',
  cog: '<svg\n  class="lucide lucide-cog"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M11 10.27 7 3.34" />\n  <path d="m11 13.73-4 6.93" />\n  <path d="M12 22v-2" />\n  <path d="M12 2v2" />\n  <path d="M14 12h8" />\n  <path d="m17 20.66-1-1.73" />\n  <path d="m17 3.34-1 1.73" />\n  <path d="M2 12h2" />\n  <path d="m20.66 17-1.73-1" />\n  <path d="m20.66 7-1.73 1" />\n  <path d="m3.34 17 1.73-1" />\n  <path d="m3.34 7 1.73 1" />\n  <circle cx="12" cy="12" r="2" />\n  <circle cx="12" cy="12" r="8" />\n</svg>\n',
  "toggle-left":
    '<svg\n  class="lucide lucide-toggle-left"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="9" cy="12" r="3" />\n  <rect width="20" height="14" x="2" y="5" rx="7" />\n</svg>\n',
  "circle-dot":
    '<svg\n  class="lucide lucide-circle-dot"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="12" r="1" />\n  <circle cx="12" cy="12" r="10" />\n</svg>\n',
  "arrow-right":
    '<svg\n  class="lucide lucide-arrow-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="18"\n  height="18"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n</svg>\n',
};
const $ = (id) => document.getElementById(id),
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
document
  .querySelectorAll("[data-i]")
  .forEach((el) => (el.innerHTML = icons[el.dataset.i]));
let sup = false,
  hist = false,
  category = "All",
  data = { parts: [], orders: [] },
  timer,
  last = "",
  busy = false;
const money = (v) => "₹" + v.toLocaleString("en-IN"),
  shop = () => me?.shop || "All",
  norm = (x) => x.toLowerCase().replace(/[\s-]+/g, "");
const types = {
  Bearing: "circle-dot",
  Belt: "cable",
  Sensor: "radar",
  Valve: "disc",
  Relay: "toggle-left",
};
const type = (p) =>
  Object.keys(types).find((k) =>
    p.name.toLowerCase().includes(k.toLowerCase()),
  ) || "Other";
function notice(t) {
  clearTimeout(timer);
  $("toast").textContent = t;
  $("toast").hidden = false;
  timer = setTimeout(() => ($("toast").hidden = true), 3200);
}
// Supplier-only inventory filter, independent of buyer search and quantity.
function mountStockSearch() {
  if ($("stockSearch")) return;
  const holder = document.createElement("div");
  holder.id = "stockSearch";
  holder.className = "row";
  holder.style.marginTop = "14px";
  holder.innerHTML = `<div class="row" style="flex:1;min-width:150px;flex-wrap:nowrap;border:1px solid var(--line);background:var(--card);border-radius:12px;padding-left:13px">${icons.search}<input type="search" id="stockQuery" aria-label="Search inventory" placeholder="Search inventory by name or part code" style="flex:1;width:0;border:0;padding-left:0"></div><button id="clearStock" type="button">Reset</button>`;
  $("filters").before(holder);
  $("stockQuery").oninput = draw;
  $("clearStock").onclick = () => {
    $("stockQuery").value = "";
    category = "All";
    draw();
    $("stockQuery").focus();
  };
}
function switchTo() {
  sup = me.role === "Supplier";
  hist = false;
  category = "All";
  $("headline").textContent = sup ? "Manage inventory" : "Find parts nearby";
  $("tools").hidden = $("sort").hidden = sup;
  $("management").hidden = !sup;
  if (sup) mountStockSearch();
  if ($("stockSearch")) $("stockSearch").hidden = !sup;
  initGeo();
  $("scanTools").hidden = sup;
  $("quick").innerHTML = sup
    ? "Update available units after setting aside reserved stock."
    : "Try " +
      ["6205-2RS", "Sensor", "Drive belt"]
        .map((v) => `<button data-search="${v}">${v}</button>`)
        .join("");
  draw();
}
document.body.classList.toggle("dark", localStorage.theme === "dark");
$("theme").onclick = () =>
  (localStorage.theme = document.body.classList.toggle("dark")
    ? "dark"
    : "light");
$("sort").onchange = draw;
$("active").onclick = () => {
  hist = false;
  draw();
};
$("historyTab").onclick = () => {
  hist = true;
  draw();
};
$("q").oninput = $("qty").oninput = () => {
  category = "All";
  draw();
};
async function refresh() {
  try {
    const res = await fetch(
      sessionStorage.factoryView === "sell" ? "/data?mode=sell" : "/data",
    );
    if (res.status === 401) {
      if (me) location.reload();
      return;
    }
    if (!res.ok) throw Error();
    const raw = await res.text();
    if (raw !== last) {
      data = JSON.parse(raw);
      if (
        me &&
        (me.id !== data.me.id ||
          me.role !== data.me.role ||
          !!me.factory !== !!data.me.factory)
      ) {
        location.reload();
        return;
      }
      let fresh = !me;
      const oldArea = me?.area;
      me = data.me;
      renderAccount();
      if (me.role === "Admin") {
        last = raw;
        adminRender(fresh);
        return;
      }
      if (fresh) switchTo();
      else if (
        !sup &&
        oldArea !== me.area &&
        originName.endsWith("area estimate")
      )
        originDefault();
      last = raw;
      draw();
    }
    $("live").textContent = "●  Synced";
  } catch {
    $("live").textContent = "Offline";
  }
}
function draw() {
  renderInbox();
  if (!$("insights").hidden) renderAnalytics();
  let parts = data.parts.filter((p) => !sup || p.shop === shop());
  const requests = data.orders.filter(
    (o) => !sup || o.shop === shop() || o.shop === "All",
  );
  let count = requests.filter((o) =>
    ["Reserved", "Pending", "On loan"].includes(o.status),
  ).length;
  $("jump").textContent = "View requests (" + count + ") ↓";
  $("active").textContent = "Active (" + count + ")";
  $("active").className = hist ? "" : "selected";
  $("historyTab").className = hist ? "selected" : "";
  $("orders").innerHTML =
    requests
      .filter(
        (o) => hist !== ["Reserved", "Pending", "On loan"].includes(o.status),
      )
      .map((o) => {
        let p = parts.find((p) => p.code === o.code && p.shop === shop());
        let action = (a, t, cls = "solid") =>
          `<button class="${cls}" data-do="${a}" data-id="${o.id}">${t}</button>`;
        let buttons = "";
        if (o.status === "On loan")
          buttons = sup
            ? action("return", "Confirm return")
            : "<p>Return to the supplier by the due date.</p>";
        else if (!hist) {
          if (!sup)
            buttons =
              (o.status === "Reserved"
                ? action("collect", "Mark collected")
                : "") + action("cancel", "Cancel", "");
          else if (o.status === "Pending")
            buttons =
              (p && p.qty >= o.qty && o.qty >= p.minimum
                ? o.shop === "All"
                  ? action(
                      "quote",
                      o.offers.length ? "Update offer" : "Send offer",
                    )
                  : action("confirm", "Confirm stock")
                : "<p>Matching stock needed</p>") +
              (o.shop === "All" ? "" : action("decline", "Decline", ""));
        }
        return `<div class=order><div class=row><b>${o.sos || o.shop === "All" ? "SOS · " : ""}${esc(o.code)}</b><small>${o.status}</small></div><p>#${o.id} · ${sup ? esc(o.buyer) : o.shop === "All" ? "All suppliers" : company(o.shop)} · ${o.qty} units ${o.rate ? "· " + money(o.qty * o.rate) : ""}</p><p>${o.created ? new Date(o.created * 1000).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Imported from v1"}</p>${extraDetails(o)}<div class=row>${buttons}${o.shop === "All" ? "" : chatButton(o, o.shop)}</div></div>`;
      })
      .join("") ||
    `<div class=empty>${icons.inbox}<b>${hist ? "No history yet" : "No active requests"}</b><p>${hist ? "Closed requests appear here." : sup ? "Incoming requests will appear here." : "Request a part or broadcast an SOS."}</p></div>`;
  let confirmed = requests.filter(
    (o) => o.created && o.reserved && o.status !== "Cancelled",
  );
  let avg = confirmed.length
    ? Math.round(
        confirmed.reduce((a, o) => a + o.reserved - o.created, 0) /
          confirmed.length,
      )
    : null;
  $("metrics").innerHTML =
    `<b>${sup ? "Stock health" : "Sourcing activity"}</b><div class=stats>${(sup
      ? [
          [parts.length, "Listings"],
          [parts.filter((p) => p.qty < 3).length, "Below 3 units"],
        ]
      : [
          [
            requests.filter((o) => o.status === "Collected").length,
            "Collected",
          ],
          [avg === null ? "—" : avg + "s", "Avg. time to reserve"],
        ]
    )
      .map(([v, l]) => `<div><b>${v}</b><p>${l}</p></div>`)
      .join("")}</div>`;
  let query = norm($(sup ? "stockQuery" : "q").value),
    qty = Number($("qty").value);
  let options = [
    "All",
    "Surplus",
    "Loan available",
    ...new Set(parts.map(type).sort()),
  ];
  $("filters").innerHTML = options
    .map(
      (c) =>
        `<button data-filter="${c}" class="${category === c ? "selected" : ""}">${c === "All" ? "All parts" : c}</button>`,
    )
    .join("");
  sync11(parts);
  const smart = buildQuery(sup ? "" : $("q").value);
  let candidates = parts.filter(
    (p) =>
      matches11(p) &&
      (category === "All" ||
        category === type(p) ||
        (category === "Surplus" && p.surplus) ||
        (category === "Loan available" && p.lend)) &&
      (sup
        ? norm(p.code).includes(query) ||
          norm(p.name + " " + p.brand + " " + p.maker).includes(query) ||
          $("stockQuery")
            .value.trim()
            .split(/\s+/)
            .every((word) => norm(p.name + " " + p.code).includes(norm(word)))
        : insideRadius(p.shop) &&
          qty >= 1 &&
          Number.isInteger(qty) &&
          (norm(p.code).includes(query) ||
            norm(p.name + " " + p.brand + " " + p.maker).includes(query) ||
            smart(p))),
  );
  if (!sup) mapResults(candidates, qty);
  let results = candidates.filter((p) => sup || savedOnly11 || p.qty >= qty);
  let score = (p) =>
    sup
      ? p.qty
      : {
          km: distanceTo(p.shop),
          price: p.price,
          stock: -p.qty,
        }[$("sort").value];
  results.sort((a, b) => score(a) - score(b) || a.code.localeCompare(b.code));
  $("heading").textContent =
    (sup ? "Inventory" : "Available parts") + " · " + results.length;
  $("list").innerHTML =
    results
      .map(
        (p) =>
          `<article>${photo(p)}<div><b>${esc(p.code)}</b><p>${esc(p.name)}</p><p>${esc(p.brand)}</p></div><div>${company(p.shop)}${data.directory[p.shop].approved ? " <small>Verified supplier</small>" : ""}<p>${distanceLabel(p.shop)}</p>${sup ? "" : directions(p.shop)}<p></p></div><div><b>${money(p.price)}</b> / unit<p class=green>${p.qty} in stock</p></div><button class=solid data-part="${p.id}" ${!sup && p.qty < p.minimum ? "disabled" : ""}>${sup ? "Edit" : "Request " + icons["arrow-right"]}</button>${tools11(p)}${listingInfo(p)}</article>`,
      )
      .join("") ||
    (sup
      ? "<div class=panel>No inventory matches. Reset the search and filters, or add a part.</div>"
      : "<div class=panel>No matches. Check quantity or broadcast the exact part code.</div>");
  if (!sup && !results.length && query.length >= 3 && /^[a-z]+$/.test(query)) {
    let near = options.find(
      (v) => v !== "All" && difference(query, norm(v)) <= 2,
    );
    if (near)
      $("list").insertAdjacentHTML(
        "beforeend",
        `<button data-search="${near}">Search for “${near}”?</button>`,
      );
  }
}
function difference(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let next = [i];
    for (let j = 1; j <= b.length; j++)
      next.push(
        Math.min(
          next[j - 1] + 1,
          row[j] + 1,
          row[j - 1] + Number(a[i - 1] !== b[j - 1]),
        ),
      );
    row = next;
  }
  return row[b.length];
}

const field = (label, name, value = "", attrs = "") =>
  `<div>${label}<input required name="${name}" aria-label="${label}" value="${esc(value)}" ${attrs}></div>`;
const amount = "type=number min=1 max=100000";
function show(title, content, button, payload) {
  let form = $("form");
  form.innerHTML = `<h2>${title}</h2>${content}<p id=err role=alert></p><button class=solid>${button}</button>`;
  $("modal").showModal();
  if (["register", "profile"].includes(payload.action)) pickupFields(form);
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    let btn = form.querySelector("button.solid");
    btn.disabled = true;
    try {
      let obj = Object.fromEntries(new FormData(form));
      if (form.elements.picture) Object.assign(obj, await form.elements.picture.galleryData());
      delete obj.picture;
      if(obj.proof){obj.document=await encodePhoto(obj.proof);delete obj.proof;}
      if (obj.file) obj = { csv: await obj.file.text() };
      let res = await fetch("/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actor: me?.id,
          shop: shop(),
          ...payload,
          ...obj,
        }),
      });
      let msg = await res.json();
      if (!res.ok) {
        $("err").textContent = msg;
        return;
      }
      if(["login","register","demo"].includes(payload.action))await ensureLogin13(msg);
      $("modal").close();
      if(payload.action==="resetStart"){
        reset13(obj.email.trim(),"finish",msg==="terminal");
        return;
      }
      if(payload.action==="resetFinish"){
        auth(false,payload.email);notice(msg);
        return;
      }
      hist = false;
      category = "All";
      last = "";
      if (
        ["register", "login", "demo", "enableFactory"].includes(payload.action)
      ) {
        sessionStorage.factoryView =
          payload.action === "enableFactory" && me.role === "Supplier"
            ? "sell"
            : "buy";
        location.reload();
        return;
      }
      await refresh();
      notice(msg);
    } catch (error) {
      $("err").textContent = error.message;
    } finally {
      busy = false;
      btn.disabled = false;
    }
  };
}
$("closeModal").onclick = () => $("modal").close();
function edit(p = {}) {
  show(
    p.id ? "Edit listing" : "Add part",
    `<p>${company(shop())} · Saving an existing code replaces its available quantity and price.</p>` +
      field(
        "Part code",
        "code",
        p.code,
        "maxlength=50 " + (p.id ? "readonly" : ""),
      ) +
      field("Name", "name", p.name, "maxlength=80") +
      field("Available units", "qty", p.qty, "type=number min=0 max=100000") +
      field(
        "Unit price (₹)",
        "price",
        p.price,
        "type=number min=1 max=100000000",
      ) +
      fields11(p) +
      flags(p) +
      '<section id="galleryEdit"><b id="galleryCount"></b><div id="previews"></div><div class=row><button type=button id="morePhotos">+ Add More Images</button><button type=button id="demoPhoto">Use demo image</button></div><input type=file hidden multiple name=picture accept="image/jpeg,image/png,image/webp"><small id="galleryHint"></small></section>',
    "Save stock",
    { action: "stock" },
  );
  setupGallery(p);
}
$("add").onclick = () => edit();
$("upload").onclick = () =>
  show(
    "Import inventory",
    `<p>Upload a UTF-8 CSV for ${company(shop())}. Existing codes are updated. A bad row cancels the entire import. Maximum 500 rows.</p><a download href="/sample.csv">Download CSV template</a><input required type=file name=file accept=".csv">`,
    "Import stock",
    { action: "import" },
  );
$("sos").onclick = () =>
  show(
    "Broadcast SOS",
    "<p>All suppliers in this network will see this request. Compare offers and choose one to reserve stock. Offers expire after 30 minutes.</p>" +
      field("Exact part code", "code", $("q").value, "maxlength=50") +
      field("Units", "qty", $("qty").value, amount),
    "Send SOS",
    { action: "request", shop: "All" },
  );
document.addEventListener("click", (e) => {
  const el = e.target.closest("button");
  if (!el) return;
  const d = el.dataset;
  if (d.offer) return reviewOffer(d);
  if (d.verify) {
    const p = data.parts.find((x) => x.id == d.verify);
    return show(
      "Verify available stock",
      "<b>" +
        esc(p.code) +
        " · " +
        p.qty +
        " available</b><p>Confirm only after counting the available units. Use Edit if the quantity differs.</p>",
      "Confirm quantity",
      { action: "verify", id: p.id, qty: p.qty },
    );
  }
  if (d.zoom) {
    detail11(+d.zoom);
    return;
  }
  if (d.search) {
    $("q").value = d.search;
    category = "All";
    draw();
  }
  if (d.filter) {
    category = d.filter;
    draw();
  }
  if (d.part) {
    $("details11").close();
    let p = data.parts.find((p) => p.id == d.part),
      qty = Number($("qty").value);
    if (!p) return notice("Listing no longer available.");
    if (sup) return edit(p);
    if (qty < p.minimum) {
      $("qty").value = p.minimum;
      qty = p.minimum;
      draw();
    }
    if (!Number.isInteger(qty) || qty > p.qty)
      return notice("Check quantity and stock.");
    show(
      "Request stock",
      `<b>${esc(p.code)} · ${esc(p.name)}</b><p>${company(p.shop)} · ${qty} × ${money(p.price)}</p><b>Total ${money(qty * p.price)}</b><p>Minimum order · ${p.minimum} units. Stock is reserved when the supplier confirms.</p>` +
        (p.lend
          ? "<div>Request type<select name=days><option value=0>Purchase</option><option value=1>Loan · 1 day</option><option value=7>Loan · 7 days</option><option value=14>Loan · 14 days</option><option value=30>Loan · 30 days</option></select><p>For loans, the total shown is the fee for the entire period. The period starts at collection.</p></div>"
          : ""),
      "Send request",
      { action: "request", qty, shop: p.shop, price: p.price, code: p.code },
    );
  }
  if (d.do) {
    let o = data.orders.find((o) => o.id == d.id),
      p = data.parts.find((p) => p.shop === shop() && p.code === o.code);
    if (d.do === "quote")
      return show(
        "Offer for " + esc(o.code),
        "<p>" +
          o.qty +
          " units · No reservation until the buyer accepts. Valid for 30 minutes.</p>" +
          field(
            "Price per unit (₹)",
            "price",
            o.offers[0]?.price || p.price,
            "type=number min=1 max=100000000",
          ) +
          field(
            "Minutes until pickup after acceptance",
            "minutes",
            o.offers[0]?.minutes || 30,
            "type=number min=1 max=1440",
          ),
        "Send offer",
        { action: "quote", id: o.id },
      );
    if (d.do === "return")
      return show(
        "Confirm physical return",
        "<p>Have all " +
          o.qty +
          " units of " +
          esc(o.code) +
          " been received and checked? This restores available stock.</p>",
        "Confirm return",
        { action: "return", id: o.id },
      );
    let title = {
      confirm: "Reserve stock",
      cancel: "Cancel request",
      collect: "Mark collected",
      decline: "Decline request",
    }[d.do];
    show(
      title,
      `<p>#${o.id} · ${esc(o.code)} · ${o.qty} units</p><b>${d.do === "confirm" ? company(shop()) + " · " + money(p.price * o.qty) : company(o.shop)}</b><p>${d.do === "cancel" && o.status === "Reserved" ? "The units will return to available stock." : d.do === "collect" ? "Confirm that the parts have been picked up." : "Confirm this change to the request."}</p>`,
      title,
      { action: d.do, id: o.id },
    );
  }
});
let me = null;
function company(key) {
  return esc(data.directory?.[key]?.company || key);
}
const samples = [
  "6205-2RS",
  "6204-ZZ",
  "A42",
  "M18",
  "V12",
  "K24",
  "BR-88",
  "CX-10",
];
function photo(p, large = false) {
  let slot = samples.indexOf(p.code);
  let demo = me.demo && slot >= 0;
  if (!p.version && !demo)
    return "<div class=symbol>" + icons[types[type(p)] || "cog"] + "</div>";
  let css = p.version
    ? "background-image:url(/photo/" + p.version + ")"
    : "background-image:url(/parts.png);background-size:300%;background-position:" +
      (slot % 3) * 50 +
      "% " +
      Math.floor(slot / 3) * 50 +
      "%";
  return large
    ? '<div class=zoom style="' + css + '"></div>'
    : '<button class=thumb data-zoom="' +
        p.id +
        '" aria-label="View ' +
        esc(p.code) +
        ' photo" style="' +
        css +
        '"></button>';
}
async function encodePhoto(file) {
  if (
    file.size > 12000000 ||
    !["image/jpeg", "image/png", "image/webp"].includes(file.type)
  )
    throw Error("Choose JPEG, PNG or WebP under 12 MB.");
  let img = await createImageBitmap(file);
  let canvas = document.createElement("canvas"),
    scale = Math.min(1, 1000 / Math.max(img.width, img.height));
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  let c = canvas.getContext("2d");
  c.fillStyle = "white";
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close();
  return canvas.toDataURL("image/jpeg", 0.88).split(",")[1];
}
function profileFields() {
  return (
    field("Company name", "company", me?.company || "", "maxlength=45") +
    "<div>Industrial area<select name=area>" +
    Object.keys(centers)
      .map(
        (a) =>
          "<option " +
          (a === me?.area ? "selected" : "") +
          ">" +
          a +
          "</option>",
      )
      .join("") +
    "</select></div>"
  );
}
function reset13(email,stage="start",local=false) {
  if(stage==="start"){
    show("Forgot password?",
      "<p>Use the email you registered with SpareLink. This works for Buyer, Supplier and Factory accounts.</p>"+
      field("Email","email",email,"type=email autocomplete=email maxlength=160")+
      '<button type=button class=link13 id=back13>Back to sign in</button>',
      "Send reset code",{action:"resetStart"});
    $("back13").onclick=()=>auth(false,$("form").elements.email.value);
  }else{
    show("Choose a new password",
      "<p>"+(local?"Local test · Read the code in your Python terminal.":"If an eligible account exists, check the inbox and spam folder for "+esc(email)+".")+
      " The code expires in 10 minutes.</p>"+
      field("Reset code","pin","","inputmode=numeric autocomplete=one-time-code pattern=[0-9]{6} maxlength=6")+
      field("New password · 12+ characters","password","","type=password minlength=12 maxlength=128 autocomplete=new-password")+
      field("Repeat new password","again","","type=password minlength=12 maxlength=128 autocomplete=new-password")+
      '<button class=link13 type=button id=back13>Change email or request another code</button>',
      "Reset password",{action:"resetFinish",email});
    $("back13").onclick=()=>reset13(email);
  }
}
async function ensureLogin13(login) {
  const res=await fetch('/session-check',{credentials:'same-origin',cache:'no-store'});
  if(!res.ok || (await res.json())?.id!==login?.signedIn)
    throw Error("SpareLink could not keep you signed in. Allow cookies for this site, close other SpareLink tabs and retry in a new window.");
}
let googleLoader13;
async function renderGoogle13(){
  const slot=$("google13");
  const fallback=(text)=>{slot.textContent=text;slot.classList.add("off13");};
  try{
    const cfg=await (await fetch("/auth-config",{cache:"no-store"})).json();
    if(!cfg.googleClientId)return fallback("Google sign-in is awaiting setup. Use email or Forgot password.");
    if(!window.google?.accounts?.id){
      googleLoader13 ||= new Promise((resolve,reject)=>{
        const script=document.createElement("script");
        script.src="https://accounts.google.com/gsi/client";
        script.async=true;script.onload=resolve;script.onerror=reject;
        document.head.append(script);
      });
      await googleLoader13;
    }
    if(!slot.isConnected)return;
    slot.replaceChildren();
    google.accounts.id.initialize({
      client_id:cfg.googleClientId,nonce:cfg.nonce,auto_select:false,
      callback:async({credential})=>{
        if(!slot.isConnected||!$("modal").open||busy)return;
        busy=true;
        try{
          const res=await fetch("/data",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"google",credential})});
          if(!res.ok)throw Error(await res.json());
          await ensureLogin13(await res.json());
          sessionStorage.factoryView="buy";
          $("modal").close();
          last="";
          await refresh();
          if(!me)location.reload();
        }catch(e){
          if(slot.isConnected){$("err").textContent=e.message;renderGoogle13();}
        }finally{busy=false;}
      }
    });
    google.accounts.id.renderButton(slot,{type:"standard",theme:"outline",text:"continue_with",size:"large",shape:"pill",width:Math.min(330,slot.clientWidth)});
  }catch{
    googleLoader13=null;fallback("Google sign-in unavailable. Use email or Forgot password.");
  }
}
function auth(reg,email="") {
  show(
    reg ? "Create account" : "Welcome back",
    (reg
      ? profileFields() +
        "<div>Role<select name=role><option>Buyer</option><option>Supplier</option><option>Factory</option></select></div><p>Factory accounts can buy, borrow, sell and lend with one login.</p>"
      : "") +
      field("Email", "email", email, "type=email autocomplete=username") +
      field(
        "Password · 10+ characters",
        "password",
        "",
        "type=password minlength=10 maxlength=128 autocomplete=" +
          (reg ? "new-password" : "current-password"),
      ) +
      (reg ? "<p>Accounts belong to this server. Demo data is separate.</p>" :
        '<button class=link13 id=forgot13 type=button>Forgot password?</button>'),
    reg ? "Create account" : "Sign in",
    { action: reg ? "register" : "login" },
  );
  if(!reg){
    $("forgot13").onclick=()=>reset13($("form").elements.email.value);
    $("form").insertAdjacentHTML("beforeend",'<div class=or13>or</div><div id=google13>Checking Google sign-in…</div>');
    renderGoogle13();
  }
}
function renderRoleBadge() {
  const badge = $("badge");
  const label = document.createElement("span");
  label.className = "roleLabel";
  label.textContent = me.role + " Dashboard";
  const details = document.createElement("span");
  details.textContent = me.role === "Admin"
    ? "#" + me.id
    : [me.factory && "Factory", me.area, me.demo && "Demo"].filter(Boolean).join(" · ");
  badge.dataset.role = me.role;
  badge.replaceChildren(label, details);
}

function renderAccount() {
  document.body.classList.toggle("signed", !!me);
  if (!me) return;
  review12();
  $("upgrade10").hidden = !!me.demo || !!me.factory || me.role === "Admin";
  $("factoryBar").hidden = !me.factory;
  if (me.factory) {
    const selling = me.role === "Supplier";
    $("factoryName").textContent = me.company;
    $("modeHint").textContent = selling
      ? "Manage your listings, incoming requests and returns."
      : "Find stock at other businesses and track your purchases and loans.";
    for (const [id, selected, label] of [
      ["buy10", !selling, "Buy / Borrow"],
      ["sell10", selling, "Sell / Lend"],
    ]) {
      $(id).setAttribute("aria-pressed", String(selected));
      $(id).textContent =
        label + (!selected && me.otherUnread ? " · " + me.otherUnread : "");
    }
  }
  $("account").textContent = me.company;
  renderRoleBadge();
  $("sort").options[0].textContent = "Nearest first";
  $("foot").textContent = me.demo
    ? "Local demo · Illustrative AI images and sample pickup pins. Verify specifications before ordering."
    : "SpareLink · Supplier photos and stock are self-reported. Verify specifications before ordering.";
}
$("account").onclick = () => {
  if (me.demo)
    return notice("Demo profile · Register to edit your own company.");
  show(
    "Company settings",
    "<p>" +
      esc(me.email) +
      " · " +
      (me.factory ? "Factory" : me.role) +
      "</p>" +
      profileFields(),
    "Save profile",
    { action: "profile" },
  );
};
$("leave").onclick = () => {
  const box=$("exit12");
  $("exitName12").textContent=me.company+" · "+me.role;
  $("exitError12").textContent="";
  box.showModal();
  $("stay12").focus();
};
$("stay12").onclick = () => $("exit12").close();
$("confirm12").onclick = async () => {
  const btn=$("confirm12"), box=$("exit12");
  btn.disabled=$("stay12").disabled=true;
  box.oncancel=e=>e.preventDefault();
  try {
    const res=await fetch("/data",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout"})});
    if(!res.ok)throw Error();
    sessionStorage.removeItem("factoryView");
    location.replace("/");
  } catch {
    $("exitError12").textContent="Unable to sign out. Check your connection and try again.";
  } finally {
    btn.disabled=$("stay12").disabled=false;
    box.oncancel=null;
  }
};
function review12(){
  const bar=$("review12");
  bar.hidden=!!me.demo || me.role==="Admin" || (me.confirmed && !me.shop);
  if(bar.hidden)return;
  const local=me.emailMode==="terminal";
  $("reviewBtn12").hidden=me.emailMode==="pending"&&!me.confirmed;
  if($("reviewBtn12").hidden){
    $("reviewLabel12").textContent="Registration received · Verification pending";
    $("reviewNote12").textContent="Email delivery is not configured yet. Your account is saved. Check back when the administrator enables email verification.";
    return;
  }
  $("reviewLabel12").textContent=!me.confirmed ? (local?"Check your account · Local test":"Verify your email") :
    me.approved?"Supplier approved":me.submitted?"Business proof submitted · Awaiting review":"Submit business proof";
  $("reviewNote12").textContent=!me.confirmed ? (local?"Test codes appear in the Python terminal. No email is sent.":me.email) :
    me.approved?"Your company has been reviewed.":"An administrator checks your business details before approval.";
  $("reviewBtn12").textContent=!me.confirmed?"Enter code":me.submitted?"Replace proof":"Upload proof";
}
$("reviewBtn12").onclick=()=>{
  if(!me.confirmed){
    const local=me.emailMode==="terminal";
    show(local?"Local code check":"Verify email",
      '<p>'+esc(me.email)+'</p><button type=button id="send12">'+(local?'Generate test code':'Send email code')+'</button><p id="sent12" role=status>Code expires after 10 minutes.</p>'+
      field("Six-digit code","pin","","inputmode=numeric autocomplete=one-time-code minlength=6 maxlength=6"),
      "Confirm code",{action:"confirmEmail"});
    const send=$("send12"), msg=$("sent12");
    send.onclick=async()=>{
      send.disabled=true;
      try{
        const res=await fetch("/data",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"sendCode",actor:me.id})});
        msg.textContent=await res.json();
      }catch{msg.textContent="Unable to connect."}
      finally{send.disabled=false;}
    };
  }else{
    show("Business proof",'<p>Upload one business registration image for manual review. Hide personal IDs, account numbers and unrelated details. Use a sample for tests. Only admins can open this document.</p><input required name=proof type=file accept="image/jpeg,image/png,image/webp"><p>Replacing proof resets approval.</p>',"Submit for review",{action:"submitProof"});
  }
};
$("demo").onclick = () =>
  show(
    "Explore sample data",
    "<p>Choose a shared demo account. Use a private browser window for the other role.</p><select name=uid><option value=1>Buyer · Metro Works</option><option value=2>Supplier · Hingna</option><option value=3>Supplier · Wadi</option><option value=4>Supplier · Butibori</option><option value=factory>Factory · Vidarbha Works</option></select>",
    "Open dashboard",
    { action: "demo" },
  );
$("sign").onclick = () => auth(false);
$("register").onclick = $("start").onclick = () => auth(true);
$("home").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
$("req").onclick = () =>
  document.querySelector("aside").scrollIntoView({ behavior: "smooth" });

refresh();
setInterval(refresh, 2500);
setInterval(() => {
  if (me && me.role !== "Admin" && data.orders.some((o) => o.offers.length))
    draw();
}, 60000);
$("jump").onclick = () =>
  document.querySelector("aside").scrollIntoView({ behavior: "smooth" });
function stamp(sec) {
  return new Date(sec * 1000).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
function displayOffers(o) {
  if (o.status !== "Pending" || o.shop !== "All") return "";
  if (!o.offers.length) return sup ? "" : "<p>Waiting for supplier offers…</p>";
  const cheapest = Math.min(
    ...o.offers
      .filter((q) => q.available && Date.now() < (q.created + 1800) * 1000)
      .map((q) => q.price),
  );
  return (
    "<div class=offers>" +
    o.offers
      .map((q) => {
        let left = Math.ceil((q.created + 1800 - Date.now() / 1000) / 60);
        const reason = !q.available
          ? "Stock unavailable"
          : left <= 0
            ? "Expired"
            : "";
        return `<section class=offer><div class=row><b>${company(q.shop)}</b>${!reason && !sup && q.price === cheapest && o.offers.length > 1 ? "<small>Lowest price</small>" : ""}</div><p>${o.qty} × ${money(q.price)} · <b>${money(q.price * o.qty)}</b> total</p><p>Pickup in ${q.minutes} min after acceptance</p><p>${reason || "Expires in " + left + " min"} · ${data.directory[q.shop].completed} completed orders</p>${sup ? '<button data-offer="' + q.id + '" data-order="' + o.id + '">Withdraw</button>' : reason ? "" : '<button class=solid data-offer="' + q.id + '" data-order="' + o.id + '">Accept offer</button>'}${chatButton(o, q.shop)}</section>`;
      })
      .join("") +
    "</div>"
  );
}
function extraDetails(o) {
  return (
    (o.pickup ? "<p>Estimated pickup · " + stamp(o.pickup) + "</p>" : "") +
    (o.days
      ? "<p>Loan · " +
        o.days +
        " days" +
        (o.due ? " · Due " + stamp(o.due) : "") +
        "</p>"
      : "") +
    (o.returned ? "<p>Received " + stamp(o.returned) + "</p>" : "") +
    displayOffers(o)
  );
}
function listingInfo(p) {
  const age = p.verified ? (Date.now() / 1000 - p.verified) / 3600 : Infinity;
  return `<div class="extra row">${p.surplus ? "<small>Surplus</small>" : ""}${p.lend ? "<small>Loan available</small>" : ""}<span>${p.verified ? (age > 24 ? "Recheck stock · " : "Supplier checked · ") + stamp(p.verified) : "Stock not yet verified"}</span>${sup ? '<button data-verify="' + p.id + '">Verify stock</button>' : "<span> · " + data.directory[p.shop].completed + " completed</span>"}</div>`;
}
function flags(p) {
  return ["surplus", "lend", "verified"]
    .map(
      (key, i) =>
        '<label class=check><input type=checkbox name="' +
        key +
        '" ' +
        (key !== "verified" && p[key] ? "checked" : "") +
        ">" +
        [
          "List as surplus stock",
          "Allow loans at the listed fee per unit for the whole loan",
          "I checked the available quantity now",
        ][i] +
        "</label>",
    )
    .join("");
}
function reviewOffer(d) {
  const o = data.orders.find((x) => x.id == d.order),
    q = o?.offers.find((x) => x.id == d.offer);
  if (!q) return notice("Offer changed. Please refresh.");
  show(
    sup ? "Withdraw offer" : "Accept offer",
    `<b>${esc(o.code)} · ${company(q.shop)}</b><p>${o.qty} units · ${money(q.price * o.qty)} total</p><p>Pickup in ${q.minutes} minutes after acceptance</p>${sup ? "" : "<p>Only this supplier will reserve stock. The other offers will close.</p>"}`,
    sup ? "Withdraw" : "Reserve stock",
    { action: sup ? "withdraw" : "accept", id: o.id, offer: q.id },
  );
}

// Analytics uses only the signed-in account's snapshot.
let report = [],
  exampleMode = false;
const dayMs = 86400000;
const rupees = (n) =>
  "₹" + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
const fmtHours = (h) => Number(h.toFixed(2)).toLocaleString("en-IN") + " h";
function duration(seconds) {
  if (seconds < 60) return Math.round(seconds) + " sec";
  if (seconds < 3600) return Math.round(seconds / 60) + " min";
  return fmtHours(seconds / 3600);
}
function toggleInsights(open) {
  $("insights").hidden = !open;
  document.body.classList.toggle("reporting", open);
  $("analytics").setAttribute("aria-pressed", String(open));
  if (open) renderAnalytics();
  window.scrollTo(0, 0);
}
$("analytics").onclick = () => toggleInsights(true);
$("home").onclick = () => toggleInsights(false);
$("req").onclick = () => {
  toggleInsights(false);
  document.querySelector("aside").scrollIntoView({ behavior: "smooth" });
};
$("period").onchange = renderAnalytics;
const isCollected = (o) =>
  ["Collected", "Returned", "On loan"].includes(o.status);
const total = (o) => (o.rate == null ? null : o.rate * o.qty);
function aggregate(items, key, value = () => 1) {
  const m = new Map();
  for (const item of items)
    m.set(key(item), (m.get(key(item)) || 0) + value(item));
  return [...m].sort((a, b) => b[1] - a[1]);
}
function ranks(id, rows, empty) {
  $(id).innerHTML = rows.length
    ? rows
        .map(
          ([name, v]) =>
            `<div class="rank"><div class=row><span>${esc(name)}</span><b>${v}</b></div><div class=track><div style="width:${(v / (rows[0][1] || 1)) * 100}%"></div></div></div>`,
        )
        .join("")
    : "<p class=quiet>" + empty + "</p>";
}
function volume(days) {
  const daily = days === 7,
    weekly = days === 30 || days === 90;
  const end = new Date();
  end.setHours(0, 0, 0, 0);
  const count = daily ? 7 : weekly ? Math.ceil(days / 7) : 6;
  const bins = [];
  for (let i = count - 1; i >= 0; i--) {
    const dt = new Date(end);
    if (daily || weekly)
      dt.setDate(
        dt.getDate() - Math.min(days - 1, (i + 1) * (daily ? 1 : 7) - 1),
      );
    else {
      dt.setDate(1);
      dt.setMonth(dt.getMonth() - i);
    }
    bins.push({
      start: +dt,
      label: dt.toLocaleDateString(
        "en-GB",
        daily || weekly
          ? { day: "numeric", month: "short" }
          : { month: "short" },
      ),
      n: 0,
    });
  }
  for (const o of report) {
    const bin = bins
      .slice()
      .reverse()
      .find((b) => o.created && o.created * 1000 >= b.start);
    if (bin) bin.n++;
  }
  $("interval").textContent = daily
    ? "Daily · last 7 days"
    : weekly
      ? "Weekly · labels show start dates"
      : "Last 6 months · monthly totals";
  const max = Math.max(1, ...bins.map((b) => b.n));
  $("bars").innerHTML = bins
    .map(
      (b) =>
        `<div class=bin><div style="height:${Math.max(2, (122 * b.n) / max)}px"><b>${b.n}</b></div><span>${b.label}</span></div>`,
    )
    .join("");
}
function renderAnalytics() {
  const days = +$("period").value;
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  since.setDate(since.getDate() - days + 1);
  report = data.orders.filter((o) => !days || o.created * 1000 >= +since);
  const filled = report.filter(isCollected);
  const timed = report.filter(
    (o) =>
      o.created &&
      o.reserved &&
      o.status !== "Cancelled" &&
      o.reserved >= o.created,
  );
  const avg = timed.length
    ? duration(
        timed.reduce((n, o) => n + o.reserved - o.created, 0) / timed.length,
      )
    : "—";
  $("scope").textContent =
    (me.demo ? "DEMO · " : "") + me.role.toUpperCase() + " / " + me.company;
  $("basis").textContent =
    "Grouped by request date. " +
    (sup
      ? "Includes open network SOS requests and orders assigned to your shop."
      : "Includes your own requests only.") +
    " Undated records appear in all-time totals only.";
  const priced = filled.filter((o) => total(o) != null);
  const cards = [
    ["Requests", report.length, "SOS · " + report.filter((o) => o.sos).length],
    [
      "Picked up",
      filled.length,
      "Loans · " + filled.filter((o) => o.days).length,
    ],
    ["Avg. reservation", avg, "Timed reservations · " + timed.length],
    [
      "Pickup value",
      rupees(priced.reduce((n, o) => n + total(o), 0)),
      "Priced pickups · " + priced.length,
    ],
  ];
  $("kpis").innerHTML = cards
    .map(
      ([name, num, detail]) =>
        `<div><p>${name}</p><b>${num}</b><p>${detail}</p></div>`,
    )
    .join("");
  volume(days);
  ranks(
    "popular",
    aggregate(
      report,
      (o) => o.code,
      (o) => o.qty,
    ).slice(0, 5),
    "No requests in this period.",
  );
  ranks(
    "statusRows",
    aggregate(report, (o) => o.status),
    "No requests in this period.",
  );
  $("partnerTitle").textContent = sup
    ? "Buyer activity"
    : "Supplier performance";
  $("partnerCaption").textContent = "Top five by number of pickups";
  ranks(
    "partners",
    aggregate(filled, (o) =>
      sup ? o.buyer : data.directory[o.shop]?.company || o.shop,
    ).slice(0, 5),
    "No pickups in this period.",
  );
  $("reorder").hidden = !sup;
  if (sup) {
    const low = data.parts
      .filter((p) => p.qty < 3)
      .sort((a, b) => a.qty - b.qty);
    $("stockRows").innerHTML =
      low
        .map(
          (p) =>
            `<div class="row stockLine"><b>${esc(p.code)}</b><span>${esc(p.name)}</span><span>${p.qty} left</span><button data-part="${p.id}">Edit stock</button></div>`,
        )
        .join("") || "<p class=quiet>No low-stock listings.</p>";
  }
  const selector = $("fromOrder"),
    prev = selector.value;
  const eligible = filled.filter((o) => o.created && o.collected >= o.created);
  selector.innerHTML =
    '<option value="">Manual scenario</option>' +
    eligible
      .map(
        (o) =>
          `<option value="${o.id}">#${o.id} · ${esc(o.code)} · ${duration(o.collected - o.created)} to pickup</option>`,
      )
      .join("");
  if (eligible.some((o) => String(o.id) === prev)) selector.value = prev;
  else if (prev) {
    $("localHours").value = "";
    exampleMode = false;
  }
  calculate();
}
function calculate() {
  const fields = ["usual", "localHours", "loss", "extra"].map($);
  const box = $("estimate");
  const source = $("fromOrder").value;
  $("calcNote").textContent = exampleMode
    ? "Illustrative example only. Edit the inputs to model your own case."
    : source
      ? "Local hours start from request to pickup. Adjust for installation and restart time."
      : "Scenario only. These estimates are separate from recorded pickup values.";
  if (fields.some((el) => el.value === "" || !el.validity.valid)) {
    box.innerHTML =
      "<small>SCENARIO ESTIMATE</small><b>—</b><p>Enter both durations, loss per hour and the cost difference.</p>";
    return;
  }
  const [usual, local, rate, extra] = fields.map((el) => +el.value);
  const saved = usual - local,
    gross = saved * rate,
    net = gross - extra;
  box.innerHTML = `<small>${net < 0 ? "ESTIMATED EXTRA COST" : "ESTIMATED NET SAVINGS"}</small><b>${rupees(net)}</b><p>${fmtHours(Math.abs(saved))} ${saved < 0 ? "more" : "less"} downtime</p><p>${gross < 0 ? "Additional loss" : "Avoided loss"} · ${rupees(gross)}</p><p>Net savings = (usual hours − local hours) × hourly loss − extra cost</p>`;
}
$("fromOrder").onchange = () => {
  const o = report.find((o) => String(o.id) === $("fromOrder").value);
  $("localHours").value = o
    ? Number(((o.collected - o.created) / 3600).toFixed(4))
    : "";
  exampleMode = false;
  calculate();
};
$("fields").oninput = () => {
  exampleMode = false;
  calculate();
};
function scenario(example) {
  exampleMode = example;
  $("fromOrder").value = "";
  const values = example ? [24, 2, 5000, 1500] : ["", "", "", 0];
  ["usual", "localHours", "loss", "extra"].forEach(
    (k, i) => ($(k).value = values[i]),
  );
  calculate();
}
$("tryNumbers").onclick = () => scenario(true);
$("clearNumbers").onclick = () => scenario(false);
$("exportCsv").onclick = () => {
  const rows = [
    [
      "Request",
      "Created UTC",
      "Part code",
      "Quantity",
      "Status",
      "SOS",
      "Supplier",
      "Unit INR",
      "Pickup value INR",
      "Seconds to reserve",
      "Seconds to pickup",
    ],
  ];
  for (const o of report)
    rows.push([
      o.id,
      o.created ? new Date(o.created * 1000).toISOString() : "",
      o.code,
      o.qty,
      o.status,
      o.sos ? "Yes" : "No",
      data.directory[o.shop]?.company || "",
      o.rate ?? "",
      isCollected(o) ? (total(o) ?? "") : "",
      o.reserved && o.created ? o.reserved - o.created : "",
      o.collected && o.created ? o.collected - o.created : "",
    ]);
  const cell = (v) => {
    const s = String(v);
    return (
      '"' + (/^[\s]*[=+@-]/.test(s) ? "'" : "") + s.replaceAll('"', '""') + '"'
    );
  };
  const url = URL.createObjectURL(
    new Blob(["\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], {
      type: "text/csv;charset=utf-8",
    }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download =
    "SpareLink-" +
    me.role +
    "-" +
    ($("period").value === "0" ? "all" : $("period").value + "days") +
    ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

// In-app notifications and per-request supplier conversations.
let thread8 = null,
  onlyUnread = false,
  reading = false,
  latestAlert = null;
const drafts = new Map();
function chatButton(order, key) {
  const unread = data.inbox.filter(
    (n) =>
      n.request_id === order.id &&
      n.shop === key &&
      n.recipient === me.id &&
      !n.seen,
  ).length;
  return `<button class="chatBtn" data-chat="${order.id}" data-key="${esc(key)}">Chat${unread ? " · " + unread : ""}</button>`;
}
async function inboxPost(payload) {
  const response = await fetch("/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ actor: me.id, mode: me.role, ...payload }),
  });
  const message = await response.json();
  if (!response.ok) throw Error(message);
  await refresh();
}
function openInbox(id, key) {
  const dialog = $("inbox8");
  const order = data.orders.find((x) => x.id === id);
  const event = data.inbox.find((x) => x.request_id === id && x.shop === key);
  thread8 = id
    ? {
        id,
        key,
        code: order?.code || event?.code,
        peer:
          (sup ? order?.buyer : data.directory[key]?.company) ||
          event?.peer ||
          "Supplier",
      }
    : null;
  $("error8").textContent = "";
  $("text8").value = thread8 ? drafts.get(id + "-" + key) || "" : "";
  $("overview8").hidden = !!thread8;
  $("thread8").hidden = $("back8").hidden = !thread8;
  $("title8").textContent = thread8 ? "Request #" + id : "Inbox";
  if (!dialog.open) dialog.showModal();
  renderInbox();
  if (thread8) $("msgs8").scrollTop = $("msgs8").scrollHeight;
}
function renderInbox() {
  const received = data.inbox.filter((n) => n.recipient === me.id);
  const unread = received.filter((n) => !n.seen);
  $("count8").hidden = !unread.length;
  $("count8").textContent = unread.length;
  const first = received[0];
  if (
    first &&
    latestAlert !== null &&
    first.id > latestAlert &&
    !first.seen &&
    !$("inbox8").open
  )
    notice(
      (first.kind === "chat" ? "New message" : first.body) + " · " + first.peer,
    );
  latestAlert = first?.id || 0;
  if (!$("inbox8").open) return;
  if (!thread8) {
    $("all8").className = onlyUnread ? "" : "solid";
    $("unread8").className = onlyUnread ? "solid" : "";
    $("mark8").disabled = !unread.length;
    $("unread8").textContent = "Unread (" + unread.length + ")";
    const items = onlyUnread ? unread : data.inbox;
    $("feed8").innerHTML =
      items
        .map(
          (n) =>
            `<button data-chat="${n.request_id}" data-key="${esc(n.shop)}" class="entry8 ${n.recipient === me.id && !n.seen ? "new8" : ""}"><span>${esc(n.peer)} · #${n.request_id} · ${esc(n.code)}</span><b>${n.sender === me.id ? "You · " : ""}${esc(n.body.slice(0, 115))}</b><p>${stamp(n.created)}</p></button>`,
        )
        .join("") ||
      '<p class="empty">No ' +
        (onlyUnread ? "unread updates" : "activity yet") +
        ".</p>";
    return;
  }
  const { id, key, peer, code } = thread8;
  const order = data.orders.find((o) => o.id === id);
  const canSend =
    order &&
    ["Pending", "Reserved", "On loan"].includes(order.status) &&
    (order.shop === key ||
      (order.shop === "All" && order.offers.some((q) => q.shop === key)));
  $("subtitle8").textContent =
    peer + " · " + code + " · " + (order?.status || "Closed");
  $("compose8").hidden = !canSend;
  $("hint8").textContent = canSend
    ? me.demo
      ? "Shared demo account. Use sample messages only."
      : "Only this buyer and supplier can see this conversation in the app."
    : "Read only. A direct request or an active SOS offer is required.";
  const list = data.inbox.filter((n) => n.request_id === id && n.shop === key);
  const box = $("msgs8");
  const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 48;
  box.innerHTML =
    list
      .slice()
      .reverse()
      .map((n) =>
        n.kind === "event"
          ? `<p class="event8">${esc(n.body)} · ${stamp(n.created)}</p>`
          : `<div class="bubble8 ${n.sender === me.id ? "mine8" : ""}">${esc(n.body)}<p>${stamp(n.created)}${n.sender === me.id ? " · " + (n.seen ? "Read" : "Sent") : ""}</p></div>`,
      )
      .join("") ||
    '<p class="empty">Start a conversation about this request.</p>';
  if (atBottom) box.scrollTop = box.scrollHeight;
  if (
    !reading &&
    !document.hidden &&
    list.some((n) => n.recipient === me.id && !n.seen)
  ) {
    reading = true;
    inboxPost({ action: "seen", shop: key, id, until: list[0].id })
      .catch(() => {
        $("error8").textContent = "Unable to mark read.";
      })
      .finally(() => (reading = false));
  }
}
$("inboxBtn").onclick = () => {
  onlyUnread = false;
  openInbox();
};
$("dismiss8").onclick = () => $("inbox8").close();
$("back8").onclick = () => openInbox();
$("all8").onclick = () => {
  onlyUnread = false;
  renderInbox();
};
$("unread8").onclick = () => {
  onlyUnread = true;
  renderInbox();
};
$("mark8").onclick = () =>
  inboxPost({ action: "seen", all: true, until: data.inbox[0]?.id || 0 }).catch(
    () => notice("Unable to mark read."),
  );
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-chat]");
  if (el) openInbox(Number(el.dataset.chat), el.dataset.key);
});
document.addEventListener("visibilitychange", () => {
  if (me && me.role !== "Admin" && !document.hidden) renderInbox();
});
$("text8").oninput = () =>
  drafts.set(thread8.id + "-" + thread8.key, $("text8").value);
$("compose8").onsubmit = async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button"),
    t = thread8,
    text = $("text8").value.trim();
  if (!text || btn.disabled) return;
  btn.disabled = true;
  $("error8").textContent = "";
  try {
    await inboxPost({ action: "chat", shop: t.key, id: t.id, text });
    if (thread8 === t) {
      if ($("text8").value.trim() === text) {
        $("text8").value = "";
        drafts.delete(t.id + "-" + t.key);
      }
      $("msgs8").scrollTop = $("msgs8").scrollHeight;
    }
  } catch (err) {
    $("error8").textContent = err.message;
  } finally {
    btn.disabled = false;
  }
};

const sections9 = {
  overview: "Overview",
  users: "Accounts",
  inventory: "Inventory",
  requests: "Requests",
  events: "Activity log",
};
let view9 = "overview",
  report9 = [];
const filters9 = {
  overview: [],
  users: [
    "Supplier",
    "Buyer",
    "Factory",
    "Unverified",
    "Verified",
    "Suspended",
  ],
  inventory: ["Low stock", "Out of stock", "Surplus"],
  requests: [
    "SOS",
    "Pending",
    "Reserved",
    "Collected",
    "Cancelled",
    "Declined",
    "On loan",
    "Returned",
  ],
  events: ["Admin actions"],
};
function adminRender(reset = false) {
  document.body.classList.add("adminMode");
  $("nav9").hidden = $("admin9").hidden = false;
  $("foot").textContent =
    data.storage+" · Admin changes are recorded in the activity log.";
  const registered=data.users.filter(r=>!r.demo);
  const pending=registered.filter(r=>r.submitted&&!r.approved&&!r.suspended);
  const latest=registered[0];
  $("registrations12").hidden=!latest;
  if(latest){
    $("regCount12").textContent=registered.length+" registered · "+pending.length+" awaiting review";
    $("regNote12").textContent="Latest registration · "+latest.company+" · "+latest.role+" · "+data.storage;
    if(!reset && window.lastRegistration12 && latest.id>window.lastRegistration12)notice("New registration · "+latest.company);
    window.lastRegistration12=latest.id;
    $("regOpen12").onclick=()=>{view9="users";$("network9").value="0";adminRender(true);};
  }
  $("nav9").innerHTML = Object.entries(sections9)
    .map(
      ([key, name]) =>
        `<button data-section="${key}" class="${view9 === key ? "chosen9" : ""}">${name}</button>`,
    )
    .join("");
  $("title9").textContent = sections9[view9];
  const overview = view9 === "overview";
  $("graphs9").hidden = !overview;
  $("filter9").hidden = overview;
  if (reset) {
    $("find9").value = "";
    $("filter9").innerHTML =
      '<option value="">All records</option>' +
      filters9[view9].map((name) => "<option>" + name + "</option>").join("");
  }
  const selected = $("network9").value;
  const within = (r) => selected === "" || String(r.demo) === selected;
  const users = data.users.filter(within),
    items = data.inventory.filter(within),
    req = data.requests.filter(within);
  $("info9").textContent =
    (selected === ""
      ? "Includes demo and registered accounts. "
      : selected === "1"
        ? "Demo accounts only. "
        : "Registered accounts only. ") +
    "Stock and orders update automatically.";
  const cards = [
    [
      "Accounts",
      users.length,
      users.filter((r) => r.suspended).length + " suspended",
      "users",
      "",
    ],
    [
      "Supplier review",
      users.filter(
        (r) =>
          ["Supplier", "Factory"].includes(r.role) &&
          !r.approved &&
          !r.suspended,
      ).length,
      "Awaiting verification",
      "users",
      "Unverified",
    ],
    [
      "Low stock",
      items.filter((r) => r.qty < 3 && !r.suspended).length,
      "Below 3 available",
      "inventory",
      "Low stock",
    ],
    [
      "Pending SOS",
      req.filter((r) => r.sos && r.status === "Pending").length,
      "All SOS requests →",
      "requests",
      "SOS",
    ],
  ];
  $("cards9").innerHTML = cards
    .map(
      ([label, n, caption, key, filter]) =>
        `<button data-section="${key}" data-filter9="${filter}"><span>${label}</span><b>${n}</b><span>${caption}</span></button>`,
    )
    .join("");
  if (overview) {
    ranks(
      "orders9",
      aggregate(req, (r) => r.status),
      "No requests yet.",
    );
    ranks(
      "units9",
      aggregate(
        items.filter((i) => !i.suspended && i.qty > 0),
        (i) => i.company,
        (i) => i.qty,
      ).slice(0, 5),
      "No available stock.",
    );
  }
  const section = overview ? "events" : view9;
  $("table9").textContent = overview
    ? "Latest activity"
    : sections9[section] + " records";
  const f = $("filter9").value,
    q = $("find9").value.trim().toLowerCase();
  const ops = ["Verify", "Revoke", "Suspend", "Reactivate"];
  const columns = {
    users: ["Account", "Email", "Code check", "Joined", "Role", "Area", "Status", "Review"],
    inventory: ["Part", "Supplier", "Units", "Unit price", "Stock check"],
    requests: ["Request", "Buyer", "Supplier", "Units", "Status", "Created"],
    events: ["Time", "Event", "Account", "Actor ID", "Reason"],
  }[section];
  function include(r) {
    if (!f) return true;
    if (section === "users")
      return (
        r.role === f ||
        (f === "Suspended" && r.suspended) ||
        (["Supplier", "Factory"].includes(r.role) &&
          !r.suspended &&
          (f === "Verified" ? r.approved : f === "Unverified" && !r.approved))
      );
    if (section === "inventory")
      return f === "Surplus"
        ? r.surplus
        : !r.suspended && (f === "Low stock" ? r.qty < 3 : r.qty === 0);
    if (section === "requests") return f === "SOS" ? r.sos : r.status === f;
    return ops.includes(r.event);
  }
  function cells(r) {
    const tag = r.demo ? "Demo" : "Registered";
    if (section === "users")
      return [
        "#" + r.id + " · " + r.company,
        r.email || "—",
        r.demo?"—":r.confirmed?(r.confirmed===2?"Email verified":"Local test"):"Pending",
        r.joined?stamp(r.joined):"—",
        r.role,
        r.area,
        r.suspended ? "Suspended" : "Active",
        ["Supplier", "Factory"].includes(r.role)
          ? r.approved
            ? "Verified"
            : "Unverified"
          : "—",
        tag,
      ];
    if (section === "inventory")
      return [
        r.code + " · " + r.name,
        r.company + (r.suspended ? " (suspended)" : ""),
        r.qty,
        money(r.price),
        r.verified ? stamp(r.verified) : "Unverified",
        tag,
      ];
    if (section === "requests")
      return [
        "#" + r.id + " · " + (r.sos ? "SOS · " : "") + r.code,
        r.buyer,
        r.supplier,
        r.qty,
        r.status,
        r.created ? stamp(r.created) : "—",
        tag,
      ];
    return [
      stamp(r.occurred),
      r.event,
      "#" + r.subject + " · " + r.company,
      r.actor,
      r.note || "—",
      tag,
    ];
  }
  const results = data[section]
    .filter(within)
    .filter(include)
    .map((r) => [r, cells(r)])
    .filter(([, c]) => c.join(" ").toLowerCase().includes(q));
  const visible = overview ? results.slice(0, 10) : results;
  const headers = [...columns, "Network"];
  report9 = [headers, ...visible.map(([, c]) => c)];
  $("rows9").textContent =
    "Showing " + visible.length + " of " + results.length + " matching records";
  $("csv9").disabled = !visible.length;
  function controls(r) {
    const actions = r.suspended
      ? ["Reactivate"]
      : [
          ...(["Supplier", "Factory"].includes(r.role)
            ? [r.approved ? "Revoke" : "Verify"]
            : []),
          "Suspend",
        ];
    return (r.submitted ? '<button data-proof="'+r.id+'">View proof</button>' : '') + actions
      .filter(op=>op!=="Verify" || r.demo || (r.confirmed && r.submitted))
      .map(
        (op) =>
          `<button data-op="${op}" data-uid="${r.id}" class="${op === "Suspend" ? "warn9" : ""}">${op}</button>`,
      )
      .join("");
  }
  $("records9").innerHTML = visible.length
    ? "<table><thead><tr>" +
      headers.map((k) => "<th>" + k + "</th>").join("") +
      (section === "users" ? "<th>Manage</th>" : "") +
      "</tr></thead><tbody>" +
      visible
        .map(
          ([r, c]) =>
            "<tr>" +
            c
              .map(
                (v, i) =>
                  '<td data-label="' + headers[i] + '">' + esc(v) + "</td>",
              )
              .join("") +
            (section === "users"
              ? '<td data-label="Manage"><div class=row>' +
                controls(r) +
                "</div></td>"
              : "") +
            "</tr>",
        )
        .join("") +
      "</tbody></table>"
    : "<p class=quiet>No matching records.</p>";
}
document.addEventListener("click", (e) => {
  if (me?.role !== "Admin") return;
  const b = e.target.closest("button");
  if (!b) return;
  const { section, op, uid, filter9 } = b.dataset;
  if (section) {
    view9 = section;
    adminRender(true);
    if (filter9) {
      $("filter9").value = filter9;
      adminRender();
    }
    window.scrollTo(0, 0);
  }
  if(b.dataset.proof){
    const r=data.users.find(item=>item.id==b.dataset.proof);
    open11("Review business proof",'<h3>'+esc(r.company)+'</h3><p>'+esc(r.email)+' · '+esc(r.area)+'</p><img style="width:100%;object-fit:contain" src="/proof/'+r.id+'" alt="Business proof"><p>Check the document independently before selecting Verify in Accounts.</p>');
  }
  if (op) {
    const r = data.users.find((x) => x.id == uid);
    const note = {
      Verify:
        "Check the business details independently first. This adds a visible supplier badge.",
      Revoke: "This removes the verification badge.",
      Suspend:
        "Ends sessions, closes pending requests or quotes and hides inventory. Active loans and reservations must be resolved first. Reactivation does not reopen requests or restore badges.",
      Reactivate: "This restores sign-in and inventory visibility.",
    };
    show(
      op + " account",
      `<b>${esc(r.company)} · #${r.id}</b><p>${note[op]}</p>` +
        field("Reason", "note", "", "minlength=2 maxlength=160"),
      op,
      { action: "moderate", operation: op, target: r.id },
    );
  }
});
$("find9").oninput =
  $("network9").onchange =
  $("filter9").onchange =
    () => adminRender();
$("csv9").onclick = () => {
  const quote = (v) => {
    const value = String(v);
    return (
      '"' +
      (/^\s*[=+@-]/.test(value) ? "'" : "") +
      value.replaceAll('"', '""') +
      '"'
    );
  };
  const url = URL.createObjectURL(
    new Blob(
      ["\ufeff" + report9.map((row) => row.map(quote).join(",")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "SpareLink-admin-" + view9 + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

$("upgrade10").onclick = () =>
  show(
    "Enable Factory mode",
    "<p>Keep your current email, orders, messages and listings. This permanent upgrade adds both buying and selling to this account. It does not merge separate accounts.</p>",
    "Enable both modes",
    { action: "enableFactory" },
  );
function chooseMode(selling) {
  if (!me?.factory || selling === sup) return;
  sessionStorage.factoryView = selling ? "sell" : "buy";
  location.reload();
}
$("buy10").onclick = () => chooseMode(false);
$("sell10").onclick = () => chooseMode(true);

// Product catalogue
let savedOnly11 = false,
  compared11 = new Set();
const part11 = (id) => data.parts.find((p) => p.id === Number(id));
function sync11(parts) {
  const brands = $("brand11"),
    previous = brands.value;
  const options = [
    ...new Set(parts.map((p) => p.brand).filter(Boolean)),
  ].sort();
  const html =
    '<option value="">All brands</option>' +
    options
      .map((b) => '<option value="' + esc(b) + '">' + esc(b) + "</option>")
      .join("");
  if (brands.innerHTML !== html) {
    brands.innerHTML = html;
    brands.value = options.includes(previous) ? previous : "";
  }
  for (const id of compared11) if (!part11(id)) compared11.delete(id);
  $("wish11").hidden = $("compare11").hidden = sup;
  $("wish11").textContent = "♥ Saved · " + parts.filter((p) => p.saved).length;
  $("wish11").className = savedOnly11 ? "solid" : "";
  $("compare11").textContent = "Compare · " + compared11.size + "/3";
  $("options11").textContent = [
    "brand11",
    "condition11",
    "min11",
    "max11",
  ].some((k) => $(k).value)
    ? "Filters •"
    : "Filters";
}
function matches11(p) {
  return (
    (!savedOnly11 || p.saved) &&
    (!$("brand11").value || p.brand === $("brand11").value) &&
    (!$("condition11").value || p.condition === $("condition11").value) &&
    (!$("min11").value || p.price >= +$("min11").value) &&
    (!$("max11").value || p.price <= +$("max11").value)
  );
}
function tools11(p) {
  const menu = sup
    ? `<button class="remove11" data-remove11="${p.id}">Delete</button>`
    : `<button data-vendor11="${p.id}">Supplier profile</button><button data-wish11="${p.id}" aria-pressed="${p.saved}">${p.saved ? "♥ Saved" : "♡ Save"}</button><button data-compare11="${p.id}" aria-pressed="${compared11.has(p.id)}">${compared11.has(p.id) ? "✓ Added" : "+ Compare"}</button>`;
  return `<div class="row tools11"><small>${esc(p.condition)}</small><span>Min. ${p.minimum}</span><button data-detail11="${p.id}">Details</button>${menu}</div>`;
}
function fields11(p) {
  const input = (label, k, max) =>
    `<div>${label}<input name="${k}" maxlength="${max}" value="${esc(p[k] || "")}"></div>`;
  return (
    `<div class="pair11">${input("Brand", "brand", 64)}${input("Manufacturer", "maker", 100)}<div>Condition<select name="condition">${["Unspecified", "New", "Used", "Refurbished"].map((v) => "<option " + (p.condition === v ? "selected" : "") + ">" + v + "</option>").join("")}</select></div>${field("Minimum units", "minimum", p.minimum || 1, amount)}</div><div>Technical specifications<textarea name="specs" rows="3" maxlength="1600" placeholder="Dimensions, material, rating…">${esc(p.specs || "")}</textarea></div>`
  );
}
function open11(title, body) {
  $("title11").textContent = title;
  $("content11").innerHTML = body;
  if (!$("details11").open) $("details11").showModal();
  $("details11").scrollTop = 0;
}
const rows11 = [
  ["Supplier", (p) => company(p.shop)],
  ["Price per unit", (p) => money(p.price)],
  ["Condition", (p) => esc(p.condition)],
  ["Brand", (p) => esc(p.brand || "—")],
  ["Manufacturer", (p) => esc(p.maker || "—")],
  ["Minimum units", (p) => p.minimum],
  ["Available", (p) => p.qty],
  ["Distance / area", (p) => distanceLabel(p.shop)],
  ["Lending", (p) => (p.lend ? "Available" : "No")],
  ["Specifications", (p) => esc(p.specs || "Ask supplier")],
];
function detail11(id) {
  const p = part11(id);
  if (!p) return notice("Listing no longer available.");
  const pics = p.pictures || [];
  const thumbs = pics
    .map(
      (v, i) =>
        `<button data-image11="${v}" aria-label="Photo ${i + 1}"><img src="/photo/${v}" alt=""></button>`,
    )
    .join("");
  open11(
    p.code,
    `<div class="view11"><div><div id="picture11">${photo(p, true)}</div><div class=row>${thumbs}</div><p>${pics.length ? (me.demo ? "Demo gallery · illustrative only" : "Supplier photo") : me.demo && samples.includes(p.code) ? "Illustrative AI image" : "No photo supplied"}</p></div><div><h2>${esc(p.name)}</h2>${rows11.map(([k, f]) => `<div class=attr11><span>${k}</span><b>${f(p)}</b></div>`).join("")}</div></div><p>Confirm the exact dimensions and rating before ordering.</p><div class=row>${tools11(p)}<button class=solid data-part="${id}" ${!sup && p.qty < p.minimum ? "disabled" : ""}>${sup ? "Edit" : "Request"}</button></div>`,
  );
}
function supplier11(p) {
  const k = p.shop,
    s = data.directory[k],
    items = data.parts.filter((x) => x.shop === k);
  open11(
    s.company,
    `<p>${esc(s.area)} · ${s.approved ? "Admin verified" : "Not yet verified"} · ${s.completed} completed orders</p>${directions(k)}<h3>Catalogue · ${items.length}</h3>${items.map((x) => `<button class=vendorLine data-detail11="${x.id}">${esc(x.code)} · ${esc(x.name)}<span>${money(x.price)} · ${x.qty} in stock</span></button>`).join("")}`,
  );
}
function compare11() {
  const ps = [...compared11].map(part11).filter(Boolean);
  if (ps.length < 2) {
    open11(
      "Compare parts",
      "<p>Select + Compare on two or three listings, then open Compare above the filters.</p>",
    );
    return;
  }
  open11(
    "Compare parts",
    `<p>Scroll sideways to see each listing.</p><div class=table11><table><thead><tr><th>Part</th>${ps.map((p) => `<th><button data-detail11="${p.id}">${esc(p.code)}</button><p>${esc(p.name)}</p></th>`).join("")}</tr></thead><tbody>${rows11.map(([k, f]) => `<tr><th>${k}</th>${ps.map((p) => "<td>" + f(p) + "</td>").join("")}</tr>`).join("")}</tbody></table></div><button id=clearCompare11>Clear comparison</button>`,
  );
  $("clearCompare11").onclick = () => {
    compared11.clear();
    $("details11").close();
    draw();
  };
}
$("exit11").onclick = () => $("details11").close();
$("compare11").onclick = compare11;
$("options11").onclick = () => {
  const panel = $("refine11");
  panel.hidden = !panel.hidden;
  $("options11").setAttribute("aria-expanded", String(!panel.hidden));
};
$("wish11").onclick = () => {
  savedOnly11 = !savedOnly11;
  category = "All";
  $("q").value = "";
  $("radius").value = "0";
  for (const k of ["brand11", "condition11", "min11", "max11"]) $(k).value = "";
  draw();
};
$("reset11").onclick = () => {
  savedOnly11 = false;
  category = "All";
  for (const k of [
    "brand11",
    "condition11",
    "min11",
    "max11",
    sup ? "stockQuery" : "q",
  ])
    $(k).value = "";
  $("radius").value = "0";
  $("qty").value = 1;
  draw();
};
$("refine11").oninput = draw;
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.detail11) return detail11(+d.detail11);
  if (d.image11) {
    $("picture11").innerHTML =
      '<img class="zoom" src="/photo/' +
      encodeURIComponent(d.image11) +
      '" alt="Product photo">';
    return;
  }
  const id = d.vendor11 || d.wish11 || d.compare11 || d.remove11;
  if (!id) return;
  const p = part11(id);
  if (!p) return notice("Listing no longer available.");
  if (d.vendor11) return supplier11(p);
  if (d.remove11) {
    $("details11").close();
    return show(
      "Delete listing?",
      `<b>${esc(p.code)} · ${esc(p.name)}</b><p>This permanently removes the listing, its photos and related wishlist entries. Closed order history stays available.</p>`,
      "Delete listing",
      { action: "delete", id: p.id, code: p.code },
    );
  }
  if (d.compare11) {
    if (compared11.has(p.id)) compared11.delete(p.id);
    else if (compared11.size < 3) compared11.add(p.id);
    else {
      if ($("details11").open) $("details11").close();
      return notice("Remove a selected part first. Compare up to three.");
    }
    draw();
  }
  if (d.wish11) {
    b.disabled = true;
    try {
      await inboxPost({
        action: "savePart",
        id: p.id,
        code: p.code,
        shop: p.shop,
        save: !p.saved,
      });
    } catch (err) {
      $("details11").close();
      notice(err.message);
    } finally {
      b.disabled = false;
    }
  }
  if ($("details11").open) detail11(p.id);
});

function setupGallery(p) {
  const original = p.pictures || [];
  const items = original.map(v => ({src:'/photo/'+v, data:'keep:'+v}));
  const input = $('form').elements.picture, add = $('morePhotos'), demo = $('demoPhoto');
  const grid = $('previews'), slot = me.demo ? samples.indexOf(p.code) : -1;
  let changed = false, loading = false;
  function render() {
    $('galleryCount').textContent = 'Product photos · '+items.length+'/4';
    grid.innerHTML = items.map((item,i) => `<div><img alt="Product photo ${i+1}" src="${item.src}">
      ${i ? '<button type=button data-main="'+i+'">Make main</button>' : '<strong>Main photo</strong>'}
      <button type=button data-drop="${i}">Remove</button></div>`).join('');
    demo.hidden = slot < 0 || items.some(item => item.demo);
    add.disabled = demo.disabled = loading || items.length >= 4;
    $('galleryHint').textContent = loading ? 'Preparing photos…' : items.length===4 ? 'Remove a photo to add another.' :
      'Save stock to apply changes.' + (slot>=0 ? ' The demo illustration appears by default when the gallery is empty.' : '');
  }
  grid.onclick = e => {
    if (busy || loading) return;
    const d = e.target.dataset;
    if (d.drop !== undefined) items.splice(+d.drop,1);
    else if (d.main !== undefined) items.unshift(items.splice(+d.main,1)[0]);
    else return;
    changed = true;
    $('err').textContent = '';
    render();
  };
  add.onclick = () => input.click();
  async function append(getImages) {
    if (busy || loading) return;
    const alert = $('err');
    alert.textContent = '';
    loading = true;
    render();
    try {
      const batch = await getImages();
      if (!input.isConnected) return;
      for (const item of batch) items.push({...item,src:'data:image/jpeg;base64,'+item.data});
      changed = true;
    } catch(e) { alert.textContent = e.message; }
    finally { loading = false; if(input.isConnected) render(); }
  }
  input.onchange = () => {
    const files = Array.from(input.files);
    input.value = '';
    if (!files.length) return;
    append(async () => {
      if (files.length + items.length > 4) throw Error('Choose up to '+(4-items.length)+' more photos.');
      const batch = [];
      for (const f of files) batch.push({data:await encodePhoto(f)});
      return batch;
    });
  };
  demo.onclick = () => append(async () => {
    const image = new Image();
    image.src='/parts.png';
    await image.decode();
    const tile = document.createElement('canvas');
    const w = tile.width = image.naturalWidth/3, h = tile.height = image.naturalHeight/3;
    tile.getContext('2d').drawImage(image,slot%3*w,Math.floor(slot/3)*h,w,h,0,0,w,h);
    return [{data:tile.toDataURL('image/jpeg',0.95).split(',')[1],demo:true}];
  });
  input.galleryData = () => {
    if (loading) throw Error('Wait for photos to finish loading, then save.');
    return changed ? {originalGallery:original, pictures:items.map(item => item.data)} : {};
  };
  render();
}
