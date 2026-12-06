(function () {
  "use strict";

  const brands = window.EV_BRANDS || [];
  const models = window.EV_MODELS || [];
  const brandById = new Map(brands.map((brand) => [brand.id, brand]));
  const modelById = new Map(models.map((model) => [model.id, model]));
  const marqueRail = document.getElementById("marqueRail");
  const brandFilters = document.getElementById("brandFilters");
  const modelGrid = document.getElementById("modelGrid");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const resetFilters = document.getElementById("resetFilters");
  const heroSearch = document.getElementById("hero-search");
  const gallerySearch = document.getElementById("gallery-search");
  const homeViews = [...document.querySelectorAll("[data-home-view]")];
  const detailView = document.getElementById("modelDetail");
  const detailBack = document.getElementById("detailBack");
  const variantTableWrap = document.getElementById("variantTableWrap");
  const variantMobileList = document.getElementById("variantMobileList");
  const inquiryDialog = document.getElementById("inquiryDialog");
  const inquiryForm = document.getElementById("inquiryForm");
  const closeInquiry = document.getElementById("closeInquiry");
  const customerName = document.getElementById("customerName");
  const customerPhone = document.getElementById("customerPhone");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const successDialog = document.getElementById("successDialog");
  const modelCountMetric = document.getElementById("modelCountMetric");
  const variantCountMetric = document.getElementById("variantCountMetric");

  let activeBrand = "all";
  let query = "";
  let selectedModel = null;
  let selectedVariant = null;
  let successCloseTimer = null;

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const value = parseInt(clean, 16);
    return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
  }

  function normalized(value) {
    return value.trim().toLocaleLowerCase("zh-CN");
  }

  function setSearchValue(value) {
    heroSearch.value = value;
    gallerySearch.value = value;
  }

  function formatNumber(value) {
    if (!Number.isFinite(Number(value))) return "—";
    return Number(value)
      .toFixed(2)
      .replace(/\.00$/, "")
      .replace(/0$/, "");
  }

  function priceRange(model) {
    const prices = model.variants.map((item) => Number(item.price)).filter(Number.isFinite);
    if (!prices.length) return "价格待核";
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? `${formatNumber(min)} 万`
      : `${formatNumber(min)}–${formatNumber(max)} 万`;
  }

  function maxRange(model) {
    const ranges = model.variants.map((item) => Number(item.range)).filter(Number.isFinite);
    return ranges.length ? `${Math.max(...ranges)} km` : "—";
  }

  function matches(model) {
    if (activeBrand !== "all" && model.brandId !== activeBrand) return false;
    if (!query) return true;
    const brand = brandById.get(model.brandId);
    const variantText = model.variants.map((item) => `${item.name} ${item.drive}`).join(" ");
    const haystack = [
      model.name,
      model.bodyType,
      model.energy,
      model.highlight,
      variantText,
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
    if (color) button.style.setProperty("--brand-accent", color);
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
    article.setAttribute("role", "link");
    article.setAttribute("aria-label", `${brand.name} ${model.name}，共 ${model.variants.length} 个版本，点击查看详情`);
    article.style.setProperty("--brand-accent", brand.color);
    article.style.setProperty("--brand-accent-rgb", hexToRgb(brand.color));
    article.addEventListener("click", () => openDetail(model.id));
    article.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetail(model.id);
      }
    });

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
    hoverEyebrow.textContent = "官方指导价";

    const hoverPrice = document.createElement("strong");
    hoverPrice.className = "hover-price";
    hoverPrice.textContent = priceRange(model);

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

    const variantCount = document.createElement("span");
    variantCount.className = "hover-hint version-count";
    variantCount.textContent = `${model.variants.length} VERSIONS`;
    titleRow.append(title, variantCount);

    const meta = document.createElement("div");
    meta.className = "model-meta";
    meta.append(
      makeMeta("车型", model.bodyType),
      makeMeta("座位", `${model.seats} 座`),
      makeMeta("CLTC", maxRange(model))
    );

    const action = document.createElement("span");
    action.className = "model-source model-action";
    action.textContent = `查看 ${model.variants.length} 个版本`;

    body.append(titleRow, meta, action);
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

  function metric(label, value) {
    const wrapper = document.createElement("div");
    const key = document.createElement("span");
    const content = document.createElement("strong");
    key.textContent = label;
    content.textContent = value ?? "—";
    wrapper.append(key, content);
    return wrapper;
  }

  function variantButton(model, item) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "variant-enquire";
    button.textContent = "咨询此版本";
    button.addEventListener("click", () => openInquiry(model, item));
    return button;
  }

  function renderVariantTable(model) {
    const table = document.createElement("table");
    table.className = "variant-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>在售版本</th>
          <th>指导价</th>
          <th>CLTC 纯电续航</th>
          <th>电机功率</th>
          <th>电池容量</th>
          <th>驱动形式</th>
          <th>座位数</th>
          <th>0–100 km/h</th>
          <th></th>
        </tr>
      </thead>
    `;
    const tbody = document.createElement("tbody");
    model.variants.forEach((item) => {
      const row = document.createElement("tr");
      const nameCell = document.createElement("th");
      nameCell.scope = "row";
      nameCell.textContent = item.name;
      row.appendChild(nameCell);
      [
        `${formatNumber(item.price)} 万`,
        `${item.range} km`,
        `${item.power} kW`,
        `${item.battery} kWh`,
        item.drive,
        `${item.seats} 座`,
        `${item.acceleration} 秒`
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const actionCell = document.createElement("td");
      actionCell.appendChild(variantButton(model, item));
      row.appendChild(actionCell);
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    variantTableWrap.replaceChildren(table);
  }

  function renderVariantMobile(model) {
    variantMobileList.replaceChildren();
    model.variants.forEach((item) => {
      const card = document.createElement("article");
      card.className = "variant-card";

      const top = document.createElement("div");
      top.className = "variant-card-top";
      const title = document.createElement("h3");
      title.textContent = item.name;
      const price = document.createElement("strong");
      price.textContent = `${formatNumber(item.price)} 万`;
      top.append(title, price);

      const specs = document.createElement("div");
      specs.className = "variant-card-specs";
      specs.append(
        metric("CLTC 纯电续航", `${item.range} km`),
        metric("电机功率", `${item.power} kW`),
        metric("电池容量", `${item.battery} kWh`),
        metric("驱动形式", item.drive),
        metric("座位数", `${item.seats} 座`),
        metric("0–100 km/h", `${item.acceleration} 秒`)
      );

      card.append(top, specs, variantButton(model, item));
      variantMobileList.appendChild(card);
    });
  }

  function renderDetail(model) {
    const brand = brandById.get(model.brandId);
    selectedModel = model;
    document.body.classList.add("detail-open");
    homeViews.forEach((section) => { section.hidden = true; });
    detailView.hidden = false;
    detailView.style.setProperty("--brand-accent", brand.color);
    detailView.style.setProperty("--brand-accent-rgb", hexToRgb(brand.color));

    document.getElementById("detailBrand").textContent = `${brand.name} / ${brand.englishName}`;
    document.getElementById("detailName").textContent = model.name;
    document.getElementById("detailHighlight").textContent = model.highlight;
    document.getElementById("detailPrice").textContent = priceRange(model);
    document.getElementById("detailVariantCount").textContent = `${model.variants.length} 个`;
    document.getElementById("detailImage").src = model.image;
    document.getElementById("detailImage").alt = model.imageAlt;
    document.getElementById("detailSource").href = model.sourceUrl;

    const detailMeta = document.getElementById("detailMeta");
    detailMeta.replaceChildren(
      metric("车型", model.bodyType),
      metric("座位", `${model.seats} 座`),
      metric("动力", model.energy),
      metric("最高 CLTC", maxRange(model))
    );

    renderVariantTable(model);
    renderVariantMobile(model);
    document.title = `${model.name} · 山西特起来汽车销售服务有限公司`;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function showHome() {
    selectedModel = null;
    document.body.classList.remove("detail-open");
    homeViews.forEach((section) => { section.hidden = false; });
    detailView.hidden = true;
    document.title = "EV ATLAS · 山西特起来汽车销售服务有限公司";
  }

  function handleRoute() {
    const match = location.hash.match(/^#\/model\/([^/?#]+)$/);
    const model = match ? modelById.get(decodeURIComponent(match[1])) : null;
    if (model) {
      renderDetail(model);
    } else {
      showHome();
    }
  }

  function openDetail(modelId) {
    const targetHash = `#/model/${encodeURIComponent(modelId)}`;
    if (location.hash === targetHash) {
      renderDetail(modelById.get(modelId));
    } else {
      location.hash = targetHash;
    }
  }

  function openInquiry(model, item) {
    clearTimeout(successCloseTimer);
    closeSuccessDialog();
    selectedModel = model;
    selectedVariant = item;
    document.getElementById("inquiryModel").textContent = `${brandById.get(model.brandId).name} · ${model.name}`;
    document.getElementById("inquiryVariant").textContent = item.name;
    nameError.textContent = "";
    phoneError.textContent = "";
    inquiryForm.reset();
    if (typeof inquiryDialog.showModal === "function") {
      inquiryDialog.showModal();
    } else {
      inquiryDialog.setAttribute("open", "");
    }
    requestAnimationFrame(() => customerName.focus());
  }

  function closeInquiryDialog() {
    if (typeof inquiryDialog.close === "function" && inquiryDialog.open) {
      inquiryDialog.close();
    } else {
      inquiryDialog.removeAttribute("open");
    }
    inquiryForm.reset();
    nameError.textContent = "";
    phoneError.textContent = "";
    selectedVariant = null;
  }

  function closeSuccessDialog() {
    clearTimeout(successCloseTimer);
    successCloseTimer = null;
    if (typeof successDialog.close === "function" && successDialog.open) {
      successDialog.close();
    } else {
      successDialog.removeAttribute("open");
    }
  }

  function showSuccessDialog() {
    closeInquiryDialog();
    if (typeof successDialog.showModal === "function") {
      successDialog.showModal();
    } else {
      successDialog.setAttribute("open", "");
    }
    successCloseTimer = window.setTimeout(closeSuccessDialog, 1000);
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
  detailBack.addEventListener("click", () => { location.hash = "#gallery"; });
  window.addEventListener("hashchange", handleRoute);
  closeInquiry.addEventListener("click", closeInquiryDialog);
  inquiryDialog.addEventListener("click", (event) => {
    if (event.target === inquiryDialog) closeInquiryDialog();
  });
  inquiryDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeInquiryDialog();
  });
  successDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeSuccessDialog();
  });

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = customerName.value.trim();
    const phone = customerPhone.value.trim();
    let valid = true;

    if (name.length < 2 || name.length > 20) {
      nameError.textContent = "请输入 2–20 个字符的姓名";
      valid = false;
    } else {
      nameError.textContent = "";
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      phoneError.textContent = "请输入有效的 11 位中国大陆手机号";
      valid = false;
    } else {
      phoneError.textContent = "";
    }

    if (!valid) return;
    inquiryForm.reset();
    nameError.textContent = "";
    phoneError.textContent = "";
    showSuccessDialog();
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
  modelCountMetric.textContent = String(models.length).padStart(2, "0");
  variantCountMetric.textContent = String(
    models.reduce((total, model) => total + model.variants.length, 0)
  );
  handleRoute();
})();
