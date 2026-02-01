const USER_KEY = "premium_auth_user_v1";
const DB_KEY = "premium_auth_db_v1";
const REMEMBER_KEY = "remember-login";

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function getUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(USER_KEY);
}

export function registerFake({ name, email, password }) {
  const db = loadDB();

  if (!name || name.trim().length < 2) return { ok: false, message: "Ism kamida 2 ta harf bo‘lsin" };
  if (!email?.includes("@")) return { ok: false, message: "Email noto‘g‘ri" };
  if (!password || password.length < 4) return { ok: false, message: "Parol kamida 4 ta belgi bo‘lsin" };

  const exists = db.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) return { ok: false, message: "Bu email bilan user bor" };

  const newUser = { id: "u" + Math.random().toString(16).slice(2), name: name.trim(), email, password };
  db.push(newUser);
  saveDB(db);

  return { ok: true };
}

export function loginFake({ email, password, remember }) {
  const db = loadDB();

  if (!email?.includes("@")) return { ok: false, message: "Email noto‘g‘ri" };
  if (!password || password.length < 4) return { ok: false, message: "Parol kamida 4 ta belgi bo‘lsin" };

  // agar db bo‘sh bo‘lsa, demo login ruxsat
  let found = db.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!found) {
    // demo
    if (email === "bahriddin@test.com" && password === "1234") {
      found = { id: "demo", name: "Bahriddin", email, password };
    } else {
      return { ok: false, message: "User topilmadi (Register qiling)" };
    }
  }

  if (found.password !== password) return { ok: false, message: "Parol xato" };

  const sessionUser = { id: found.id, name: found.name, email: found.email, role: "Student" };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));

  if (remember) localStorage.setItem(REMEMBER_KEY, JSON.stringify({ email, password }));
  else localStorage.removeItem(REMEMBER_KEY);

  return { ok: true, user: sessionUser };
}

export function getRemembered() {
  try {
    const raw = localStorage.getItem(REMEMBER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
