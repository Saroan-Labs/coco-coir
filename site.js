{
  // ---- set these before going live ----
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbxLDb5543kejCwjhA2HAsGBAMzB3vxAeJ2X4QtCkg6x89rrIN9pdowjfYsOdsJU0ycflQ/exec";   // Apps Script web app (agent/apps-script/Code.gs)
  const CONTACT_EMAIL = "sales@saroancoir.co.uk"; // business email shown in footer and on errors
  const CONTACT_PHONE = "+44 7379 504363"; // shown in footer and on errors
  const WHATSAPP = ""; // e.g. "447379504363" (digits only) to show a WhatsApp button; empty = hidden

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  // active nav link
  const page = document.body.dataset.page;
  document.querySelectorAll(".links a[data-p]").forEach(a => { if (a.dataset.p === page) a.setAttribute("aria-current", "page"); });

  // footer contact
  document.querySelectorAll(".contact").forEach(el => {
    el.textContent = "";
    if (CONTACT_EMAIL) { const a = document.createElement("a"); a.href = "mailto:" + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL; el.append(a); }
    if (CONTACT_PHONE) { const a = document.createElement("a"); a.href = "tel:" + CONTACT_PHONE.replace(/\s/g, ""); a.textContent = CONTACT_PHONE; el.append(a); }
  });
  const reach = [CONTACT_EMAIL, CONTACT_PHONE].filter(Boolean).join(" or ");
  document.querySelectorAll(".contact-line").forEach(el => {
    el.innerHTML = [CONTACT_EMAIL && `<a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a>`,
                    CONTACT_PHONE && `<a href="tel:${esc(CONTACT_PHONE.replace(/\s/g, ""))}">${esc(CONTACT_PHONE)}</a>`,
                    WHATSAPP && `<a href="https://wa.me/${esc(WHATSAPP)}">WhatsApp</a>`].filter(Boolean).join("");
  });
  if (WHATSAPP) {
    const a = document.createElement("a");
    a.className = "wa"; a.href = "https://wa.me/" + WHATSAPP; a.textContent = "WhatsApp us";
    a.setAttribute("aria-label", "Message us on WhatsApp");
    document.body.append(a);
  }

  // ---- illustrations ----
  const block = (top, side, face) => `
    <polygon points="70,90 190,62 250,90 130,120" fill="${top}"/>
    <polygon points="70,90 130,120 130,190 70,160" fill="${side}"/>
    <polygon points="130,120 250,90 250,160 130,190" fill="${face}"/>
    <g stroke="rgba(0,0,0,.18)" stroke-width="2"><path d="M140 135l100-25M140 152l100-25M140 169l100-25"/></g>`;
  const brick = (x, y) => `<g transform="translate(${x},${y})">
    <polygon points="0,20 50,8 76,20 26,33" fill="#c58a54"/>
    <polygon points="0,20 26,33 26,58 0,45" fill="#7a4a26"/>
    <polygon points="26,33 76,20 76,45 26,58" fill="#9a6338"/></g>`;
  const label = t => `<text x="160" y="232" fill="currentColor" font-family="Nunito Sans,sans-serif" font-weight="700" font-size="18" text-anchor="middle">${t}</text>`;
  const art = {
    block: `<svg viewBox="0 0 320 250" role="img" aria-label="Compressed 5kg coir block">${block("#b97a47","#7a4a26","#9a6338")}${label("5kg · about 70 litres")}</svg>`,
    buffered: `<svg viewBox="0 0 320 250" role="img" aria-label="Buffered 5kg coir block with seedling">${block("#c99060","#80502b","#a56c3e")}
      <path d="M200 70c0-16 1-30 0-42" stroke="#6abf4b" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M200 40c-20-1-32-12-35-26 17-1 31 8 35 26z" fill="#6abf4b"/><path d="M201 32c14-13 30-17 44-13-5 15-23 21-44 13z" fill="#8fd86e"/>${label("Buffered · seed-safe")}</svg>`,
    bricks: `<svg viewBox="0 0 320 250" role="img" aria-label="Stack of small 650g coir bricks">${brick(60,110)}${brick(140,110)}${brick(100,78)}${brick(180,78)}${brick(140,46)}${label("650g bricks · about 9 litres")}</svg>`,
    pallet: `<svg viewBox="0 0 320 250" role="img" aria-label="Pallet of coir blocks">
      <rect x="50" y="170" width="220" height="14" fill="#c9a27a"/><rect x="60" y="184" width="22" height="12" fill="#a8835e"/><rect x="149" y="184" width="22" height="12" fill="#a8835e"/><rect x="238" y="184" width="22" height="12" fill="#a8835e"/>
      ${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${56+c*52}" y="${130-r*32}" width="50" height="30" rx="2" fill="${(r+c)%2?'#9a6338':'#b07444'}"/>`).join("")).join("")}
      <rect x="54" y="32" width="212" height="130" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="6 5"/>${label("Pallet · about 200 blocks")}</svg>`
  };
  document.querySelectorAll("[data-art]").forEach(el => { el.innerHTML = art[el.dataset.art] || ""; });

  // ---- product comparison (home) ----
  const cmp = $("#compare-slot");
  if (cmp) {
    const P = [
      {id:"block", name:"Coir block, 5kg", vol:70, ec:1.0, ph:[5.5,6.8], treat:"Washed", best:"Raised beds, soil improver, mulch, mixing 50/50 with compost"},
      {id:"buffered", name:"Buffered block, 5kg", vol:70, ec:0.5, ph:[5.5,6.8], treat:"Washed and calcium-buffered", best:"Seed sowing, plugs, containers, hydroponic and coco systems"},
      {id:"bricks", name:"Coir brick, 650g", vol:9, ec:1.0, ph:[5.5,6.8], treat:"Washed", best:"Reptile and isopod set-ups, house plants, retail starter packs"}
    ];
    const bar = (label, pct, text, cls = "") => `<div class="meter"><span class="mlabel">${label}</span><span class="track"><span class="fill ${cls}" style="width:${pct}%"></span></span><span class="mval">${text}</span></div>`;
    const phBar = ([a, b]) => { const lo = 4, hi = 8, l = (a - lo) / (hi - lo) * 100, w = (b - a) / (hi - lo) * 100;
      return `<div class="meter"><span class="mlabel">pH</span><span class="track"><span class="fill" style="margin-left:${l}%;width:${w}%"></span></span><span class="mval">${a}–${b}</span></div>`; };
    cmp.innerHTML = `<div class="tabs" role="tablist" aria-label="Products">${P.map((p, i) =>
      `<button role="tab" id="t-${p.id}" aria-controls="cmp-panel" aria-selected="${i === 0}">${esc(p.name)}</button>`).join("")}</div>
      <div class="cmp" id="cmp-panel" role="tabpanel"></div>`;
    const panel = $("#cmp-panel");
    const render = id => {
      const p = P.find(x => x.id === id);
      panel.setAttribute("aria-labelledby", "t-" + id);
      panel.innerHTML = `<div class="cmp-art" data-art="${p.id}"></div><div>
        <h3>${esc(p.name)}</h3><p class="best"><b>Best for:</b> ${esc(p.best)}</p>
        ${bar("Expanded volume", p.vol / 70 * 100, "about " + p.vol + " L")}
        ${bar("Salt (EC), max", p.ec / 1.2 * 100, "below " + p.ec.toFixed(1) + " mS/cm", p.ec <= 0.5 ? "" : "warm")}
        ${phBar(p.ph)}
        <p class="treat"><b>Treatment:</b> ${esc(p.treat)} · <b>Fertiliser:</b> none · <b>Moisture packed:</b> below 20%</p>
        <a class="cta dark" href="products.html#${p.id}">Full details</a></div>`;
      panel.querySelector("[data-art]").innerHTML = art[p.id];
      cmp.querySelectorAll("[role=tab]").forEach(b => { const on = b.id === "t-" + id; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    };
    cmp.querySelectorAll("[role=tab]").forEach((b, i, all) => {
      b.addEventListener("click", () => render(b.id.slice(2)));
      b.addEventListener("keydown", e => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { const n = all[(i + d + all.length) % all.length]; n.focus(); render(n.id.slice(2)); }
      });
    });
    render(P[0].id);
  }


  // ---- register-interest form ----
  const slot = $("#register-slot");
  if (slot) {
    const types = ["Garden centre / nursery","Landscaper / gardener","Hydroponics shop","Reptile / pet shop","Wholesaler / distributor","Other"];
    slot.innerHTML = `
    <form id="f" novalidate>
      <div class="full"><label for="org">Organisation</label><input id="org" name="organisation" autocomplete="organization" required></div>
      <div><label for="kind">Type</label><select id="kind" name="type" required><option value="">Choose one</option>${types.map(t=>`<option>${esc(t)}</option>`).join("")}</select></div>
      <div><label for="town">Town or postcode</label><input id="town" name="town" autocomplete="postal-code" required></div>
      <div><label for="cname">Your name</label><input id="cname" name="name" autocomplete="name" required></div>
      <div><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
      <div><label for="phone">Phone <i>(optional)</i></label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
      <div><label for="prod">Product</label><select id="prod" name="product"><option>5kg blocks (~70L)</option><option>Buffered 5kg blocks</option><option>650g bricks (~9L)</option><option>Mixed</option></select></div>
      <div><label for="qty">Rough quantity</label><input id="qty" name="quantity" placeholder="e.g. 40 blocks"></div>
      <div><label for="when">Needed by</label><select id="when" name="needed_by"><option>February</option><option selected>March</option><option>April</option><option>May or later</option></select></div>
      <div class="full"><label for="note">Anything else <i>(optional)</i></label><textarea id="note" name="message" placeholder="Delivery details, own-label packaging, quantities..."></textarea></div>
      <div class="full"><label class="check"><input id="ok" name="consent" type="checkbox" required> I'm happy to be contacted about this enquiry. We only use your details to reply and never share them.</label></div>
      <div class="hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label for="website">Leave this empty</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
      <div class="full"><button class="cta" id="send" type="submit">Register interest</button></div>
      <div class="msg" id="msg" role="status"></div>
    </form>`;
    const f = $("#f"), msg = $("#msg"), send = $("#send");
    const show = (cls, text) => { msg.className = "msg " + cls; msg.textContent = text; };
    const loaded = Date.now();
    const params = new URLSearchParams(location.search);
    if (params.get("type") && types.includes(params.get("type"))) $("#kind").value = params.get("type");

    f.addEventListener("submit", async e => {
      e.preventDefault();
      const bad = [...f.querySelectorAll("[required]")].find(el => el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "email" && !el.checkValidity()));
      if (bad) { show("err", "Please fill in " + ((bad.labels?.[0]?.textContent || "").replace("(optional)","").trim() || "the required fields") + "."); bad.focus(); return; }
      const data = Object.fromEntries(new FormData(f));
      data.page = page;
      data.t = String(loaded);
      if (!ENDPOINT) { show("err", "This form isn't connected yet." + (reach ? " Please contact us on " + reach + "." : " Please try again soon.")); return; }
      send.disabled = true; send.textContent = "Sending...";
      try {
        // Apps Script: form-encoded (a "simple" request, no CORS preflight); answers {"ok":true}
        const r = await fetch(ENDPOINT, {method:"POST", body:new URLSearchParams(data)});
        if (!r.ok) throw new Error(r.status);
        const j = await r.json().catch(() => ({ok:true}));
        if (j.ok === false) throw new Error(j.error);
        f.reset();
        show("ok", "Thanks, we've got your details. We'll be in touch in January with a quote and delivery date.");
      } catch {
        show("err", "Sorry, that didn't send." + (reach ? " Please contact us on " + reach + "." : " Please try again in a moment."));
      } finally { send.disabled = false; send.textContent = "Register interest"; }
    });
  }
}
