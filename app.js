(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const elements = {
    homeView: $("#homeView"), detailView: $("#detailView"), detailContent: $("#detailContent"),
    appsGrid: $("#appsGrid"), appCount: $("#appCount"), savedCount: $("#savedCount"),
    searchInput: $("#searchInput"), emptyState: $("#emptyState"), emptyTitle: $("#emptyTitle"),
    emptyMessage: $("#emptyMessage"), emptyAction: $("#emptyAction"), loadError: $("#loadError"),
    hero: $("#hero"), listKicker: $("#listKicker"), listTitle: $("#listTitle"),
    listSubtitle: $("#listSubtitle"), toast: $("#toast"), imageDialog: $("#imageDialog"),
    dialogImage: $("#dialogImage"), githubLink: $("#githubLink")
  };

  const config = window.STORE_CONFIG || {};
  const STORAGE_KEY = "app-store-saved-v1";
  let apps = [];
  let currentRoute = "home";
  let toastTimer = null;
  let savedIds = readSavedIds();

  function readSavedIds() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(value) ? value.map(Number).filter(Number.isFinite) : []);
    } catch (_) {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedIds]));
    } catch (_) {
      showToast("تعذّر حفظ القائمة على هذا المتصفح.");
    }
    updateSavedCount();
  }

  function updateSavedCount() {
    elements.savedCount.textContent = String(savedIds.size);
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("visible"), 2600);
  }

  function assetUrl(id, filename) {
    return new URL(`./apps/${encodeURIComponent(id)}/${filename}`, document.baseURI).href;
  }

  async function readTextFile(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return (await response.text()).trim();
  }

  function safeHttpUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value.trim(), window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch (_) {
      return "";
    }
  }

  async function loadApps() {
    elements.loadError.hidden = true;
    try {
      const response = await fetch(new URL("./apps.json", document.baseURI), { cache: "no-store" });
      if (!response.ok) throw new Error(`تعذّر تحميل apps.json (${response.status})`);
      const manifest = await response.json();
      if (!manifest || !Array.isArray(manifest.apps)) throw new Error("صيغة apps.json غير صحيحة. يجب أن يحتوي على مصفوفة apps.");

      const loaded = await Promise.all(manifest.apps.map(async (entry) => {
        const id = Number(entry && entry.id);
        if (!Number.isInteger(id) || id < 1) return null;
        const [nameResult, descriptionResult] = await Promise.allSettled([
          readTextFile(assetUrl(id, `name-${id}.txt`)),
          readTextFile(assetUrl(id, `description-${id}.txt`))
        ]);
        const name = nameResult.status === "fulfilled" && nameResult.value ? nameResult.value : `تطبيق ${id}`;
        const description = descriptionResult.status === "fulfilled" ? descriptionResult.value : "لا يوجد وصف لهذا التطبيق حتى الآن.";
        return {
          id,
          name,
          description,
          downloadUrl: safeHttpUrl(entry.downloadUrl),
          version: typeof entry.version === "string" ? entry.version : "—",
          size: typeof entry.size === "string" ? entry.size : "—",
          logo: assetUrl(id, `logo-${id}.png`),
          background: assetUrl(id, `background-${id}.png`),
          screenshots: [1, 2, 3, 4].map((number) => assetUrl(id, `${number}-${id}.png`))
        };
      }));
      apps = loaded.filter(Boolean).sort((a, b) => b.id - a.id);
      renderRoute();
    } catch (error) {
      console.error(error);
      elements.loadError.textContent = `حدثت مشكلة أثناء قراءة بيانات المتجر: ${error.message}`;
      elements.loadError.hidden = false;
      apps = [];
      renderRoute();
    }
  }

  function makeImage(src, alt, className, fallbackClass = "") {
    const wrapper = document.createElement("span");
    wrapper.className = `image-frame ${fallbackClass}`.trim();
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.remove();
      wrapper.classList.add("image-missing");
    }, { once: true });
    if (className) img.className = className;
    wrapper.append(img);
    return wrapper;
  }

  function makeAppCard(app) {
    const link = document.createElement("a");
    link.className = "app-card";
    link.href = `#app/${app.id}`;
    link.setAttribute("aria-label", `عرض تفاصيل ${app.name}`);

    const cardTop = document.createElement("div");
    cardTop.className = "card-topline";
    const appId = document.createElement("span");
    appId.className = "app-id";
    appId.textContent = `APP / ${String(app.id).padStart(2, "0")}`;
    const saveIcon = document.createElement("span");
    saveIcon.className = `card-bookmark${savedIds.has(app.id) ? " saved" : ""}`;
    saveIcon.textContent = savedIds.has(app.id) ? "♥" : "♡";
    saveIcon.setAttribute("aria-hidden", "true");
    cardTop.append(appId, saveIcon);

    const identity = document.createElement("div");
    identity.className = "card-identity";
    const logo = makeImage(app.logo, `شعار ${app.name}`, "app-logo-image", "logo-placeholder");
    const logoFallback = document.createElement("span");
    logoFallback.className = "logo-fallback-letter";
    logoFallback.textContent = app.name.trim().charAt(0) || "A";
    logo.append(logoFallback);
    identity.append(logo);

    const name = document.createElement("h3");
    name.className = "app-name";
    name.textContent = app.name;
    const description = document.createElement("p");
    description.className = "app-description";
    description.textContent = app.description;

    const footer = document.createElement("div");
    footer.className = "card-footer";
    const details = document.createElement("span");
    details.textContent = "التفاصيل";
    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.textContent = "↙";
    footer.append(details, arrow);

    link.append(cardTop, identity, name, description, footer);
    return link;
  }

  function renderList() {
    const isSaved = currentRoute === "saved";
    const query = elements.searchInput.value.trim().toLocaleLowerCase("ar");
    const baseList = isSaved ? apps.filter((app) => savedIds.has(app.id)) : apps;
    const filtered = baseList.filter((app) => `${app.name} ${app.description} ${app.id}`.toLocaleLowerCase("ar").includes(query));

    elements.hero.hidden = isSaved;
    elements.listKicker.textContent = isSaved ? "قائمتك الشخصية" : "المكتبة";
    elements.listTitle.textContent = isSaved ? "محفوظاتك" : "اكتشف التطبيقات";
    elements.listSubtitle.textContent = isSaved ? "التطبيقات التي اخترت الاحتفاظ بها للعودة إليها لاحقًا." : "اختَر تطبيقك القادم واطّلع على تفاصيله.";
    elements.appCount.textContent = String(filtered.length);
    elements.appsGrid.replaceChildren(...filtered.map(makeAppCard));

    const noApps = filtered.length === 0;
    elements.emptyState.hidden = !noApps;
    elements.emptyAction.hidden = !(isSaved && savedIds.size > 0);
    if (isSaved && baseList.length === 0) {
      elements.emptyTitle.textContent = "قائمة الحفظ فارغة";
      elements.emptyMessage.textContent = "اضغط على زر «احفظ للتحميل لاحقًا» داخل صفحة أي تطبيق ليظهر هنا.";
    } else if (query && noApps) {
      elements.emptyTitle.textContent = "لم نعثر على نتائج";
      elements.emptyMessage.textContent = "جرّب البحث بكلمة أخرى.";
    } else {
      elements.emptyTitle.textContent = "لا توجد تطبيقات حتى الآن";
      elements.emptyMessage.textContent = "أضف تطبيقاتك من خلال ملف apps.json وسيتم عرضها هنا.";
    }
  }

  function buildDetail(app) {
    const wrapper = document.createElement("article");
    wrapper.className = "app-detail";

    const cover = document.createElement("div");
    cover.className = "detail-cover";
    const coverImage = document.createElement("img");
    coverImage.src = app.background;
    coverImage.alt = "";
    coverImage.className = "detail-cover-image";
    coverImage.addEventListener("error", () => coverImage.remove(), { once: true });
    cover.append(coverImage);
    const coverShade = document.createElement("div");
    coverShade.className = "detail-cover-shade";
    cover.append(coverShade);

    const intro = document.createElement("div");
    intro.className = "detail-intro";
    const logo = makeImage(app.logo, `شعار ${app.name}`, "detail-logo-image", "detail-logo-placeholder");
    const fallback = document.createElement("span");
    fallback.className = "logo-fallback-letter";
    fallback.textContent = app.name.trim().charAt(0) || "A";
    logo.append(fallback);
    const titleGroup = document.createElement("div");
    titleGroup.className = "detail-title-group";
    const tag = document.createElement("span");
    tag.className = "detail-tag";
    tag.textContent = `تطبيق رقم ${app.id}`;
    const title = document.createElement("h1");
    title.textContent = app.name;
    const version = document.createElement("p");
    version.textContent = `الإصدار ${app.version}`;
    titleGroup.append(tag, title, version);
    intro.append(logo, titleGroup);

    const content = document.createElement("div");
    content.className = "detail-content-grid";
    const main = document.createElement("div");
    main.className = "detail-main-column";
    const descriptionTitle = document.createElement("h2");
    descriptionTitle.textContent = "عن التطبيق";
    const description = document.createElement("p");
    description.className = "detail-description";
    description.textContent = app.description;
    const galleryTitle = document.createElement("h2");
    galleryTitle.className = "gallery-heading";
    galleryTitle.textContent = "لقطات من التطبيق";
    const gallery = document.createElement("div");
    gallery.className = "screenshots-gallery";
    app.screenshots.forEach((src, index) => {
      const shotButton = document.createElement("button");
      shotButton.type = "button";
      shotButton.className = "screenshot-button";
      shotButton.setAttribute("aria-label", `عرض لقطة الشاشة ${index + 1}`);
      const image = document.createElement("img");
      image.src = src;
      image.alt = `لقطة الشاشة ${index + 1} لتطبيق ${app.name}`;
      image.loading = "lazy";
      image.addEventListener("error", () => shotButton.remove(), { once: true });
      shotButton.append(image);
      shotButton.addEventListener("click", () => openImageDialog(src, image.alt));
      gallery.append(shotButton);
    });
    main.append(descriptionTitle, description, galleryTitle, gallery);

    const side = document.createElement("aside");
    side.className = "detail-side-card";
    const sideTitle = document.createElement("h3");
    sideTitle.textContent = "جاهز للتجربة؟";
    const sideText = document.createElement("p");
    sideText.textContent = "حمّل التطبيق مباشرة من رابط المطوّر، أو احفظه لتعود إليه لاحقًا.";
    const download = document.createElement("a");
    download.className = `download-button${app.downloadUrl ? "" : " disabled"}`;
    download.textContent = app.downloadUrl ? "تنزيل التطبيق" : "رابط التنزيل غير مضاف";
    download.setAttribute("aria-label", app.downloadUrl ? `تنزيل ${app.name}` : "لم تتم إضافة رابط التنزيل بعد");
    if (app.downloadUrl) {
      download.href = app.downloadUrl;
      download.target = "_blank";
      download.rel = "noopener noreferrer";
    } else {
      download.href = "#";
      download.setAttribute("aria-disabled", "true");
      download.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("أضف رابط التحميل لهذا التطبيق داخل apps.json أولًا.");
      });
    }
    const save = document.createElement("button");
    save.type = "button";
    save.className = "save-button";
    function updateSaveButton() {
      const isSaved = savedIds.has(app.id);
      save.classList.toggle("is-saved", isSaved);
      save.textContent = isSaved ? "♥  تمت الإضافة إلى المحفوظات" : "♡  احفظ للتحميل لاحقًا";
    }
    updateSaveButton();
    save.addEventListener("click", () => {
      if (savedIds.has(app.id)) {
        savedIds.delete(app.id);
        showToast("تمت إزالة التطبيق من المحفوظات.");
      } else {
        savedIds.add(app.id);
        showToast("تم حفظ التطبيق للعودة إليه لاحقًا.");
      }
      persistSavedIds();
      updateSaveButton();
    });
    const rule = document.createElement("div");
    rule.className = "side-rule";
    const meta = document.createElement("div");
    meta.className = "app-meta-list";
    [["معرّف التطبيق", `#${app.id}`], ["الإصدار", app.version], ["حجم الملف", app.size]].forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "meta-row";
      const key = document.createElement("span");
      key.textContent = label;
      const val = document.createElement("strong");
      val.textContent = value;
      row.append(key, val);
      meta.append(row);
    });
    side.append(sideTitle, sideText, download, save, rule, meta);

    content.append(main, side);
    wrapper.append(cover, intro, content);
    return wrapper;
  }

  function openImageDialog(src, alt) {
    elements.dialogImage.src = src;
    elements.dialogImage.alt = alt;
    if (typeof elements.imageDialog.showModal === "function") elements.imageDialog.showModal();
  }

  function renderRoute() {
    const hash = window.location.hash.replace(/^#/, "") || "home";
    const detailMatch = hash.match(/^app\/(\d+)$/);
    if (detailMatch) {
      currentRoute = "detail";
      const app = apps.find((item) => item.id === Number(detailMatch[1]));
      if (app) {
        elements.homeView.hidden = true;
        elements.detailView.hidden = false;
        elements.detailContent.replaceChildren(buildDetail(app));
      } else {
        window.location.hash = "home";
        return;
      }
    } else {
      currentRoute = hash === "saved" ? "saved" : "home";
      elements.detailView.hidden = true;
      elements.homeView.hidden = false;
      renderList();
    }
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const active = link.dataset.nav === currentRoute || (currentRoute === "detail" && link.dataset.nav === "home");
      link.classList.toggle("active", active);
    });
    updateSavedCount();
  }

  function setupConfig() {
    const storeName = typeof config.storeName === "string" && config.storeName.trim() ? config.storeName.trim() : "RASHADOOZ STORE";
    $("#brandName").textContent = storeName;
    $("#footerName").textContent = storeName;
    document.title = storeName;
    const githubUrl = safeHttpUrl(config.githubUrl);
    if (githubUrl) {
      elements.githubLink.href = githubUrl;
      elements.githubLink.target = "_blank";
      elements.githubLink.rel = "noopener noreferrer";
      elements.githubLink.removeAttribute("aria-disabled");
    } else {
      elements.githubLink.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("أضف رابط حسابك داخل site-config.js.");
      });
    }
  }

  $("#backButton").addEventListener("click", () => {
    window.location.hash = currentRoute === "detail" ? "home" : "home";
  });
  $("#closeImageDialog").addEventListener("click", () => elements.imageDialog.close());
  elements.imageDialog.addEventListener("click", (event) => {
    if (event.target === elements.imageDialog) elements.imageDialog.close();
  });
  elements.searchInput.addEventListener("input", renderList);
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      elements.searchInput.focus();
    }
  });
  window.addEventListener("hashchange", renderRoute);
  $("#yearNow").textContent = String(new Date().getFullYear());

  setupConfig();
  updateSavedCount();
  loadApps();
})();
