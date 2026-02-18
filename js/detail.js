document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const id = Number(params.get("id"));

  const box = document.getElementById("pokemon-detail");
  if (!box) return;

  fetch("data/pokemon.json")
    .then((res) => res.json())
    .then((data) => {
      const current = data.find((p) => p.id === id);
      if (!current) {
        box.innerHTML = "<p>ポケモンが見つかりません。</p>";
        return;
      }

      const TYPE_LABELS = {
        normal: "ノーマル",
        fire: "ほのお",
        water: "みず",
        electric: "でんき",
        grass: "くさ",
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

      document.addEventListener("DOMContentLoaded", () => {
        const id = Number(new URLSearchParams(location.search).get("id"));
        const box = document.getElementById("pokemon-detail");
        if (!box) return;

        fetch("data/pokemon.json")
          .then((res) => res.json())
          .then((data) => {
            const current = data.find((p) => p.id === id);
            if (!current) {
              box.innerHTML = "<p>ポケモンが見つかりません</p>";
              return;
            }

            /* ===== 進化チェーン ===== */

            let chain = [];
            let base = current;

            while (base.evolution?.prev) {
              base = base.evolution.prev;
            }

            let node = base;
            while (node) {
              chain.push(node);
              node = node.evolution?.next ?? null;
            }

            box.innerHTML = `
        <div class="detail-header">
          <h1 class="detail-name">${current.name}</h1>
          <div class="detail-types">
            ${current.type
              .map(
                (t) =>
                  `<span class="type-chip type-${t}">
                    ${TYPE_LABELS[t]}
                  </span>`,
              )
              .join("")}
          </div>
        </div>

        <div class="detail-image">
          <img src="${current.image}">
        </div>

        <p class="detail-description">${current.description}</p>

        <section class="detail-section">
          <h3>ステータス</h3>
          <ul class="status-bars">
            ${statusBar("HP", current.status.hp)}
            ${statusBar("こうげき", current.status.attack)}
            ${statusBar("ぼうぎょ", current.status.defense)}
            ${statusBar("すばやさ", current.status.speed)}
          </ul>
        </section>

        <section class="detail-section">
          <h3>進化</h3>
          <div class="evolution-chain">
            ${chain
              .map(
                (p, i) => `
                  <a class="evolution-card ${
                    p.id === current.id ? "current" : ""
                  }" href="detail.html?id=${p.id}">
                    <img src="${p.image}">
                    <span>${p.name}</span>
                  </a>
                  ${
                    i < chain.length - 1
                      ? `<span class="evolution-arrow">→</span>`
                      : ""
                  }
                `,
              )
              .join("")}
          </div>
        </section>
      `;
          });
      });

      function statusBar(label, value) {
        return `
    <li>
      <span>${label}</span>
      <div><em style="width:${value}%"></em></div>
    </li>
  `;
      }
    });

  /* =========================
     パーツ関数
  ========================= */

  function evoCard(p, isCurrent) {
    return `
      <a class="evolution-card ${isCurrent ? "current" : ""}"
         href="detail.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}">
        <span>${p.name}</span>
      </a>
    `;
  }

  function statusBar(label, value) {
    return `
      <li>
        <span>${label}</span>
        <div><em style="width:${value}%"></em></div>
      </li>
    `;
  }
});
