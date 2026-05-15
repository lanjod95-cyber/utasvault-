const defaultConfig = {
  site_title: "UTASVault",
  hero_title: "Your Complete Academic Platform",
  hero_subtitle:
    "Access all your study materials, summaries, and past exams in one reliable and organized place",
  cta_button: "Get Started",
  features_title: "Platform Features",
  feature_1_title: "Comprehensive Summaries",
  feature_1_desc:
    "Detailed study summaries for all subjects prepared by top-performing students",
  feature_2_title: "Previous Exams",
  feature_2_desc:
    "Extensive collection of previous exams with solutions and detailed explanations",
  feature_4_title: "Collaborative Sharing",
  feature_4_desc: "Easily share your notes and resources with fellow students",
  footer_text:
    "UTASVault - A comprehensive academic platform for University of Technology and Applied Sciences students\nWe strive to provide a reliable and organized source for educational resources",
  background_color: "#1e3c72",
  secondary_surface: "#ffffff",
  text_color: "#333333",
  primary_action: "#ff6b35",
  secondary_action: "#2a5298",
};

const BACKEND_URL = "https://utasvault-production.up.railway.app";
const API_BASE = BACKEND_URL;

const apiFetch = async (path, options) => {
  const url = API_BASE + path;
  return await fetch(url, options);
};

const categoryData = {
  engineering: {
    title: "Engineering Resources",
    description:
      "Comprehensive collection of engineering materials including mechanical, electrical, and civil engineering courses.",
    items: [
      "Mechanical Engineering: Thermodynamics, Mechanics, CAD",
      "Electrical Engineering: Circuits, Electronics, Power Systems",
      "Civil Engineering: Structures, Materials, Surveying",
      "Engineering Mathematics and Physics",
      "Lab Reports and Project Examples",
    ],
  },
  business: {
    title: "Business & Management",
    description:
      "Essential resources for business students covering all aspects of business administration and management.",
    items: [
      "Financial Accounting and Management Accounting",
      "Business Management and Strategic Planning",
      "Marketing Principles and Digital Marketing",
      "Economics: Micro and Macroeconomics",
      "Human Resource Management",
    ],
  },
  it: {
    title: "Information Technology",
    description:
      "Complete IT resources from programming basics to advanced cybersecurity topics.",
    items: [
      "Programming: Python, Java, C++, Web Development",
      "Database Management: SQL, Oracle, MongoDB",
      "Computer Networks and Communication",
      "Cybersecurity and Information Security",
      "Operating Systems and System Administration",
    ],
  },

  general: {
    title: "General Education",
    description:
      "Foundation and general education courses required across all programs.",
    items: [
      "Mathematics: Calculus, Statistics, Algebra",
      "English: Academic Writing, Communication Skills",
      "Arabic Language and Islamic Studies",
      "Critical Thinking and Problem Solving",
      "Computer Literacy and IT Skills",
    ],
  },
};

const featureData = {
  summaries: {
    title: "Study Summaries",
    description:
      "Access comprehensive summaries created by top students, organized by subject and topic.",
    items: ["Organized by course and chapter"],
  },
  exams: {
    title: "Previous Exams Collection",
    description:
      "Browse through extensive collection of previous exams with detailed solutions.",
    items: ["Exams from previous semesters"],
  },

  sharing: {
    title: "Collaborative Platform",
    description:
      "Share your knowledge and help fellow students succeed together.",
    items: ["Upload your study materials"],
  },
};

let currentUser = null;

const modal = document.getElementById("modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalList = document.getElementById("modal-list");

const authModal = document.getElementById("auth-modal");
const authModalClose = document.getElementById("auth-modal-close");
const loginLink = document.getElementById("login-link");
const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const successMessage = document.getElementById("success-message");
const pageToast = document.getElementById("page-toast");
const userMenu = document.getElementById("user-menu");
const userAvatar = document.getElementById("user-avatar");
const userName = document.getElementById("user-name");
const logoutBtn = document.getElementById("logout-btn");

function showModal(title, description, items) {
  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modalList.innerHTML = "";

  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item;
    li.style.cursor = "pointer";

    // ✅ ربط خيار Upload your study materials
    if (title === "Collaborative Platform" && index === 0) {
      li.addEventListener("click", () => {
        modal.classList.remove("active"); // يقفل القائمة
        uploadModal.classList.add("active"); // يفتح نافذة الرفع
      });
    }

    modalList.appendChild(li);
  });

  modal.classList.add("active");
}

