import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/*
  ДОСТУП К САЙТУ ПО КОДУ (пока сайт в разработке).
  Без кода вместо сайта показывается страница: логотип, поле, кнопка →, без надписей.
  Сам код НЕ хранится в проекте: он задаётся переменной SITE_CODE
  (на Netlify — в настройках сайта, локально — в файле .env.local, который не попадает в git).
  После верного кода браузер помнит доступ 30 дней (cookie rc_gate).
  Чтобы снять защиту совсем — удалить этот файл.
*/

const COOKIE = "rc_gate";
const GATE_PATH = "/__gate";
const DAYS = 30;

// В cookie хранится не сам код, а его отпечаток (SHA-256).
async function fingerprint(code: string): Promise<string> {
  const data = new TextEncoder().encode("ruta-care:" + code);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeNext(value: unknown): string {
  const s = typeof value === "string" ? value : "/";
  return s.startsWith("/") && !s.startsWith("//") ? s : "/";
}

function gatePage(next: string, wrong: boolean): NextResponse {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const html = `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Ruta Care</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
    background:#f9f5ed;font-family:system-ui,-apple-system,sans-serif;color:#3a3d38}
  .box{display:flex;flex-direction:column;align-items:center;gap:36px;padding:24px}
  .logo{width:260px;max-width:70vw;height:auto}
  form{display:flex;gap:10px}
  input{width:150px;height:54px;border:2px solid #d8ba85;border-radius:999px;background:#fff;
    font-size:24px;letter-spacing:8px;text-align:center;color:#3a3d38;outline:none;transition:border-color .2s}
  input:focus{border-color:#88a84e}
  button{width:54px;height:54px;border:0;border-radius:50%;background:#88a84e;color:#fff;
    font-size:24px;cursor:pointer;transition:background .2s}
  button:hover{background:#6f8c3c}
  .wrong input{border-color:#d9534f;animation:shake .4s}
  @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
</style></head>
<body><div class="box">
  <img class="logo" src="/logo/ruta-care-logo-horizontal.svg" alt="Ruta Care">
  <form method="post" action="${GATE_PATH}"${wrong ? ' class="wrong"' : ""}>
    <input type="hidden" name="next" value="${esc(next)}">
    <input name="code" type="password" inputmode="numeric" autocomplete="off" autofocus aria-label="Kod">
    <button type="submit" aria-label="OK">&rarr;</button>
  </form>
</div></body></html>`;
  return new NextResponse(html, {
    status: 401,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}

export async function proxy(request: NextRequest) {
  const expected = process.env.SITE_CODE || "";
  const { pathname, search } = request.nextUrl;

  // Отправка кода со страницы входа.
  if (pathname === GATE_PATH && request.method === "POST") {
    const form = await request.formData();
    const next = safeNext(form.get("next"));
    const code = String(form.get("code") || "").trim();
    if (expected && code === expected) {
      const res = NextResponse.redirect(new URL(next, request.url), 303);
      res.cookies.set(COOKIE, await fingerprint(expected), {
        httpOnly: true,
        secure: request.nextUrl.protocol === "https:",
        sameSite: "lax",
        path: "/",
        maxAge: DAYS * 24 * 60 * 60,
      });
      return res;
    }
    const back = new URL("/", request.url);
    back.searchParams.set("e", "1");
    back.searchParams.set("next", next);
    return NextResponse.redirect(back, 303);
  }

  // Доступ уже есть.
  if (expected && request.cookies.get(COOKIE)?.value === (await fingerprint(expected))) {
    return NextResponse.next();
  }

  // Доступа нет — страница с кодом.
  const wrong = request.nextUrl.searchParams.get("e") === "1";
  const next = wrong ? safeNext(request.nextUrl.searchParams.get("next")) : pathname + search;
  return gatePage(next, wrong);
}

// Не трогаем служебные файлы Next.js, логотип (нужен самой странице входа) и папку фото
// (из неё Next.js сам берёт фото, чтобы уменьшить их перед показом; решение пользователя 24.11.2026).
// Анкеты /anketa и /ankieta открыты всем без кода — по ним кандидатки заполняют анкеты (30.11.2026).
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo/|photos/|anketa|ankieta).*)"],
};
