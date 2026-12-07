const categories = [
  { key: "geo", name: "Coğrafya", color: "Gök mavisi" },
  { key: "history", name: "Tarih", color: "Bakır" },
  { key: "science", name: "Bilim ve Doğa", color: "Deniz yeşili" },
  { key: "art", name: "Sanat ve Edebiyat", color: "Lavanta" },
  { key: "screen", name: "Sinema ve Müzik", color: "Gül kurusu" },
  { key: "sport", name: "Spor ve Oyun", color: "Zeytin yeşili" },
];

const $ = (id) => document.getElementById(id);
const draw = $("draw");
const roll = $("roll");
const flip = $("flip");
const back = $("back");
const forward = $("forward");
const message = $("message");
const entries = $("entries");
const result = $("result");

const history = [];
const maxHistory = 10;
let cards = [];
let cursor = -1;
let selectedCategory;
let answersVisible = false;

function parseCards(csv) {
  // Each match reads one field and its separator, including quoted newlines.
  const fieldPattern = /(?:"((?:""|[^"])*)"|([^,"\r\n]*))(,|\r\n|\n|\r|$)/y;
  const rows = [];
  let row = [];
  while (fieldPattern.lastIndex < csv.length) {
    const match = fieldPattern.exec(csv);
    if (!match) throw new Error("Geçersiz CSV alanı.");
    const [, quoted, plain, separator] = match;
    row.push(quoted === undefined ? plain : quoted.replaceAll('""', '"'));
    if (separator !== ",") {
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
    }
  }
  if (row.length) throw new Error("Eksik CSV satırı.");
  const header = ["kart", ...categories.flatMap(({ key }) => [key + "_soru", key + "_cevap"])];
  const [actualHeader, ...data] = rows;
  if (actualHeader?.join(",") !== header.join(",") || !data.length) {
    throw new Error("Kart başlıkları veya verileri eksik.");
  }
  const ids = new Set();
  return data.map(([id, ...fields], index) => {
    if (!/^\d+$/.test(id) || ids.has(id) || fields.length !== header.length - 1 ||
        fields.some((value) => !value.trim())) {
      throw new Error("Geçersiz kart satırı " + (index + 2));
    }
    ids.add(id);
    return {
      id,
      entries: categories.map((category, i) => ({
        ...category,
        question: fields[i * 2],
        answer: fields[i * 2 + 1],
      })),
    };
  });
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function highlightCategory() {
  for (const row of entries.children) {
    if (row.dataset.category === selectedCategory?.key) {
      row.setAttribute("aria-current", "true");
    } else {
      row.removeAttribute("aria-current");
    }
  }
}

function renderCard() {
  const card = history[cursor];
  $("card-number").textContent = "Kart " + card.id;
  $("side").textContent = answersVisible ? "Cevaplar" : "Sorular";
  entries.closest("article").dataset.face = answersVisible ? "answers" : "questions";
  flip.firstChild.textContent = answersVisible ? "Soruları göster " : "Cevapları göster ";
  flip.disabled = false;
  message.hidden = true;
  entries.replaceChildren(...card.entries.map(({ key, name, question, answer }) => {
    const row = document.createElement("li");
    row.className = "entry";
    row.dataset.category = key;
    const label = document.createElement("span");
    label.className = "category";
    label.textContent = name;
    const value = document.createElement("p");
    value.textContent = answersVisible ? answer : question;
    row.append(label, value);
    return row;
  }));
  highlightCategory();
  back.disabled = cursor === 0;
  forward.disabled = cursor === history.length - 1;
  $("history").textContent = "Geçmiş " + (cursor + 1) + " / " + history.length;
}

function showCard(index) {
  cursor = index;
  answersVisible = false;
  renderCard();
}

draw.addEventListener("click", () => {
  history.push(randomItem(cards));
  if (history.length > maxHistory) history.shift();
  showCard(history.length - 1);
});
roll.addEventListener("click", () => {
  selectedCategory = randomItem(categories);
  const { key, color, name } = selectedCategory;
  result.dataset.category = key;
  result.textContent = color + " · " + name;
  highlightCategory();
});
flip.addEventListener("click", () => {
  answersVisible = !answersVisible;
  renderCard();
});
back.addEventListener("click", () => showCard(cursor - 1));
forward.addEventListener("click", () => showCard(cursor + 1));

async function loadCards() {
  try {
    const response = await fetch("kartlar.csv", { cache: "no-store" });
    if (!response.ok) throw new Error("HTTP " + response.status);
    cards = parseCards((await response.text()).replace(/^\uFEFF/, ""));
    $("bank-size").textContent = cards.length + " kart · " + (cards.length * categories.length) + " soru";
    message.textContent = "Başlamak için bir kart çek.";
    draw.disabled = false;
    roll.disabled = false;
  } catch (error) {
    message.textContent = "Kartlar yüklenemedi. Yerel sunucuyu ve kartlar.csv dosyasını kontrol et.";
    console.error(error);
  }
}

loadCards();
