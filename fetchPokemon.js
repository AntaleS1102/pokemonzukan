const fs = require("fs");

const MAX_ID = 1025; // ← 最初は 9 とかにしてテスト（あとで151や1008に）

async function fetchPokemon(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await res.json();

  const speciesRes = await fetch(data.species.url);
  const species = await speciesRes.json();

  // 日本語名
  const jpName =
    species.names.find((n) => n.language.name === "ja")?.name || species.name;

  // 日本語説明
  const jpFlavor =
    species.flavor_text_entries
      .find((f) => f.language.name === "ja")
      ?.flavor_text.replace(/\n|\f/g, "") || "";

  return {
    id: data.id,
    name: jpName,
    type: data.types.map((t) => t.type.name),
    image: data.sprites.front_default,
    description: jpFlavor,
    status: {
      hp: data.stats.find((s) => s.stat.name === "hp").base_stat,
      attack: data.stats.find((s) => s.stat.name === "attack").base_stat,
      defense: data.stats.find((s) => s.stat.name === "defense").base_stat,
      speed: data.stats.find((s) => s.stat.name === "speed").base_stat,
    },
  };
}

(async () => {
  const list = [];

  for (let i = 1; i <= MAX_ID; i++) {
    console.log(`fetching ${i}...`);
    const pokemon = await fetchPokemon(i);
    list.push(pokemon);
  }

  fs.writeFileSync("pokemon.json", JSON.stringify(list, null, 2), "utf-8");

  console.log("pokemon.json を生成しました！");
})();
