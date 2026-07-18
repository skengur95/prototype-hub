// 기본 비밀번호는 "changeme" 입니다. 아래 PASSWORD_HASH를 반드시 교체하세요.
// 새 해시 만드는 법(브라우저 콘솔에서):
//   crypto.subtle.digest("SHA-256", new TextEncoder().encode("원하는비밀번호"))
//     .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2,"0")).join("")))
const PASSWORD_HASH = "ec699c41f62df34c47be7e1ea33d0ee6fb0f7729fbf4af7a3306082162837fb3";

const SESSION_KEY = "prototypehub_unlocked";

const gateScreen = document.getElementById("gate");
const listScreen = document.getElementById("list");
const gateForm = document.getElementById("gate-form");
const passwordInput = document.getElementById("password-input");
const gateError = document.getElementById("gate-error");
const listError = document.getElementById("list-error");
const listEl = document.getElementById("prototype-list");
const logoutBtn = document.getElementById("logout-btn");

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function showList() {
  gateScreen.classList.add("hidden");
  listScreen.classList.remove("hidden");
  loadPrototypes();
}

function showGate() {
  listScreen.classList.add("hidden");
  gateScreen.classList.remove("hidden");
  passwordInput.value = "";
  passwordInput.focus();
}

gateForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  gateError.textContent = "";
  const hash = await sha256Hex(passwordInput.value);
  if (hash === PASSWORD_HASH) {
    sessionStorage.setItem(SESSION_KEY, "1");
    showList();
  } else {
    gateError.textContent = "비밀번호가 틀렸습니다.";
  }
});

logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  showGate();
});

async function loadPrototypes() {
  listEl.innerHTML = "";
  listError.textContent = "";
  try {
    const res = await fetch("prototypes.json", { cache: "no-store" });
    if (!res.ok) throw new Error("목록을 불러오지 못했습니다.");
    const items = await res.json();
    if (!items.length) {
      listError.textContent = "등록된 프로토타입이 없습니다.";
      return;
    }
    items.forEach((item) => listEl.appendChild(renderCard(item)));
  } catch (err) {
    listError.textContent = err.message || "목록을 불러오지 못했습니다.";
  }
}

function renderCard(item) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = item.apkUrl;
  a.setAttribute("download", "");

  const icon = document.createElement("img");
  icon.className = "icon";
  icon.src = item.icon || "";
  icon.alt = "";
  icon.onerror = () => { icon.style.visibility = "hidden"; };

  const info = document.createElement("div");
  info.className = "info";
  info.innerHTML = `
    <div class="name">${escapeHtml(item.name)}</div>
    <div class="desc">${escapeHtml(item.description || "")}</div>
    <div class="meta">v${escapeHtml(item.version || "-")}${item.updatedAt ? " · " + escapeHtml(item.updatedAt) : ""}</div>
  `;

  const dl = document.createElement("span");
  dl.className = "download";
  dl.textContent = "다운로드";

  a.appendChild(icon);
  a.appendChild(info);
  a.appendChild(dl);
  return a;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

if (sessionStorage.getItem(SESSION_KEY) === "1") {
  showList();
} else {
  showGate();
}