function hideModal() {
  modal.classList.remove("active");
}

function showAuthModal() {
  authModal.classList.add("active");
}

function hideAuthModal() {
  authModal.classList.remove("active");
  resetForms();
}

function resetForms() {
  loginForm.reset();
  signupForm.reset();
  document.querySelectorAll(".form-error").forEach((error) => {
    error.classList.remove("active");
  });
  successMessage.classList.remove("active");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  // At least 8 characters, one uppercase, one lowercase, one number
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return regex.test(password);
}

function showError(errorId) {
  document.getElementById(errorId).classList.add("active");
}

function hideErrors() {
  document.querySelectorAll(".form-error").forEach((error) => {
    error.classList.remove("active");
  });
}

function showSuccess(message) {
  if (successMessage) {
    successMessage.textContent = message;
    successMessage.classList.add("active");
  }
  if (pageToast) {
    pageToast.textContent = message;
    pageToast.classList.add("active");
    setTimeout(() => {
      pageToast.classList.remove("active");
    }, 3000);
  }
  setTimeout(() => {
    if (successMessage) {
      successMessage.classList.remove("active");
    }
  }, 3000);
}

function loginUser(email, name) {
  currentUser = { email, name };
  loginLink.style.display = "none";
  userMenu.classList.add("active");
  userName.textContent = name;
  userAvatar.textContent = name.charAt(0).toUpperCase();
  hideAuthModal();
  showSuccess("Welcome back, " + name + "!");
}

function logoutUser() {
  currentUser = null;
  loginLink.style.display = "block";
  userMenu.classList.remove("active");
}

modalClose.addEventListener("click", hideModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    hideModal();
  }
});


loginLink.addEventListener("click", (e) => {
  e.preventDefault();
  showAuthModal();
});

logoutBtn.addEventListener("click", () => {
  logoutUser();
  showSuccess("You have been logged out successfully!");
});

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    authTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const tabName = tab.dataset.tab;
    document.querySelectorAll(".auth-form").forEach((form) => {
      form.classList.remove("active");
    });

    if (tabName === "login") {
      loginForm.classList.add("active");
    } else {
      signupForm.classList.add("active");
    }

    hideErrors();
    successMessage.classList.remove("active");
  });
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideErrors();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  try {
    const res = await apiFetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    loginUser(data.email, data.name);
  } catch (err) {
    alert("Server not responding");
  }
});

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideErrors();

  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;

  if (!validatePassword(password)) {
    showError("signup-password-error");
    return;
  }

  if (password !== confirm) {
    showError("signup-confirm-error");
    return;
  }

  try {
    const res = await apiFetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    loginUser(email, name);
    showSuccess(`Welcome to UTASVault, ${name}!`);
  } catch (err) {
    alert("Server not responding");
  }
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;
    const data = categoryData[category];
    showModal(data.title, data.description, data.items);
  });
});

document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.classList.contains("feature-action")) {
      e.preventDefault();
    }
    const feature = card.dataset.feature;
    const data = featureData[feature];
    showModal(data.title, data.description, data.items);
  });
});

const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-button");
const searchMessage = document.getElementById("search-message");
const searchResults = document.getElementById("search-results");
const searchSuggestions = document.getElementById("search-suggestions");

const searchSuggestionItems = [
  ...Object.entries(categoryData).map(([key, data]) => ({
    text: data.title,
    type: "category",
    id: key,
  })),
  ...Object.entries(featureData).map(([key, data]) => ({
    text: data.title,
    type: "feature",
    id: key,
  })),
];

function renderSearchSuggestions(query) {
  searchSuggestions.innerHTML = "";
  if (!query) return;

  const matches = searchSuggestionItems.filter((item) =>
    item.text.toLowerCase().startsWith(query),
  );

  matches.slice(0, 6).forEach((item) => {
    const suggestion = document.createElement("div");
    suggestion.className = "search-suggestion-item";
    suggestion.textContent = item.text;
    suggestion.addEventListener("mousedown", (event) => {
      event.preventDefault();
      searchInput.value = item.text;
      performSearch();
      searchSuggestions.innerHTML = "";
    });
    searchSuggestions.appendChild(suggestion);
  });
}

