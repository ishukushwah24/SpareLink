// Buyer coordinates stay in memory. Supplier pins are published through the profile.
const centers = {
  Hingna: [21.1072, 78.998],
  Wadi: [21.1516, 78.979],
  Butibori: [20.937, 79.002],
};
let originPoint,
  originName,
  geoMap,
  pins,
  picker,
  latest = [],
  demand = 1,
  gpsRun = 0;
function originDefault() {
  originPoint = me.demo ? [21.112, 79.022] : centers[me.area];
  originName = me.demo ? "Demo factory" : me.area + " area estimate";
}
function initGeo() {
  $("geo").hidden = sup;
  if (!sup) originDefault();
}
function pinFor(k) {
  const entry = data.directory[k];
  return entry?.lat == null ? null : [entry.lat, entry.lng];
}
function distanceTo(k) {
  const loc = pinFor(k);
  return loc && originPoint
    ? L.latLng(originPoint).distanceTo(loc) / 1000
    : Infinity;
}
function insideRadius(k) {
  let r = Number($("radius").value);
  return !r || distanceTo(k) <= r;
}
function distanceLabel(k) {
  let d = distanceTo(k);
  return sup
    ? esc(data.directory[k].area)
    : Number.isFinite(d)
      ? d.toFixed(1) + " km away"
      : "No pickup pin";
}
function directions(k) {
  const pin = pinFor(k);
  if (!pin) return "";
  return (
    '<a class="route" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent(pin.join(",")) +
    '">Directions ↗</a>'
  );
}
function startMap(id, point) {
  const m = L.map(id, {
    zoomAnimation: false,
    fadeAnimation: false,
    markerZoomAnimation: false,
    scrollWheelZoom: false,
    attributionControl: false,
  }).setView(point, 12);
  L.control.attribution({ prefix: false }).addTo(m);
  L.control.scale({ imperial: false }).addTo(m);
  return m;
}
function streets(m, button, note) {
  button.disabled = true;
  note.textContent = "Loading street tiles…";
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>',
    maxZoom: 19,
  });
  tiles.on(
    "tileload",
    () => (note.textContent = "OpenStreetMap · Online street layer"),
  );
  tiles.on(
    "tileerror",
    () =>
      (note.textContent =
        "Some street tiles unavailable. Pins and distances still work."),
  );
  tiles.addTo(m);
}
function marker(point, label, color, alt) {
  return L.marker(point, {
    title: alt,
    alt,
    icon: L.divIcon({
      className: "geoDot",
      html: '<span style="background:' + color + '">' + esc(label) + "</span>",
      iconSize: [32, 32],
    }),
  });
}
function mapResults(items, amount) {
  latest = items;
  demand = amount;
  $("originText").textContent =
    originName +
    " · " +
    originPoint.map((v) => v.toFixed(4)).join(", ") +
    " · Straight-line distances";
  if (!geoMap || $("mapPane").hidden) return;
  pins.clearLayers();
  const groups = new Map();
  let missing = 0;
  for (const p of items) {
    if (!pinFor(p.shop)) {
      missing++;
      continue;
    }
    if (!groups.has(p.shop)) groups.set(p.shop, []);
    groups.get(p.shop).push(p);
  }
  marker(originPoint, "◎", "#3566d3", "Search origin")
    .bindTooltip(esc(originName))
    .addTo(pins);
  const radius = Number($("radius").value);
  if (radius)
    L.circle(originPoint, {
      radius: radius * 1000,
      color: "#4174d8",
      weight: 1.5,
      fillOpacity: 0.06,
      dashArray: "6 5",
      interactive: false,
    }).addTo(pins);
  const clusters = new Map();
  for (const [k, products] of groups) {
    let key = pinFor(k).join(",");
    if (!clusters.has(key)) clusters.set(key, []);
    clusters.get(key).push([k, products]);
  }
  for (const cluster of clusters.values()) {
    const key = cluster[0][0],
      available = cluster.some(([, ps]) =>
        ps.some((p) => p.qty >= amount && p.minimum <= amount),
      );
    const content = cluster
      .map(
        ([k, ps]) =>
          "<b>" +
          company(k) +
          "</b><br>" +
          distanceLabel(k) +
          " · " +
          directions(k) +
          ps
            .map(
              (p) =>
                "<p>" +
                esc(p.code) +
                " · " +
                esc(p.name) +
                "<br>" +
                money(p.price) +
                " / unit · " +
                p.qty +
                " in stock " +
                (p.qty >= amount && p.minimum <= amount
                  ? '<button class="reserveMap" data-part="' +
                    p.id +
                    '">Request</button>'
                  : " · Unavailable") +
                "</p>",
            )
            .join(""),
      )
      .join("<hr>");
    const title = cluster.map(([k]) => data.directory[k].company).join(", ");
    const point = marker(
      pinFor(key),
      cluster.length > 1
        ? cluster.length
        : data.directory[key].area.slice(0, 2),
      available ? "#007856" : "#c04436",
      title,
    );
    if (clusters.size <= 4) {
      const east = pinFor(key)[1] >= originPoint[1];
      point.bindTooltip(
        esc(data.directory[key].area) +
          " · " +
          distanceTo(key).toFixed(1) +
          " km",
        {
          permanent: true,
          direction: east ? "right" : "left",
          offset: [east ? 13 : -13, 0],
          className: "kmTag",
        },
      );
    }
    L.polyline([originPoint, pinFor(key)], {
      color: "#297667",
      opacity: 0.55,
      dashArray: "4 6",
      weight: 2,
      interactive: false,
    }).addTo(pins);
    point
      .bindPopup(content, { maxHeight: 185, maxWidth: 235, minWidth: 165 })
      .addTo(pins);
  }
  $("coverage").textContent =
    groups.size +
    " suppliers mapped · " +
    missing +
    " matching listings without pins. " +
    (radius ? "The radius excludes unpinned suppliers. " : "") +
    "SOS still reaches the whole network.";
  fitPins();
}
function fitPins() {
  if (!geoMap) return;
  geoMap.invalidateSize();
  geoMap.fitBounds(pins.getBounds(), {
    padding: [Math.min(116, geoMap.getSize().x * 0.27), 42],
    maxZoom: 14,
    animate: false,
  });
}
function openMap() {
  $("mapPane").hidden = false;
  $("toggleMap").textContent = "Hide map";
  $("toggleMap").setAttribute("aria-expanded", "true");
  if (!geoMap) {
    geoMap = startMap("mapCanvas", originPoint);
    pins = L.featureGroup().addTo(geoMap);
    geoMap.on("click", (e) =>
      setOrigin([e.latlng.lat, e.latlng.lng], "Manual pin"),
    );
  }
  mapResults(latest, demand);
}
function setOrigin(point, name) {
  gpsRun++;
  originPoint = point;
  originName = name;
  $("locInfo").textContent = "";
  $("locate").disabled = false;
  draw();
}
function pickupFields(form) {
  const role = form.elements.role;
  if (!role && !sup && !me?.factory) return;
  const pin = me?.shop ? pinFor(me.shop) : null;
  const field = document.createElement("div");
  field.innerHTML =
    '<details id="pickDetails"><summary>Pickup pin · optional</summary><p>Publish only a business pickup location. Visible to network users. Click the map or enter coordinates.</p><div id="pickMap"></div><button type="button" id="pickRoads">Load streets</button><p id="pickStatus">OpenStreetMap receives the viewed area if loaded.</p><div class="row"><input aria-label="Latitude" name=lat type=number step=any min=-85 max=85 placeholder="Latitude"><input aria-label="Longitude" name=lng type=number step=any min=-180 max=180 placeholder="Longitude"></div><button id="clearPick" type="button">Clear coordinates</button></details>';
  form.insertBefore(field, $("err"));
  const { area, lat, lng } = form.elements;
  lat.value = pin?.[0] ?? "";
  lng.value = pin?.[1] ?? "";
  function visible() {
    field.hidden = !!role && !["Supplier", "Factory"].includes(role.value);
  }
  visible();
  if (role) role.onchange = visible;
  let dot;
  function place() {
    if (dot) dot.remove();
    if (!picker) return;
    if (lat.value && lng.value && lat.validity.valid && lng.validity.valid) {
      const pair = [+lat.value, +lng.value];
      dot = marker(pair, "P", "#007856", "Pickup point").addTo(picker);
      picker.setView(pair, 14, { animate: false });
    } else picker.setView(centers[area.value], 12, { animate: false });
  }
  $("pickDetails").ontoggle = (e) => {
    if (!e.target.open || !e.target.isConnected) return;
    if (!picker) {
      picker = startMap("pickMap", centers[area.value]);
      picker.on("click", (e) => {
        lat.value = e.latlng.lat.toFixed(6);
        lng.value = e.latlng.lng.toFixed(6);
        place();
      });
      $("pickRoads").onclick = () =>
        streets(picker, $("pickRoads"), $("pickStatus"));
    }
    picker.invalidateSize();
    place();
  };
  area.onchange = lat.onchange = lng.onchange = place;
  $("clearPick").onclick = () => {
    lat.value = lng.value = "";
    place();
  };
  $("modal").addEventListener(
    "close",
    () => {
      picker?.remove();
      picker = null;
    },
    { once: true },
  );
}
window.addEventListener("DOMContentLoaded", () => {
  $("radius").onchange = draw;
  $("toggleMap").onclick = () => {
    if ($("mapPane").hidden) return openMap();
    $("mapPane").hidden = true;
    $("toggleMap").textContent = "Show map";
    $("toggleMap").setAttribute("aria-expanded", "false");
  };
  $("roads").onclick = () => streets(geoMap, $("roads"), $("tileMsg"));
  $("fit").onclick = fitPins;
  $("setPin").onclick = () => {
    openMap();
    $("locInfo").textContent =
      "Click the map to move the blue origin. Zoom in with + for precision.";
  };
  $("resetPin").onclick = () => {
    originDefault();
    $("radius").value = "0";
    setOrigin(originPoint, originName);
  };
  $("locate").onclick = () => {
    const run = ++gpsRun;
    function fail() {
      if (run !== gpsRun) return;
      $("locate").disabled = false;
      $("locInfo").textContent =
        "Location unavailable. Use Set pin or keep the current origin.";
    }
    if (!navigator.geolocation) return fail();
    $("locate").disabled = true;
    $("locInfo").textContent = "Waiting for browser permission…";
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        if (run !== gpsRun) return;
        if (Math.abs(c.latitude) > 85) return fail();
        setOrigin(
          [c.latitude, c.longitude],
          "Device ±" + Math.round(c.accuracy) + " m",
        );
      },
      fail,
      { timeout: 12000, maximumAge: 60000, enableHighAccuracy: true },
    );
  };
});
