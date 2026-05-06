const languageToggle = document.querySelector("#languageToggle");
const translatableText = document.querySelectorAll(".translatable");

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const projectStatus = document.querySelector("#projectStatus");

const filterNamesEnglish = {
  all: "all areas",
  markets: "markets",
  assets: "alternative assets",
  urban: "urban economics",
  strategy: "strategy",
  community: "community"
};

const filterNamesChinese = {
  all: "全部方向",
  markets: "市场",
  assets: "另类资产",
  urban: "城市经济学",
  strategy: "策略",
  community: "社区与责任"
};

function isChineseActive() {
  return document.body.classList.contains("language-zh");
}

function updateProjectStatus(selectedFilter, visibleCount) {
  if (!projectStatus) {
    return;
  }

  if (isChineseActive()) {
    if (selectedFilter === "all") {
      projectStatus.textContent = "正在显示全部职业兴趣卡片。";
    } else {
      projectStatus.textContent = "正在显示 " + visibleCount + " 张与" + filterNamesChinese[selectedFilter] + "相关的卡片。";
    }
  } else {
    if (selectedFilter === "all") {
      projectStatus.textContent = "Showing all professional interest cards.";
    } else {
      projectStatus.textContent = "Showing " + visibleCount + " card(s) related to " + filterNamesEnglish[selectedFilter] + ".";
    }
  }
}

function getCurrentFilter() {
  const activeFilterButton = document.querySelector(".filter-button.is-active");

  if (activeFilterButton) {
    return activeFilterButton.dataset.filter;
  }

  return "all";
}

function countVisibleCards() {
  let visibleCount = 0;

  projectCards.forEach(function(card) {
    if (!card.classList.contains("is-hidden")) {
      visibleCount = visibleCount + 1;
    }
  });

  return visibleCount;
}

function toggleLanguage() {
  const useChinese = document.body.classList.toggle("language-zh");

  translatableText.forEach(function(item) {
    if (useChinese) {
      item.textContent = item.dataset.zh;
    } else {
      item.textContent = item.dataset.en;
    }
  });

  languageToggle.classList.toggle("is-active", useChinese);
  languageToggle.setAttribute("aria-pressed", useChinese);

  if (useChinese) {
    languageToggle.textContent = "EN";
    document.documentElement.lang = "zh";
  } else {
    languageToggle.textContent = "中文";
    document.documentElement.lang = "en";
  }

  updateProjectStatus(getCurrentFilter(), countVisibleCards());
}

function updateProjectFilter(event) {
  const selectedButton = event.currentTarget;
  const selectedFilter = selectedButton.dataset.filter;

  filterButtons.forEach(function(button) {
    button.classList.remove("is-active");
  });

  selectedButton.classList.add("is-active");

  let visibleCount = 0;

  projectCards.forEach(function(card) {
    const cardCategories = card.dataset.category.split(" ");
    const shouldShow = selectedFilter === "all" || cardCategories.includes(selectedFilter);

    if (shouldShow) {
      card.classList.remove("is-hidden");
      visibleCount = visibleCount + 1;
    } else {
      card.classList.add("is-hidden");
    }
  });

  updateProjectStatus(selectedFilter, visibleCount);
}

if (languageToggle && translatableText.length > 0) {
  languageToggle.addEventListener("click", toggleLanguage);
}

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach(function(button) {
    button.addEventListener("click", updateProjectFilter);
  });
}