// Text matching is deterministic. Never fuzzy-match a part number.
function buildQuery(raw) {
  let max = Infinity,
    strict = false,
    where = "",
    minimum = 1;
  let words = raw
    .toLowerCase()
    .slice(0, 150)
    .replace(
      /(under|below|upto|up to|within|less than)\s*(?:rs\.?|₹|inr)?\s*([\d,]+)/,
      (_, op, n) => {
        max = Number(n.replaceAll(",", ""));
        strict = ["below", "less than", "under"].includes(op);
        return " ";
      },
    )
    .replace(/(\d+)\s*(?:units?|pcs|pieces?)\b/, (_, n) => {
      minimum = Number(n);
      return " ";
    })
    .replace(/\b(hingna|wadi|butibori)\b/, (_, a) => {
      where = a;
      return " ";
    })
    .split(/[^a-z0-9-]+/)
    .filter(
      (x) =>
        x &&
        !"i need want show me my find get looking for available in around near at please a an the with from of to up rupees rs inr chahiye mujhe ka ki ke mein mai wala parts part"
          .split(" ")
          .includes(x),
    );
  if (!words.length && max === Infinity && !where && minimum === 1)
    return () => false;
  return (p) => {
    if (
      p.qty < minimum ||
      p.price > max ||
      (strict && p.price === max) ||
      (where && data.directory[p.shop].area.toLowerCase() !== where)
    )
      return false;
    let names = p.name.toLowerCase().split(/[^a-z0-9]+/);
    return words.every((w) => {
      if (/\d/.test(w)) return norm(p.code) === norm(w) || names.includes(w);
      return names.some(
        (n) =>
          n === w ||
          n + "s" === w ||
          (w.length >= 4 && difference(n, w) <= (w.length >= 7 ? 2 : 1)),
      );
    });
  };
}
const byId = (id) => document.getElementById(id);
let mode,
  serial = 0,
  model,
  ocr;
const scripts = new Map(),
  features = new Map();
