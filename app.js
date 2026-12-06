(function () {
  "use strict";

  const brands = window.EV_BRANDS || [];
  const models = window.EV_MODELS || [];
  const brandById = new Map(brands.map((brand) => [brand.id, brand]));
  const marqueRail = document.getElementById("marqueRail");
  const brandFilters = document.getElementById("brandFilters");
  const modelGrid = document.getElementById("modelGrid");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const resetFilters = document.getElementById("resetFilters");
  const heroSearch = document.getElementById("hero-search");
  const gallerySearch = document.getElementById("gallery-search");

  let activeBrand = "all";
  let query = "";

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const value = parseInt(clean, 16);
    return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
  }

  function setSearchValue(value) {
    heroSearch.value = value;
    gallerySearch.value = value;
  }

  function normalized(value) {
    return value.trim().toLocaleLowerCase("zh-CN");
  }

  function matches(model) {
    if (activeBrand !== "all" && model.brandId !== activeBrand) {
      return false;
    }
    if (!query) {
      return true;
    }
    const brand = brandById.get(model.brandId);
    const haystack = [
      model.name,
      model.englishName,
      model.bodyType,
      model.energy,
      model.highlight,
      brand?.name,
      brand?.englishName
    ].filter(Boolean).join(" ").toLocaleLowerCase("zh-CN");
    return haystack.includes(query);
  }

  function createBrandNavigation() {
    brands.forEach((brand) => {
      const link = document.createElement("a");
      link.className = "marque";
      link.href = `#brand-${brand.id}`;
      link.dataset.brand = brand.id;
      link.style.setProperty("--brand-accent", brand.color);
      link.style.setProperty("--brand-accent-rgb", hexToRgb(brand.color));
      link.addEventListener("click", () => {
        activeBrand = brand.id;
        renderFilters();
        renderGallery();
      });

      const name = document.createElement("span");
      name.className = "marque-name";
      name.textContent = brand.name;

      const english = document.createElement("span");
      english.className = "marque-en";
      english.textContent = brand.englishName;

      link.append(name, english);
      marqueRail.appendChild(link);
    });
  }

  function createFilterButton(id, label, color) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button";
    button.dataset.brand = id;
    button.textContent = label;
    if (color) {
      button.style.setProperty("--brand-accent", color);
    }
    button.addEventListener("click", () => {
      activeBrand = id;
      renderFilters();
      renderGallery();
    });
    return button;
  }

  function renderFilters() {
    brandFilters.replaceChildren();
    brandFilters.appendChild(createFilterButton("all", "全部车型"));
    brands.forEach((brand) => {
      brandFilters.appendChild(createFilterButton(brand.id, brand.name, brand.color));
    });
    brandFilters.querySelectorAll(".filter-button").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.brand === activeBrand);
    });
  }

  function makeMeta(label, value) {
    const cell = document.createElement("div");
    const small = document.createElement("span");
    const strong = document.createElement("strong");
    small.textContent = label;
    strong.textContent = value;
    cell.append(small, strong);
    return cell;
  }

  function createCard(model) {
    const brand = brandById.get(model.brandId);
    const article = document.createElement("article");
    article.className = "model-card";
    article.id = `model-${model.id}`;
    article.tabIndex = 0;
    article.setAttribute("aria-label", `${brand.name} ${model.name}，悬停或聚焦查看价格和车型介绍`);
    article.style.setProperty("--brand-accent", brand.color);
    article.style.setProperty("--brand-accent-rgb", hexToRgb(brand.color));

    const imageShell = document.createElement("div");
    imageShell.className = "model-image";

    const image = document.createElement("img");
    image.src = model.image;
    image.alt = model.imageAlt || `${brand.name} ${model.name} 外观`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => imageShell.classList.add("is-fallback"), { once: true });

    const brandBadge = document.createElement("span");
    brandBadge.className = "brand-badge";
    brandBadge.textContent = brand.name;

    const energyBadge = document.createElement("span");
    energyBadge.className = "energy-badge";
    energyBadge.textContent = model.energy;

    const hoverPanel = document.createElement("div");
    hoverPanel.className = "model-hover-panel";

    const hoverEyebrow = document.createElement("span");
    hoverEyebrow.className = "hover-eyebrow";
    hoverEyebrow.textContent = "官方参考价";

    const hoverPrice = document.createElement("strong");
    hoverPrice.className = "hover-price";
    hoverPrice.textContent = model.price;

    const hoverCopy = document.createElement("p");
    hoverCopy.className = "hover-copy";
    hoverCopy.textContent = model.highlight;

    hoverPanel.append(hoverEyebrow, hoverPrice, hoverCopy);
    imageShell.append(image, brandBadge, energyBadge, hoverPanel);

    const body = document.createElement("div");
    body.className = "model-body";

    const titleRow = document.createElement("div");
    titleRow.className = "model-title-row";

    const title = document.createElement("h3");
    title.className = "model-title";
    title.textContent = model.name;

    const hoverHint = document.createElement("span");
    hoverHint.className = "hover-hint";
    hoverHint.textContent = "HOVER TO VIEW";

    titleRow.append(title, hoverHint);

    const meta = document.createElement("div");
    meta.className = "model-meta";
    meta.append(
      makeMeta("车型", model.bodyType),
      makeMeta("座位", model.seats),
      makeMeta("CLTC", model.range)
    );

    const source = document.createElement("a");
    source.className = "model-source";
    source.href = model.sourceUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "图片与参数来源";

    body.append(titleRow, meta, source);
    article.append(imageShell, body);
    return article;
  }

  function renderGallery() {
    const visibleModels = models.filter(matches);
    modelGrid.replaceChildren();

    const visibleBrands = brands.filter((brand) =>
      visibleModels.some((model) => model.brandId === brand.id)
    );

    visibleBrands.forEach((brand) => {
      const heading = document.createElement("div");
      heading.className = "brand-heading";
      heading.id = `brand-${brand.id}`;
      heading.style.setProperty("--brand-accent", brand.color);

      const name = document.createElement("h3");
      name.textContent = brand.name;

      const count = document.createElement("span");
      const brandCount = visibleModels.filter((model) => model.brandId === brand.id).length;
      count.textContent = `${brandCount} MODEL${brandCount > 1 ? "S" : ""}`;

      heading.append(name, count);
      modelGrid.appendChild(heading);

      visibleModels
        .filter((model) => model.brandId === brand.id)
        .forEach((model) => modelGrid.appendChild(createCard(model)));
    });

    resultCount.textContent = `${visibleModels.length} / ${models.length} 款`;
    emptyState.hidden = visibleModels.length !== 0;
    observeCards();
  }

  function observeCards() {
    const cards = modelGrid.querySelectorAll(".model-card");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "80px" });

    cards.forEach((card, index) => {
      card.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
      observer.observe(card);
    });
  }

  function updateQuery(value) {
    query = normalized(value);
    setSearchValue(value);
    renderGallery();
  }

  heroSearch.addEventListener("input", (event) => updateQuery(event.target.value));
  gallerySearch.addEventListener("input", (event) => updateQuery(event.target.value));

  resetFilters.addEventListener("click", () => {
    activeBrand = "all";
    query = "";
    setSearchValue("");
    renderFilters();
    renderGallery();
  });

  const heroVisual = document.querySelector(".hero-visual");
  const heroCarPhoto = document.querySelector(".hero-car-photo");
  const heroCarParallax = document.querySelector(".hero-car-parallax");
  const parallaxLayers = heroVisual
    ? [...heroVisual.querySelectorAll("[data-parallax-depth]")]
    : [];
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  heroCarPhoto?.addEventListener("error", () => {
    heroCarParallax?.classList.add("is-fallback");
  }, { once: true });

  function resetHeroParallax() {
    parallaxLayers.forEach((layer) => {
      layer.style.setProperty("--pointer-x", "0px");
      layer.style.setProperty("--pointer-y", "0px");
    });
  }

  if (heroVisual && finePointer.matches && !reducedMotion.matches) {
    heroVisual.addEventListener("pointermove", (event) => {
      const bounds = heroVisual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      parallaxLayers.forEach((layer) => {
        const depth = Number(layer.dataset.parallaxDepth) || 0;
        layer.style.setProperty("--pointer-x", `${x * depth}px`);
        layer.style.setProperty("--pointer-y", `${y * depth * 0.62}px`);
      });
    });
    heroVisual.addEventListener("pointerleave", resetHeroParallax);
  }

  createBrandNavigation();
  renderFilters();
  renderGallery();
})();
