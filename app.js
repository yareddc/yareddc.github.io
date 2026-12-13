(function () {
  const data = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // Header
  document.title = `${data.name} · Portfolio`;
  $("name").textContent = data.name;
  $("role").textContent = data.role;
  $("intro").textContent = data.intro;

  const contactLinks = [
    ["GitHub", data.contact.github],
    ["LinkedIn", data.contact.linkedin],
    ["Email", data.contact.email && `mailto:${data.contact.email}`],
    ["Resume", window.RESUME && "resume.pdf"],
  ];
  for (const [label, href] of contactLinks) {
    if (!href) continue;
    const a = el("a", "btn", label);
    a.href = href;
    if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    $("contact").append(a);
  }

  // Cards
  const LINK_LABELS = { demo: "Live demo", repo: "Code", writeup: "Write-up", store: "Get it on Gumroad" };

  function card(p) {
    const c = el("article", "card");
    const top = el("div", "card-top");
    top.append(el("span", "category", p.category || ""));
    if (p.year) top.append(el("span", "year", String(p.year)));
    c.append(top);
    c.append(el("h3", null, p.title));
    c.append(el("p", "tagline", p.tagline));
    c.append(el("p", "summary", p.summary));

    const tags = el("ul", "tags");
    for (const t of p.tags || []) tags.append(el("li", null, t));
    c.append(tags);

    const links = el("div", "links");
    for (const key of ["demo", "store", "repo", "writeup"]) {
      const href = p.links && p.links[key];
      if (!href) continue;
      const a = el("a", null, `${LINK_LABELS[key]} →`);
      a.href = href; a.target = "_blank"; a.rel = "noopener";
      links.append(a);
    }
    if (!links.children.length) links.append(el("span", "muted", "Details on request"));
    c.append(links);
    return c;
  }

  for (const p of data.projects.filter((p) => p.featured)) $("featured").append(card(p));

  // Filters
  const categories = ["All", ...new Set(data.projects.map((p) => p.category).filter(Boolean))];
  let active = "All";

  function renderAll() {
    const grid = $("all");
    grid.replaceChildren();
    for (const p of data.projects) {
      if (active === "All" || p.category === active) grid.append(card(p));
    }
    for (const b of $("filters").children) {
      b.setAttribute("aria-pressed", String(b.dataset.cat === active));
    }
  }

  for (const cat of categories) {
    const b = el("button", "chip", cat);
    b.type = "button";
    b.dataset.cat = cat;
    b.addEventListener("click", () => { active = cat; renderAll(); });
    $("filters").append(b);
  }
  renderAll();

  // Experience (from resume.js)
  const r = window.RESUME;
  if (r) {
    const SHOWN = 4; // bullets per job on the page; the PDF has them all
    $("resume-summary").textContent = r.summary;
    for (const j of r.experience) {
      const item = el("article", "job");
      const head = el("div", "job-head");
      const who = el("div");
      who.append(el("h3", null, j.title), el("p", "job-org", `${j.org} · ${j.place}`));
      head.append(who, el("span", "job-dates", j.dates));
      item.append(head);
      const ul = el("ul", "job-bullets");
      for (const b of j.bullets.slice(0, SHOWN)) ul.append(el("li", null, b));
      item.append(ul);
      $("experience").append(item);
    }
    for (const s of r.skills) {
      $("skills").append(el("dt", null, s.group));
      const dd = el("dd");
      const tags = el("ul", "tags");
      for (const t of s.items) tags.append(el("li", null, t));
      dd.append(tags);
      $("skills").append(dd);
    }
    for (const e of r.education) {
      const li = el("li");
      li.append(el("b", null, e.degree), el("span", null, e.school), el("span", "year", e.year));
      $("education").append(li);
    }
  } else {
    $("experience-section").remove();
  }

  $("footer").textContent = `© ${new Date().getFullYear()} ${data.name}`;
})();