function loadScript(name) {
  if (!scripts.has(name))
    scripts.set(
      name,
      new Promise((ok, fail) => {
        const s = document.createElement("script");
        s.src = "/ai/" + name;
        s.onload = ok;
        s.onerror = fail;
        document.head.append(s);
      }),
    );
  return scripts.get(name);
}
async function network() {
  await loadScript("tf.min.js");
  await tf.setBackend("cpu");
  const base = await tf.loadLayersModel("/ai/model.json");
  return tf.model({
    inputs: base.inputs,
    outputs: base.getLayer("global_average_pooling2d_1").output,
  });
}
function vector(net, img) {
  return tf.tidy(() => {
    let x = tf.browser.fromPixels(img).toFloat().div(127.5).sub(1).expandDims();
    let v = net.predict(x).flatten();
    return Array.from(v.div(v.norm().add(1e-8)).dataSync());
  });
}
async function picture(url) {
  const pic = new Image();
  pic.src = url;
  await pic.decode();
  return pic;
}
function square(img, slot = -1) {
  let c = document.createElement("canvas");
  c.width = c.height = 224;
  let ctx = c.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 224, 224);
  if (slot >= 0) {
    let w = img.width / 3,
      h = img.height / 3;
    ctx.drawImage(
      img,
      w * (slot % 3),
      h * Math.floor(slot / 3),
      w,
      h,
      0,
      0,
      224,
      224,
    );
  } else {
    let r = 224 / Math.max(img.width, img.height),
      w = r * img.width,
      h = r * img.height;
    ctx.drawImage(img, (224 - w) / 2, (224 - h) / 2, w, h);
  }
  return c;
}
async function rank(canvas, token) {
  const refs = new Map();
  for (const p of data.parts) {
    let slot = me.demo ? samples.indexOf(p.code) : -1;
    if (
      !insideRadius(p.shop) ||
      p.qty < Number($("qty").value) ||
      (!p.version && slot < 0)
    )
      continue;
    let key = p.version || "demo" + slot;
    if (!refs.has(key)) refs.set(key, { slot, p });
  }
  if (!refs.size) {
    $("progress").textContent =
      "No available listings with photos for this quantity. Ask a supplier to add a picture.";
    return;
  }
  $("progress").textContent = "Loading local image model…";
  const net = await (model ??= network());
  if (token !== serial) return;
  let query = vector(net, square(canvas)),
    matches = [],
    sheet;
  for (const [key, { p, slot }] of refs) {
    if (token !== serial) return;
    $("progress").textContent =
      "Comparing photos · " + (matches.length + 1) + " / " + refs.size;
    if (!features.has(key)) {
      let image = p.version
        ? await picture("/photo/" + p.version)
        : (sheet ??= await picture("/parts.png"));
      features.set(key, vector(net, square(image, p.version ? -1 : slot)));
    }
    let score = features.get(key).reduce((s, x, i) => s + x * query[i], 0);
    matches.push({ p, score });
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  if (token !== serial) return;
  matches.sort((a, b) => b.score - a.score);
  $("progress").textContent =
    "Closest photos in stock · Check the printed code and dimensions before requesting.";
  $("output").innerHTML = matches
    .slice(0, 3)
    .map(
      ({ p }, i) =>
        '<button class="candidate" data-match="' +
        p.id +
        '">' +
        photo(p, true) +
        "<span>#" +
        (i + 1) +
        " · " +
        esc(p.name) +
        "<br>" +
        esc(p.code) +
        "</span><span>View →</span></button>",
    )
    .join("");
}
async function readLabel(canvas, token) {
  $("progress").textContent = "Reading printed text locally…";
  await loadScript("tesseract.min.js");
  const worker = await (ocr ??= Tesseract.createWorker("eng", 1, {
    workerPath: "/ai/worker.min.js",
    corePath: location.origin + "/ai/tesseract-core-lstm.wasm.js",
    langPath: location.origin + "/ai",
    cacheMethod: "none",
    workerBlobURL: false,
  }));
  if (token !== serial) return;
  await worker.setParameters({ tessedit_pageseg_mode: "6" });
  const result = await worker.recognize(canvas);
  if (token !== serial) return;
  const text = result.data.text.trim().toUpperCase();
  if (mode === "stock") return stockReview(text);
  const codes = [...new Set(data.parts.map((p) => p.code))].filter((code) =>
    text
      .split(/[\n:]/)
      .some((line) =>
        (" " + line.replace(/[^A-Z0-9-]/g, " ") + " ").includes(
          " " + code + " ",
        ),
      ),
  );
  const guess =
    codes[0] ||
    text.split(/[^A-Z0-9-]+/).find((x) => /\d/.test(x) && x.length > 2) ||
    "";
  $("progress").textContent = text
    ? "Detected text · " + text.slice(0, 180)
    : "No text detected. Try a closer, well-lit photo or enter the code.";
  $("output").innerHTML =
    '<form id="verify"><b>Check the part code</b><input aria-label="Detected code" maxlength=50 required id="detected" value="' +
    esc(guess) +
    '"><button class=solid>Search inventory</button></form>';
  $("verify").onsubmit = (e) => {
    e.preventDefault();
    if ($("detected").value.trim()) applyCode($("detected").value.trim());
  };
}
function applyCode(code) {
  $("scanBox").close();
  $("q").value = code;
  category = "All";
  draw();
  $("heading").scrollIntoView({ behavior: "smooth" });
}
async function scan(file) {
  stopCamera();
  const token = ++serial;
  const c = byId("preview");
  $("output").replaceChildren();
  $("progress").textContent = "Preparing photo…";
  c.hidden = true;
  try {
    let img;
    if (file) {
      if (file.size > 12000000) throw Error("size");
      img = await createImageBitmap(file);
    } else if (mode === "photo") img = square(await picture("/parts.png"), 0);
    else {
      img = document.createElement("canvas");
      img.width = 780;
      img.height = 270;
      let ctx = img.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, 780, 270);
      ctx.fillStyle = "black";
      ctx.font = "bold 44px Arial";
      ctx.fillText("BALL BEARING", 45, 75);
      ctx.font = "bold 90px Arial";
      ctx.fillText("6205-2RS", 40, 200);
      if (mode === "stock") {
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, 780, 270);
        ctx.fillStyle = "black";
        ctx.font = "bold 38px Arial";
        ctx.fillText("BR-88 Roller bearing 8 520", 30, 90);
        ctx.fillText("CX-10 Limit switch 12 740", 30, 185);
      }
    }
    if (token !== serial) return;
    let scale = Math.min(
      1800 / Math.max(img.width, img.height),
      mode === "photo" ? 1 : 2,
    );
    c.width = Math.max(1, img.width * scale);
    c.height = Math.max(1, img.height * scale);
    let ctx = c.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    img.close?.();
    c.hidden = false;
    if (mode === "photo") await rank(c, token);
    else await readLabel(c, token);
  } catch (e) {
    console.error(e);
    if (token === serial)
      $("progress").textContent =
        e.message === "size"
          ? "Choose an image under 12 MB."
          : "Could not process this image. Try a clear JPEG or PNG, or reload the page.";
  }
}
function openScan(value) {
  mode = value;
  serial++;
  $("scanHeading").textContent =
    value === "photo" ? "Search by photo" : "Scan a printed label";
  $("scanHint").textContent =
    value === "photo"
      ? "Center one part on a plain background. Results compare appearance only."
      : "Fill the frame with a level, clearly printed English model code.";
  $("preview").hidden = true;
  $("output").replaceChildren();
  $("progress").textContent = "Your search image stays in this browser.";
  $("scanBox").showModal();
}
byId("exitScan").onclick = () => byId("scanBox").close();
byId("scanBox").onclose = () => {
  stopCamera();
  serial++;
  byId("preview").width = 1;
};
byId("visual").onclick = () => openScan("photo");
byId("scanner").onclick = () => openScan("ocr");
byId("example").onclick = () => scan(null);
byId("output").onclick = (e) => {
  const el = e.target.closest("[data-match]");
  if (el) {
    const p = data.parts.find((x) => x.id == el.dataset.match);
    if (p) applyCode(p.code);
  }
};
for (const [button, input] of [
  ["pick", "gallery"],
  ["snap", "camera"],
]) {
  byId(button).onclick = () => byId(input).click();
  byId(input).onchange = (e) => {
    let file = e.target.files[0];
    e.target.value = "";
    if (file) scan(file);
  };
}
let cameraStream;
function stopCamera() {
  cameraStream?.getTracks().forEach((t) => t.stop());
  cameraStream = null;
  $("liveCamera").srcObject = null;
  $("liveCamera").hidden = $("capture").hidden = true;
}
byId("snap").onclick = async () => {
  if (!navigator.mediaDevices?.getUserMedia) return $("camera").click();
  stopCamera();
  const token = ++serial;
  $("progress").textContent = "Allow camera access or choose a saved photo.";
  $("output").replaceChildren();
  $("preview").hidden = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1600 } },
    });
    if (token !== serial || !$("scanBox").open) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    cameraStream = stream;
    $("liveCamera").srcObject = stream;
    $("liveCamera").hidden = $("capture").hidden = false;
    $("progress").textContent = "Center the part or label, then capture.";
  } catch {
    if (token === serial)
      $("progress").textContent =
        "Camera unavailable. Check permissions or choose a saved photo.";
  }
};
byId("capture").onclick = () => {
  const v = $("liveCamera");
  if (!v.videoWidth) return;
  const c = document.createElement("canvas"),
    token = serial;
  c.width = v.videoWidth;
  c.height = v.videoHeight;
  c.getContext("2d").drawImage(v, 0, 0);
  stopCamera();
  c.toBlob(
    (b) => {
      if (b && token === serial) scan(b);
    },
    "image/jpeg",
    0.96,
  );
};
window.addEventListener("pagehide", stopCamera);
byId("registerScan").onclick = () => {
  openScan("stock");
  $("scanHeading").textContent = "Scan stock register";
  $("scanHint").textContent =
    "Use clear printed rows with code, name, quantity and unit price. Review every field before import.";
};
function stockReview(text) {
  const rows = text
    .split(/\n/)
    .map((line) => {
      const r = line.trim().match(/^([A-Z0-9-]+)\s+(.+?)\s+(\d+)\s+(\d+)$/);
      return r ? r.slice(1).join(",") : line;
    })
    .join("\n");
  $("progress").textContent =
    "Check each row. Use code,name,qty,price with no header. Existing codes will be updated.";
  $("output").innerHTML =
    '<form id="stockReview"><textarea id="reviewRows" aria-label="Editable inventory" required></textarea><label class="check"><input required type="checkbox">I checked the codes, quantities and prices.</label><button class="solid">Import reviewed rows</button><p id="rowStatus" role="alert"></p></form>';
  $("reviewRows").value = rows;
  const actor = me.id,
    key = shop();
  $("stockReview").onsubmit = async (e) => {
    e.preventDefault();
    const status = $("rowStatus"),
      btn = e.target.querySelector("button");
    btn.disabled = true;
    try {
      const res = await fetch("/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actor,
          shop: key,
          action: "import",
          csv: "code,name,qty,price\n" + $("reviewRows").value.trim(),
        }),
      });
      const msg = await res.json();
      if (!res.ok) {
        status.textContent = msg;
        return;
      }
      $("scanBox").close();
      category = "All";
      await refresh();
      notice(msg);
    } catch {
      status.textContent = "Check the server connection.";
    } finally {
      btn.disabled = false;
    }
  };
}
