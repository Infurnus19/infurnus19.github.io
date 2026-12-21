(function () {
  "use strict";

  var PROFILE = window.PROFILE || {};
  var PROJECTS = window.PROJECTS || [];

  var activeCategory = "All";
  var activeProjectIndex = -1;
  var activeGallery = [];
  var activeLightboxIndex = 0;
  var lastFocusedBeforeModal = null;
  var lastFocusedBeforeLightbox = null;
  var modelViewerLoaded = false;

  // DOM Elements
  var themeToggleBtn = document.getElementById("theme-toggle");
  var projectGrid = document.getElementById("project-grid");
  var projectCount = document.getElementById("project-count");
  var filterTabs = document.querySelectorAll(".filter-tab");

  var datasheetModal = document.getElementById("datasheet-modal");
  var datasheetContent = document.getElementById("datasheet-content");
  var dsCloseBtn = document.getElementById("ds-close");
  var dsPrevBtn = document.getElementById("ds-prev");
  var dsNextBtn = document.getElementById("ds-next");

  var lightboxModal = document.getElementById("lightbox-modal");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCounter = document.getElementById("lightbox-counter");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lbPrevBtn = document.getElementById("lb-prev");
  var lbNextBtn = document.getElementById("lb-next");
  var lbZoomBtn = document.getElementById("lb-zoom");
  var lbCloseBtn = document.getElementById("lb-close");

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Theme Management
  function updateThemeButton() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeToggleBtn.querySelector(".theme-label").textContent = isDark ? "Light" : "Dark";
  }

  themeToggleBtn.addEventListener("click", function () {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("cad-portfolio-theme", next);
    } catch (e) {}
    updateThemeButton();
  });

  // Render Profile
  function renderProfile() {
    var summaryEl = document.getElementById("hero-summary");
    var affEl = document.getElementById("hero-affiliation");
    var posEl = document.getElementById("hero-positions");
    var stackEl = document.getElementById("stack-chips");
    var credEl = document.getElementById("credentials-grid");
    var tbCountEl = document.getElementById("tb-project-count");

    if (tbCountEl) {
      var countStr = PROJECTS.length < 10 ? "0" + PROJECTS.length : String(PROJECTS.length);
      tbCountEl.textContent = countStr + " DATASHEETS";
    }

    if (summaryEl) summaryEl.textContent = PROFILE.summary || "";
    if (affEl) affEl.textContent = PROFILE.affiliation || "";

    if (posEl && Array.isArray(PROFILE.positions)) {
      posEl.innerHTML = PROFILE.positions
        .map(function (p) {
          return '<span class="position-item">' + escapeHtml(p) + "</span>";
        })
        .join("");
    }

    if (stackEl && Array.isArray(PROFILE.tools)) {
      stackEl.innerHTML = PROFILE.tools
        .map(function (t) {
          return '<span class="stack-chip">' + escapeHtml(t) + "</span>";
        })
        .join("");
    }

    if (credEl && Array.isArray(PROFILE.certifications)) {
      credEl.innerHTML = PROFILE.certifications
        .map(function (c) {
          return (
            '<article class="credential-card">' +
            '<h3 class="credential-title">' + escapeHtml(c.title) + "</h3>" +
            '<div class="credential-issuer">' + escapeHtml(c.issuer) + "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  // Render Project Grid
  function renderProjects() {
    var filtered = PROJECTS.filter(function (p) {
      return activeCategory === "All" || p.category === activeCategory;
    });

    projectCount.textContent = filtered.length + " / " + PROJECTS.length + " PROJECTS";

    projectGrid.innerHTML = filtered
      .map(function (p) {
        return (
          '<article class="project-card" data-slug="' + escapeHtml(p.slug) + '">' +
          '<div class="card-media">' +
          '<img src="' + escapeHtml(p.coverImage) + '" alt="' + escapeHtml(p.title) + ' engineering schematic" loading="lazy">' +
          "</div>" +
          '<div class="card-body">' +
          '<div class="card-meta-row">' +
          '<span class="card-id">' + escapeHtml(p.id) + "</span>" +
          '<span class="card-category">' + escapeHtml(p.category) + "</span>" +
          "</div>" +
          '<h3 class="card-title">' + escapeHtml(p.title) + "</h3>" +
          '<p class="card-summary">' + escapeHtml(p.summary) + "</p>" +
          '<div class="card-footer">' +
          '<span class="card-tools">' + escapeHtml((p.tools || []).join(" · ")) + "</span>" +
          '<button type="button" class="card-open-btn" data-open-slug="' + escapeHtml(p.slug) + '">Open Datasheet &rarr;</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  // Filter Tabs
  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activeCategory = tab.getAttribute("data-category");
      filterTabs.forEach(function (t) {
        var isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      renderProjects();
    });
  });

  // Event delegation for opening project datasheet
  projectGrid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-open-slug]");
    if (btn) {
      var slug = btn.getAttribute("data-open-slug");
      window.location.hash = "#/project/" + slug;
    }
  });

  // Lazy-load model-viewer ONLY when a project has a non-empty glbSrc
  function ensureModelViewer() {
    if (modelViewerLoaded) return;
    modelViewerLoaded = true;
    var s = document.createElement("script");
    s.type = "module";
    s.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";
    document.head.appendChild(s);
  }

  // Open Datasheet Modal
  function openDatasheetBySlug(slug) {
    var idx = PROJECTS.findIndex(function (p) {
      return p.slug === slug;
    });
    if (idx === -1) return;

    if (datasheetModal.hidden) {
      lastFocusedBeforeModal = document.activeElement;
    }

    activeProjectIndex = idx;
    var p = PROJECTS[idx];
    var topbarTitleEl = document.getElementById("ds-topbar-title");
    if (topbarTitleEl) topbarTitleEl.textContent = p.title;
    var hasGlb = Boolean(p.glbSrc && p.glbSrc.trim() !== "");
    if (hasGlb) ensureModelViewer();

    var metricsHtml = "";
    if (Array.isArray(p.resultsMetrics) && p.resultsMetrics.length > 0) {
      metricsHtml =
        '<div class="ds-metrics-grid">' +
        p.resultsMetrics
          .map(function (m) {
            return (
              '<div class="ds-metric-box">' +
              '<div class="ds-spec-label">' + escapeHtml(m.label) + "</div>" +
              '<div class="ds-spec-value">' + escapeHtml(m.value) + "</div>" +
              (m.note ? '<div class="mono" style="font-size:0.7rem;color:var(--muted);margin-top:4px;">' + escapeHtml(m.note) + "</div>" : "") +
              "</div>"
            );
          })
          .join("") +
        "</div>";
    }

    var gallery = Array.isArray(p.gallery) && p.gallery.length > 0
      ? p.gallery
      : [{ src: p.coverImage, caption: p.title }];
    activeGallery = gallery;

    var activeLeadIndex = 0;
    var leadCaption = gallery[0] ? gallery[0].caption || p.title : p.title;
    var thumbsHtml = "";
    if (gallery.length > 1) {
      thumbsHtml =
        '<div class="ds-thumb-strip" role="list">' +
        gallery
          .map(function (item, gIdx) {
            return (
              '<button type="button" class="ds-thumb-btn' + (gIdx === 0 ? " active" : "") + '" data-thumb-idx="' + gIdx + '" aria-label="View figure ' + (gIdx + 1) + ': ' + escapeHtml(item.caption || p.title) + '">' +
              '<img src="' + escapeHtml(item.src) + '" alt="">' +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    }

    var galleryHtml =
      '<div class="ds-lead-figure">' +
      '<button type="button" class="ds-lead-btn" data-gallery-idx="0" aria-label="Inspect full-resolution figure in lightbox">' +
      '<img id="ds-lead-img" src="' + escapeHtml(gallery[0].src) + '" alt="' + escapeHtml(leadCaption) + '">' +
      "</button>" +
      '<div id="ds-lead-caption" class="ds-gallery-caption">' + escapeHtml(leadCaption) + "</div>" +
      "</div>" +
      thumbsHtml;

    var viewerHtml = "";
    if (hasGlb) {
      viewerHtml =
        '<div class="ds-section">' +
        '<h3 class="ds-section-title">Interactive 3D Model</h3>' +
        '<div class="ds-3d-box">' +
        '<model-viewer src="' + escapeHtml(p.glbSrc) + '" alt="' + escapeHtml(p.title) + ' 3D CAD model" camera-controls auto-rotate shadow-intensity="1"></model-viewer>' +
        "</div>" +
        "</div>";
    }

    var kpisHtml = "";
    if (Array.isArray(p.resultsKpis) && p.resultsKpis.length > 0) {
      kpisHtml =
        '<div class="ds-kpi-strip">' +
        p.resultsKpis
          .map(function (k) {
            return (
              '<div class="ds-kpi-card">' +
              '<div class="ds-kpi-label">' + escapeHtml(k.label) + "</div>" +
              '<div class="ds-kpi-value">' + escapeHtml(k.value) + "</div>" +
              (k.sublabel ? '<div class="ds-kpi-sublabel">' + escapeHtml(k.sublabel) + "</div>" : "") +
              "</div>"
            );
          })
          .join("") +
        "</div>";
    }

    var tableHtml = "";
    if (p.resultsTable && Array.isArray(p.resultsTable.headers) && Array.isArray(p.resultsTable.rows) && p.resultsTable.rows.length > 0) {
      tableHtml =
        '<div class="ds-table-wrap">' +
        '<table class="ds-table">' +
        "<thead><tr>" +
        p.resultsTable.headers.map(function (h) { return "<th>" + escapeHtml(h) + "</th>"; }).join("") +
        "</tr></thead>" +
        "<tbody>" +
        p.resultsTable.rows
          .map(function (row) {
            return (
              "<tr>" +
              row
                .map(function (cell, cIdx) {
                  var cls = cIdx >= 2 ? ' class="num"' : "";
                  return "<td" + cls + ">" + escapeHtml(cell) + "</td>";
                })
                .join("") +
              "</tr>"
            );
          })
          .join("") +
        "</tbody>" +
        "</table>" +
        "</div>";
    }

    var videosHtml = "";
    if (Array.isArray(p.videos) && p.videos.length > 0) {
      videosHtml =
        '<div class="ds-section">' +
        '<h3 class="ds-section-title">04 / Test &amp; Prototype Video</h3>' +
        '<div class="ds-video-grid">' +
        p.videos
          .map(function (v) {
            var src = v.src || "";
            var ytMatch = src.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
            var mediaEl = "";
            if (ytMatch) {
              mediaEl =
                '<div class="ds-video-embed">' +
                '<iframe src="https://www.youtube.com/embed/' + escapeHtml(ytMatch[1]) + '" title="' + escapeHtml(v.caption || p.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
                "</div>";
            } else {
              mediaEl =
                '<video class="ds-video-player" controls playsinline preload="metadata">' +
                '<source src="' + escapeHtml(src) + '">' +
                "</video>";
            }
            return (
              '<div class="ds-video-card">' +
              mediaEl +
              (v.caption ? '<div class="ds-video-caption">' + escapeHtml(v.caption) + "</div>" : "") +
              "</div>"
            );
          })
          .join("") +
        "</div>" +
        "</div>";
    }

    datasheetContent.innerHTML =
      '<div class="ds-header">' +
      '<div class="ds-kicker mono">' + escapeHtml(p.id) + " // " + escapeHtml(p.category) + "</div>" +
      '<h2 id="ds-title" class="ds-title">' + escapeHtml(p.title) + "</h2>" +
      '<p class="ds-summary">' + escapeHtml(p.summary) + "</p>" +
      "</div>" +
      '<div class="ds-spec-grid">' +
      '<div class="ds-spec-cell"><div class="ds-spec-label">Index ID</div><div class="ds-spec-value mono">' + escapeHtml(p.id) + "</div></div>" +
      '<div class="ds-spec-cell"><div class="ds-spec-label">Role</div><div class="ds-spec-value">' + escapeHtml(p.role) + "</div></div>" +
      '<div class="ds-spec-cell"><div class="ds-spec-label">Category</div><div class="ds-spec-value">' + escapeHtml(p.category) + "</div></div>" +
      '<div class="ds-spec-cell"><div class="ds-spec-label">Status / Date</div><div class="ds-spec-value">' + escapeHtml(p.dateStatus) + "</div></div>" +
      '<div class="ds-spec-cell"><div class="ds-spec-label">Tools</div><div class="ds-spec-value mono">' + escapeHtml((p.tools || []).join(", ")) + "</div></div>" +
      '<div class="ds-spec-cell"><div class="ds-spec-label">Key Constraint / Standard</div><div class="ds-spec-value">' + escapeHtml(p.keySpec) + "</div></div>" +
      "</div>" +
      '<div class="ds-section">' +
      '<h3 class="ds-section-title">01 / Constraints</h3>' +
      '<p class="ds-prose">' + escapeHtml(p.problemConstraints) + "</p>" +
      "</div>" +
      '<div class="ds-section">' +
      '<h3 class="ds-section-title">02 / Setup</h3>' +
      '<ul class="ds-list ds-prose">' +
      (p.setupDetails || []).map(function (d) { return "<li>" + escapeHtml(d) + "</li>"; }).join("") +
      "</ul>" +
      "</div>" +
      '<div class="ds-section">' +
      '<h3 class="ds-section-title">03 / Results</h3>' +
      '<ul class="ds-list ds-prose">' +
      (p.resultsNotes || []).map(function (r) { return "<li>" + escapeHtml(r) + "</li>"; }).join("") +
      "</ul>" +
      kpisHtml +
      metricsHtml +
      tableHtml +
      "</div>" +
      videosHtml +
      viewerHtml +
      '<div class="ds-section">' +
      '<h3 class="ds-section-title">05 / Gallery</h3>' +
      galleryHtml +
      "</div>";

    datasheetModal.hidden = false;
    document.body.classList.add("modal-open");
    dsCloseBtn.focus();
  }

  function closeDatasheet() {
    if (datasheetModal.hidden) return;
    datasheetModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (window.location.hash.indexOf("#/project/") === 0) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  dsCloseBtn.addEventListener("click", closeDatasheet);
  datasheetModal.addEventListener("click", function (e) {
    if (e.target === datasheetModal) closeDatasheet();
  });

  dsPrevBtn.addEventListener("click", function () {
    if (PROJECTS.length === 0) return;
    var prevIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    window.location.hash = "#/project/" + PROJECTS[prevIdx].slug;
  });

  dsNextBtn.addEventListener("click", function () {
    if (PROJECTS.length === 0) return;
    var nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
    window.location.hash = "#/project/" + PROJECTS[nextIdx].slug;
  });

  // Lightbox
  function openLightbox(idx) {
    if (!activeGallery.length) return;
    lastFocusedBeforeLightbox = document.activeElement;
    activeLightboxIndex = idx;
    updateLightboxImage();
    lightboxModal.hidden = false;
    lbCloseBtn.focus();
  }

  function updateLightboxImage() {
    var item = activeGallery[activeLightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "";
    lightboxImg.classList.remove("zoomed");
    lbZoomBtn.textContent = "ZOOM 100%";
    lightboxCounter.textContent = (activeLightboxIndex + 1) + " / " + activeGallery.length;
    lightboxCaption.textContent = item.caption || "";
  }

  function closeLightbox() {
    if (lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    lightboxImg.classList.remove("zoomed");
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
      lastFocusedBeforeLightbox.focus();
    }
  }

  datasheetContent.addEventListener("click", function (e) {
    var thumbBtn = e.target.closest("[data-thumb-idx]");
    if (thumbBtn) {
      var tIdx = parseInt(thumbBtn.getAttribute("data-thumb-idx"), 10) || 0;
      var item = activeGallery[tIdx];
      if (item) {
        var leadImg = document.getElementById("ds-lead-img");
        var leadCap = document.getElementById("ds-lead-caption");
        var leadBtn = datasheetContent.querySelector(".ds-lead-btn");
        if (leadImg) {
          leadImg.src = item.src;
          leadImg.alt = item.caption || "";
        }
        if (leadCap) leadCap.textContent = item.caption || "";
        if (leadBtn) leadBtn.setAttribute("data-gallery-idx", String(tIdx));
        datasheetContent.querySelectorAll(".ds-thumb-btn").forEach(function (b) {
          b.classList.toggle("active", b === thumbBtn);
        });
      }
      return;
    }

    var item = e.target.closest("[data-gallery-idx]");
    if (item) {
      openLightbox(parseInt(item.getAttribute("data-gallery-idx"), 10) || 0);
    }
  });

  lbCloseBtn.addEventListener("click", closeLightbox);
  lbZoomBtn.addEventListener("click", function () {
    var isZoomed = lightboxImg.classList.toggle("zoomed");
    lbZoomBtn.textContent = isZoomed ? "FIT" : "ZOOM 100%";
  });
  lightboxImg.addEventListener("click", function () {
    var isZoomed = lightboxImg.classList.toggle("zoomed");
    lbZoomBtn.textContent = isZoomed ? "FIT" : "ZOOM 100%";
  });
  lbPrevBtn.addEventListener("click", function () {
    if (!activeGallery.length) return;
    activeLightboxIndex = (activeLightboxIndex - 1 + activeGallery.length) % activeGallery.length;
    updateLightboxImage();
  });
  lbNextBtn.addEventListener("click", function () {
    if (!activeGallery.length) return;
    activeLightboxIndex = (activeLightboxIndex + 1) % activeGallery.length;
    updateLightboxImage();
  });

  // Keyboard Navigation
  document.addEventListener("keydown", function (e) {
    if (!lightboxModal.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        lbPrevBtn.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        lbNextBtn.click();
      }
      return;
    }

    if (!datasheetModal.hidden && e.key === "Escape") {
      e.preventDefault();
      closeDatasheet();
    }
  });

  // Hash Routing
  function handleHashChange() {
    var hash = window.location.hash || "";
    if (hash.indexOf("#/project/") === 0) {
      var slug = hash.slice("#/project/".length).trim();
      openDatasheetBySlug(slug);
    } else if (!datasheetModal.hidden) {
      closeDatasheet();
    }
  }

  window.addEventListener("hashchange", handleHashChange);

  // Init
  updateThemeButton();
  renderProfile();
  renderProjects();
  handleHashChange();
})();
