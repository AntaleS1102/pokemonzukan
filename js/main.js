document.addEventListener("DOMContentLoaded", () => {
  const TYPE_LABELS = {
    normal: "ノーマル",
    fire: "ほのお",
    water: "みず",
    grass: "くさ",
    electric: "でんき",
    ice: "こおり",
    fighting: "かくとう",
    poison: "どく",
    ground: "じめん",
    flying: "ひこう",
    psychic: "エスパー",
    bug: "むし",
    rock: "いわ",
    ghost: "ゴースト",
    dragon: "ドラゴン",
    dark: "あく",
    steel: "はがね",
    fairy: "フェアリー",
  };

  const container = document.getElementById("pokemon-list");
  const keywordInput = document.getElementById("keyword");
  const searchBtn = document.getElementById("btn-search");
  const sortSelect = document.getElementById("sort");
  const badges = document.querySelectorAll(".type-badge");

  let allPokemon = [];
  let selectedTypes = []; // ← 複数タイプ用

  /* =========================
     描画
  ========================= */
  function renderPokemon(list) {
    container.innerHTML = "";

    if (list.length === 0) {
      container.innerHTML = "<p>該当するポケモンがいません</p>";
      return;
    }

    list.forEach((p) => {
      const card = document.createElement("a");
      card.href = `detail.html?id=${p.id}`;
      card.className = `pokemon-card type-${p.type[0]}`;

      card.innerHTML = `
        <div class="card-header">
          <span class="dex-no">No. ${String(p.id).padStart(3, "0")}</span>
          <span class="jp-name">${p.name}</span>
        </div>

        <div class="card-body">
          <div class="image-placeholder">
            <img src="${p.image}" alt="${p.name}">
          </div>

          <div class="info">
            <div class="type-row">
              ${p.type
                .map(
                  (t) =>
                    `<span class="type-chip type-${t}">
                      ${TYPE_LABELS[t]}
                    </span>`,
                )
                .join("")}
            </div>
            <p class="description">${p.description}</p>
          </div>
        </div>
      `;

      container.appendChild(card);
    });
  }

  /* =========================
     並び替え
  ========================= */
  function sortPokemon(list) {
    const mode = sortSelect.value;
    const sorted = [...list];

    if (mode.includes("昇順")) {
      sorted.sort((a, b) => a.id - b.id);
    } else if (mode.includes("降順")) {
      sorted.sort((a, b) => b.id - a.id);
    } else if (mode.includes("50音")) {
      sorted.sort((a, b) => a.name.localeCompare(b.name, "ja"));
    }

    return sorted;
  }

  /* =========================
     フィルター統合
  ========================= */
  function applyFilter() {
    const keyword = keywordInput.value.trim();

    let filtered = allPokemon.filter((p) => {
      // 名前 / No
      const matchKeyword =
        p.name.includes(keyword) ||
        String(p.id).includes(keyword) ||
        String(p.id).padStart(3, "0").includes(keyword);

      // 複数タイプ（AND）
      const matchTypes =
        selectedTypes.length === 0 ||
        selectedTypes.every((t) => p.type.includes(t));

      return matchKeyword && matchTypes;
    });

    filtered = sortPokemon(filtered);
    renderPokemon(filtered);
  }

  /* =========================
     タイプクリック（複数）
  ========================= */
  badges.forEach((badge) => {
    badge.addEventListener("click", () => {
      const type = badge.dataset.type;

      if (selectedTypes.includes(type)) {
        // 解除
        selectedTypes = selectedTypes.filter((t) => t !== type);
        badge.classList.remove("active");
      } else {
        // 追加
        selectedTypes.push(type);
        badge.classList.add("active");
      }

      applyFilter();
    });
  });

  /* =========================
     イベント
  ========================= */
  searchBtn.addEventListener("click", applyFilter);
  keywordInput.addEventListener("input", applyFilter);
  sortSelect.addEventListener("change", applyFilter);

  /* =========================
     初期読み込み
  ========================= */
  fetch("data/pokemon.json")
    .then((res) => res.json())
    .then((data) => {
      allPokemon = data;
      applyFilter();
    })
    .catch((err) => {
      console.error("ポケモンデータ読み込み失敗", err);
    });
});