function scrollToResultTarget(result) {
  let selector = "";
  if (result.type === "category") {
    selector = `[data-category="${result.id}"]`;
  } else if (result.type === "feature") {
    selector = `.feature-card[data-feature="${result.id}"]`;
  }
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.add("search-target-highlight");
    window.setTimeout(() => {
      target.classList.remove("search-target-highlight");
    }, 2000);
  }
}

function renderSearchResults(results) {
  searchResults.innerHTML = "";
  results.forEach((item) => {
    const card = document.createElement("div");
    card.className = "search-result-item";
    card.innerHTML = `<h3>${item.title}</h3><p>${item.description}</p>`;
    card.addEventListener("click", () => scrollToResultTarget(item));
    searchResults.appendChild(card);
  });
}

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  const categoryCards = document.querySelectorAll(".category-card");
  const featureCards = document.querySelectorAll(".feature-card");
  let found = 0;
  const results = [];

  const applyMatch = (card, rawTitle, rawDescription, type, id) => {
    const title = rawTitle.toLowerCase();
    const description = rawDescription.toLowerCase();
    const match = title.includes(query) || description.includes(query);
    card.style.display = query && !match ? "none" : "";
    if (query && match) {
      found += 1;
      results.push({ title: rawTitle, description: rawDescription, type, id });
    }
  };

  categoryCards.forEach((card) => {
    const rawTitle = card.querySelector(".category-title").textContent;
    const rawDescription = card.querySelector(".category-description").textContent;
    applyMatch(card, rawTitle, rawDescription, "category", card.dataset.category);
  });

  featureCards.forEach((card) => {
    const rawTitle = card.querySelector(".feature-title").textContent;
    const rawDescription = card.querySelector(".feature-description").textContent;
    applyMatch(card, rawTitle, rawDescription, "feature", card.dataset.feature);
  });

  if (!query) {
    searchMessage.textContent = "";
    searchResults.innerHTML = "";
  } else if (found === 0) {
    searchMessage.textContent = "No results found. Try another search.";
    searchResults.innerHTML = "";
  } else {
    searchMessage.textContent = `Found ${found} result${found === 1 ? "" : "s"}.`;
    renderSearchResults(results);
  }
}

if (searchButton) {
  searchButton.addEventListener("click", performSearch);
}
if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    renderSearchSuggestions(event.target.value.trim().toLowerCase());
  });
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      performSearch();
      searchSuggestions.innerHTML = "";
    }
  });
}

document.addEventListener("click", (event) => {
  if (!searchSuggestions.contains(event.target) && event.target !== searchInput) {
    searchSuggestions.innerHTML = "";
  }
});

document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

