(function () {
  const { SITE, PROJECTS, ASCII, KOI } = window;
  const root = document.getElementById("project");
  const POND_LINK = "index.html#pond-space";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(href, text) {
    const a = el("a", "", text);
    a.href = href;
    return a;
  }

  function projectHref(project) {
    return "project.html?p=" + encodeURIComponent(project.slug);
  }

  function renderMissing(slug) {
    document.title = "No such project";
    const message = el("p", "", "ls: cannot access '" + slug + "': no such fish in this pond");
    const back = el("p");
    back.append(link(POND_LINK, "cd ../pond"));
    root.append(ASCII.box("error", message, back));
  }

  // The same koi that swims in the pond for this project, swimming in place.
  function portrait(index) {
    const canvas = el("canvas", "koi-portrait");
    canvas.setAttribute("aria-hidden", "true");
    const length = 170;
    const width = 230;
    const height = 110;
    const grid = new KOI.CharGrid(canvas, 6, 0.8);
    grid.resize(width, height);
    const koi = KOI.createKoi(index, length);
    KOI.layStraight(koi, width - 28, height / 2 / 0.8, 0);

    const draw = () => {
      grid.ctx.clearRect(0, 0, width, height);
      KOI.updateSpine(koi);
      KOI.stampShadow(grid, koi);
      KOI.stampKoi(grid, koi);
      grid.flush();
    };
    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        KOI.resetSheets();
        grid.resize(width, height);
        draw();
      });
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let last = 0;
      let nextFrameAt = 0;
      const frameMs = 1000 / 60;
      const swim = (time) => {
        requestAnimationFrame(swim);
        if (time < nextFrameAt - 2) return;
        nextFrameAt = time - nextFrameAt > frameMs ? time + frameMs : nextFrameAt + frameMs;
        const dt = Math.min(0.1, (time - last) / 1000);
        last = time;
        koi.phase += dt * 2.9;
        koi.finPhase += dt * 1.2;
        draw();
      };
      requestAnimationFrame(swim);
    }
    return canvas;
  }

  function factsBox(project) {
    const facts = el("dl", "facts");
    const add = (label, value) => {
      facts.append(el("dt", "", label));
      const dd = el("dd");
      dd.append(value);
      facts.append(dd);
    };
    const dates = ASCII.projectDates(project);
    if (dates) add("dates", dates.start + " - " + dates.end);
    if (project.role) add("role", project.role);
    (project.facts || []).forEach(({ label, value }) => add(label, value));
    if (project.stack && project.stack.length) add("stack", project.stack.join(", "));
    if (project.links && project.links.length) {
      const list = el("ul");
      project.links.forEach(({ label, href }) => {
        const li = el("li");
        li.append(link(href, label));
        list.append(li);
      });
      add("links", list);
    }
    return facts.children.length ? ASCII.box("info", facts) : null;
  }

  // Headline numbers, each a large value over a short label.
  function statsBox(stats) {
    const list = el("dl", "stats");
    stats.forEach(({ value, label }) => {
      const item = el("div", "stat");
      item.append(el("dt", "", label), el("dd", "", value));
      list.append(item);
    });
    return ASCII.box("results", list);
  }

  // A box of paragraphs, then a bulleted list, then any images.
  function sectionBox({ title, paragraphs, items, images, wide }) {
    const parts = (paragraphs || []).map((text) => el("p", "", text));
    if (items && items.length) {
      const list = el("ul", "points");
      items.forEach((text) => list.append(el("li", "", text)));
      parts.push(list);
    }
    if (images && images.length) {
      // wide: one image per row, for charts whose labels need the full width.
      const gallery = el("div", wide ? "gallery is-wide" : "gallery");
      gallery.append(...images.map(imageFigure));
      parts.push(gallery);
    }
    return ASCII.box(title, ...parts);
  }

  function preBox(title, text, className) {
    const pre = el("pre", className);
    pre.append(el("code", "", text));
    pre.tabIndex = 0;
    return ASCII.box(title, pre);
  }

  function imageFigure({ src, alt, caption }) {
    const figure = el("figure");
    const img = el("img");
    img.src = src;
    img.alt = alt || "";
    img.loading = "lazy";
    // Clicking an image opens it full size in a new tab.
    const full = link(src, "");
    full.target = "_blank";
    full.rel = "noopener";
    full.setAttribute("aria-label", "Open full size: " + (alt || caption || "image"));
    full.append(img);
    figure.append(full);
    if (caption) figure.append(el("figcaption", "", caption));
    return figure;
  }

  function render(project, index) {
    document.title = project.title + " | " + SITE.name;

    const crumb = el("p", "crumb");
    crumb.append(link(POND_LINK, "~/pond"), " / projects / " + project.slug);

    const head = el("header", "project-head");
    const headings = el("div");
    headings.append(el("h1", "", project.title), el("p", "tagline", project.tagline));
    head.append(headings, portrait(index));

    const main = el("div", "project-main");
    main.append(ASCII.box("README", ...project.description.map((text) => el("p", "", text))));
    if (project.diagram) {
      const box = preBox(project.diagram.title || "diagram", project.diagram.text, "code diagram");
      box.querySelector("pre").setAttribute("aria-label", "Diagram: " + (project.diagram.title || "diagram"));
      main.append(box);
    }
    (project.sections || []).forEach((section) => main.append(sectionBox(section)));
    if (project.images && project.images.length) {
      main.append(ASCII.box("images", ...project.images.map(imageFigure)));
    }
    if (project.code) main.append(preBox(project.code.title || "code", project.code.text, "code"));

    const side = el("aside", "project-side");
    const facts = factsBox(project);
    if (facts) side.append(facts);
    if (project.stats && project.stats.length) side.append(statsBox(project.stats));

    const columns = el("div", "project-columns");
    columns.append(main, side);

    const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const nav = el("nav", "project-nav");
    nav.setAttribute("aria-label", "Projects");
    nav.append(
      link(projectHref(previous), "<- " + previous.title),
      link(POND_LINK, "[ back to the pond ]"),
      link(projectHref(next), next.title + " ->")
    );

    root.append(crumb, head, columns, ASCII.box("cd", nav));
  }

  const slug = new URLSearchParams(location.search).get("p") || "";
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index < 0) renderMissing(slug);
  else render(PROJECTS[index], index);
})();