async function onConfigChange(config) {
  const siteTitleEl = document.getElementById("site-title");
  const heroTitleEl = document.getElementById("hero-title");
  const heroSubtitleEl = document.getElementById("hero-subtitle");
  const ctaButtonEl = document.getElementById("cta-button");
  const featuresTitleEl = document.getElementById("features-title");
  const feature1TitleEl = document.getElementById("feature-1-title");
  const feature1DescEl = document.getElementById("feature-1-desc");
  const feature2TitleEl = document.getElementById("feature-2-title");
  const feature2DescEl = document.getElementById("feature-2-desc");
  const feature3TitleEl = document.getElementById("feature-3-title");
  const feature3DescEl = document.getElementById("feature-3-desc");
  const feature4TitleEl = document.getElementById("feature-4-title");
  const feature4DescEl = document.getElementById("feature-4-desc");
  const footerTextEl = document.getElementById("footer-text");

  if (siteTitleEl)
    siteTitleEl.textContent = config.site_title || defaultConfig.site_title;
  if (heroTitleEl)
    heroTitleEl.textContent = config.hero_title || defaultConfig.hero_title;
  if (heroSubtitleEl)
    heroSubtitleEl.textContent =
      config.hero_subtitle || defaultConfig.hero_subtitle;
  if (ctaButtonEl)
    ctaButtonEl.textContent = config.cta_button || defaultConfig.cta_button;
  if (featuresTitleEl)
    featuresTitleEl.textContent =
      config.features_title || defaultConfig.features_title;
  if (feature1TitleEl)
    feature1TitleEl.textContent =
      config.feature_1_title || defaultConfig.feature_1_title;
  if (feature1DescEl)
    feature1DescEl.textContent =
      config.feature_1_desc || defaultConfig.feature_1_desc;
  if (feature2TitleEl)
    feature2TitleEl.textContent =
      config.feature_2_title || defaultConfig.feature_2_title;
  if (feature2DescEl)
    feature2DescEl.textContent =
      config.feature_2_desc || defaultConfig.feature_2_desc;
  if (feature3TitleEl)
    feature3TitleEl.textContent =
      config.feature_3_title || defaultConfig.feature_3_title;
  if (feature3DescEl)
    feature3DescEl.textContent =
      config.feature_3_desc || defaultConfig.feature_3_desc;
  if (feature4TitleEl)
    feature4TitleEl.textContent =
      config.feature_4_title || defaultConfig.feature_4_title;
  if (feature4DescEl)
    feature4DescEl.textContent =
      config.feature_4_desc || defaultConfig.feature_4_desc;
  if (footerTextEl) {
    const footerLines = (config.footer_text || defaultConfig.footer_text).split(
      "\n",
    );
    footerTextEl.innerHTML = footerLines.join("<br>");
  }

  const bgColor = config.background_color || defaultConfig.background_color;
  const surfaceColor =
    config.secondary_surface || defaultConfig.secondary_surface;
  const textColor = config.text_color || defaultConfig.text_color;
  const primaryAction = config.primary_action || defaultConfig.primary_action;
  const secondaryAction =
    config.secondary_action || defaultConfig.secondary_action;

  const appWrapper = document.querySelector(".app-wrapper");
  if (appWrapper) {
    appWrapper.style.background =
      "linear-gradient 135deg, ${bgColor} 0%, ${secondaryAction} 100%";
  }

  const navbar = document.querySelector(".navbar");
  const searchSection = document.querySelector(".search-section");
  const featureCards = document.querySelectorAll(".feature-card");
  const categoryCards = document.querySelectorAll(".category-card");
  const modalContents = document.querySelectorAll(".modal-content");

  if (navbar) navbar.style.background = rgba(255, 255, 255, 0.98);
  if (searchSection) searchSection.style.background = surfaceColor;

  modalContents.forEach((content) => {
    content.style.background = surfaceColor;
  });

  featureCards.forEach((card) => {
    card.style.background = surfaceColor;
  });
  categoryCards.forEach((card) => {
    card.style.background = surfaceColor;
  });

  const navLinks = document.querySelectorAll(".nav-links a:not(.login-btn)");
  const featureTitles = document.querySelectorAll(".feature-title");
  const categoryTitles = document.querySelectorAll(".category-title");
  const featureDescs = document.querySelectorAll(".feature-description");
  const categoryDescs = document.querySelectorAll(".category-description");
  const formLabels = document.querySelectorAll(".form-group label");

  navLinks.forEach((link) => {
    link.style.color = textColor;
  });
  featureTitles.forEach((title) => {
    title.style.color = bgColor;
  });
  categoryTitles.forEach((title) => {
    title.style.color = bgColor;
  });
  featureDescs.forEach((desc) => {
    desc.style.color = textColor;
  });
  categoryDescs.forEach((desc) => {
    desc.style.color = textColor;
  });
  formLabels.forEach((label) => {
    label.style.color = textColor;
  });

  if (ctaButtonEl) {
    ctaButtonEl.style.background =
      "linear-gradient 135deg, ${primaryAction} 0%, #ff8c42 100%";
    ctaButtonEl.style.boxShadow = "0 4px 20px ${primaryAction}66";
  }

  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn) {
    loginBtn.style.background =
      linear - gradient("135deg, ${primaryAction} 0%, #ff8c42 100%");
  }

  const searchButton = document.querySelector(".search-button");
  const formSubmits = document.querySelectorAll(".form-submit");
  if (searchButton) {
    searchButton.style.background = bgColor;
  }
  formSubmits.forEach((submit) => {
    submit.style.background =
      "linear-gradient 135deg, ${bgColor} 0%, ${secondaryAction} 100%";
  });

  const statNumbers = document.querySelectorAll(".stat-number");
  const categoryCounts = document.querySelectorAll(".category-count");
  const filterTabsActive = document.querySelectorAll(".filter-tab.active");

  statNumbers.forEach((num) => {
    num.style.color = primaryAction;
  });
  categoryCounts.forEach((count) => {
    count.style.color = primaryAction;
  });
  filterTabsActive.forEach((tab) => {
    tab.style.background = primaryAction;
    tab.style.borderColor = primaryAction;
  });
}

function mapToCapabilities(config) {
  return {
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) => {
          if (window.elementSdk && window.elementSdk.config) {
            window.elementSdk.config.background_color = value;
            window.elementSdk.setConfig({ background_color: value });
          }
        },
      },
      {
        get: () => config.secondary_surface || defaultConfig.secondary_surface,
        set: (value) => {
          if (window.elementSdk && window.elementSdk.config) {
            window.elementSdk.config.secondary_surface = value;
            window.elementSdk.setConfig({ secondary_surface: value });
          }
        },
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          if (window.elementSdk && window.elementSdk.config) {
            window.elementSdk.config.text_color = value;
            window.elementSdk.setConfig({ text_color: value });
          }
        },
      },
      {
        get: () => config.primary_action || defaultConfig.primary_action,
        set: (value) => {
          if (window.elementSdk && window.elementSdk.config) {
            window.elementSdk.config.primary_action = value;
            window.elementSdk.setConfig({ primary_action: value });
          }
        },
      },
      {
        get: () => config.secondary_action || defaultConfig.secondary_action,
        set: (value) => {
          if (window.elementSdk && window.elementSdk.config) {
            window.elementSdk.config.secondary_action = value;
            window.elementSdk.setConfig({ secondary_action: value });
          }
        },
      },
    ],
    borderables: [],
    fontEditable: undefined,
    fontSizeable: undefined,
  };
}

function mapToEditPanelValues(config) {
  return new Map([
    ["site_title", config.site_title || defaultConfig.site_title],
    ["hero_title", config.hero_title || defaultConfig.hero_title],
    ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
    ["cta_button", config.cta_button || defaultConfig.cta_button],
    ["features_title", config.features_title || defaultConfig.features_title],
    [
      "feature_1_title",
      config.feature_1_title || defaultConfig.feature_1_title,
    ],
    ["feature_1_desc", config.feature_1_desc || defaultConfig.feature_1_desc],
    [
      "feature_2_title",
      config.feature_2_title || defaultConfig.feature_2_title,
    ],
    ["feature_2_desc", config.feature_2_desc || defaultConfig.feature_2_desc],
    [
      "feature_3_title",
      config.feature_3_title || defaultConfig.feature_3_title,
    ],
    ["feature_3_desc", config.feature_3_desc || defaultConfig.feature_3_desc],
    [
      "feature_4_title",
      config.feature_4_title || defaultConfig.feature_4_title,
    ],
    ["feature_4_desc", config.feature_4_desc || defaultConfig.feature_4_desc],
    ["footer_text", config.footer_text || defaultConfig.footer_text],
  ]);
}

/*-----------------------------------رفع الملفات----------------------------------------------*/
const uploadModal = document.getElementById("upload-modal");
const uploadClose = document.getElementById("upload-close");

uploadClose.addEventListener("click", () => {
  uploadModal.classList.remove("active");
  uploadModal.style.display = "";
});

uploadModal.addEventListener("click", (event) => {
  if (event.target === uploadModal) {
    uploadModal.classList.remove("active");
    uploadModal.style.display = "";
  }
});

// Enhanced File Upload Handler
const fileInput = document.getElementById("material-file");
const fileUploadArea = document.querySelector(".file-upload-area");
const uploadForm = document.getElementById("upload-form");

// Allowed file extensions
const allowedExtensions = [
  "pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", 
  "txt", "jpg", "jpeg", "png", "gif", "zip", "rar"
];

// File size limit (50MB)
const maxFileSize = 50 * 1024 * 1024;

function validateFile(file) {
  if (!file) {
    return { valid: false, message: "No file selected" };
  }

  const fileExtension = file.name.split(".").pop().toLowerCase();
  
  if (!allowedExtensions.includes(fileExtension)) {
    return { 
      valid: false, 
      message: `File type .${fileExtension} is not allowed. Allowed types: ${allowedExtensions.join(", ")}` 
    };
  }

  if (file.size > maxFileSize) {
    return { 
      valid: false, 
      message: `File size exceeds 50MB limit. Your file is ${(file.size / (1024 * 1024)).toFixed(2)}MB` 
    };
  }

  return { valid: true, message: "File is valid" };
}

function updateFileDisplay(file) {
  if (file) {
    const fileName = file.name;
    const fileSize = (file.size / (1024 * 1024)).toFixed(2);
    const uploadText = fileUploadArea.querySelector(".upload-text");
    uploadText.textContent = `✓ ${fileName} (${fileSize}MB)`;
    fileUploadArea.style.borderColor = "#28a745";
    fileUploadArea.querySelector(".upload-icon").style.stroke = "#28a745";
  }
}

function resetFileDisplay() {
  const uploadText = fileUploadArea.querySelector(".upload-text");
  uploadText.textContent = "Click to select or drag file here";
  fileUploadArea.style.borderColor = "";
  fileUploadArea.querySelector(".upload-icon").style.stroke = "";
}

// Click to upload
fileUploadArea.addEventListener("click", () => {
  fileInput.click();
});

// File input change
fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const validation = validateFile(file);
    if (validation.valid) {
      updateFileDisplay(file);
    } else {
      resetFileDisplay();
      fileInput.value = "";
      showUploadMessage(validation.message, "error");
    }
  }
});

// Drag and drop
fileUploadArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  e.stopPropagation();
  fileUploadArea.style.borderColor = "#ff6b35";
  fileUploadArea.style.backgroundColor = "rgba(255, 107, 53, 0.1)";
});

fileUploadArea.addEventListener("dragleave", (e) => {
  e.preventDefault();
  e.stopPropagation();
  fileUploadArea.style.borderColor = "";
  fileUploadArea.style.backgroundColor = "";
});

fileUploadArea.addEventListener("drop", (e) => {
  e.preventDefault();
  e.stopPropagation();
  fileUploadArea.style.borderColor = "";
  fileUploadArea.style.backgroundColor = "";
  
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    const file = files[0];
    const validation = validateFile(file);
    if (validation.valid) {
      fileInput.files = files;
      updateFileDisplay(file);
    } else {
      resetFileDisplay();
      fileInput.value = "";
      showUploadMessage(validation.message, "error");
    }
  }
});

// Show upload message with styling
function showUploadMessage(message, type = "info") {
  const messageBox = document.getElementById("upload-message");
  messageBox.className = `upload-message ${type}`;
  messageBox.textContent = message;
  messageBox.style.display = "block";
  
  // Auto-hide success messages after 5 seconds
  if (type === "success") {
    setTimeout(() => {
      messageBox.style.display = "none";
    }, 5000);
  }
}

// Form submission
uploadForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("material-title").value.trim();
  const desc = document.getElementById("material-desc").value.trim();
  const category = document.getElementById("material-category").value;
  const topic = document.getElementById("material-topic").value;
  const file = fileInput.files[0];

  // Validation
  if (!title) {
    showUploadMessage("Please enter a material title", "error");
    return;
  }

  if (!category) {
    showUploadMessage("Please select a category", "error");
    return;
  }

  if (!topic) {
    showUploadMessage("Please select a detailed topic", "error");
    return;
  }

  if (!file) {
    showUploadMessage("Please select a file to upload", "error");
    return;
  }

  const validation = validateFile(file);
  if (!validation.valid) {
    showUploadMessage(validation.message, "error");
    return;
  }

  // Prepare form data
  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", desc);
  formData.append("category", category);
  formData.append("topic", topic);
  formData.append("file", file);

  try {
    showUploadMessage("⏳ Uploading your material...", "info");
    
    const res = await apiFetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { message: text || "Server error" };
    }

    if (res.ok) {
      showUploadMessage("✓ " + (data.message || "File uploaded successfully!"), "success");
      uploadForm.reset();
      resetFileDisplay();
      
      // Close modal after successful upload
      setTimeout(() => {
        uploadModal.classList.remove("active");
        uploadModal.style.display = "";
      }, 2000);
    } else {
      showUploadMessage("✗ " + (data.message || "Upload failed. Please try again."), "error");
    }
  } catch (err) {
    showUploadMessage("✗ Server error: " + err.message, "error");
  }
});
