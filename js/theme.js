/* ============================================================
   SCAGLIONI · theme.js · v2.9.0
   Tema e acento com persistência e detecção de preferência.
   Sem dependência. Roda antes da primeira pintura quando carregado
   de forma síncrona no <head>, antes dos CSS.

   Uso:
     carregue js/theme.js no <head>, sem defer, antes dos CSS.

   Também pode ser injetado inline (build que importa o arquivo como texto,
   ex.: `?raw` no Vite). Nesse caso o consumidor precisa escapar a sequência de
   fechamento de tag que aparecer no conteúdo: este arquivo não a contém, mas o
   HTML fecha o <script> na primeira ocorrência, inclusive dentro de comentário.

   Contrato:
     chave de tema   fgscaglioni-theme   valor "light" | "dark"
     chave de acento fgscaglioni-accent  valor "tinta"|"brasa"|"verde"|"grafite"
     atributo        <html data-theme="dark" data-accent="tinta">

   API em window.FGTheme:
     .toggle()          alterna claro/escuro e grava
     .setTheme(t)       "light" | "dark"
     .setAccent(a)      "tinta" | "brasa" | "verde" | "grafite"
     .theme / .accent   leitura do estado atual
   ============================================================ */

(function () {
  var root = document.documentElement;
  var KEY_THEME = "fgscaglioni-theme";
  var KEY_ACCENT = "fgscaglioni-accent";
  var ACCENTS = ["tinta", "brasa", "verde", "grafite"];

  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* modo privado */ }
  }
  function systemTheme() {
    try {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } catch (e) { return "light"; }
  }

  // Ordem de decisão: escolha salva, senão preferência do sistema.
  var theme = load(KEY_THEME) || systemTheme();
  if (theme !== "dark" && theme !== "light") theme = "light";

  var accent = load(KEY_ACCENT) || root.getAttribute("data-accent") || "tinta";
  if (ACCENTS.indexOf(accent) === -1) accent = "tinta";

  root.setAttribute("data-theme", theme);
  root.setAttribute("data-accent", accent);

  function setTheme(value) {
    if (value !== "dark" && value !== "light") return;
    root.setAttribute("data-theme", value);
    store(KEY_THEME, value);
  }
  function setAccent(value) {
    if (ACCENTS.indexOf(value) === -1) return;
    root.setAttribute("data-accent", value);
    store(KEY_ACCENT, value);
  }
  function toggle() {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }

  window.FGTheme = {
    toggle: toggle,
    setTheme: setTheme,
    setAccent: setAccent,
    get theme() { return root.getAttribute("data-theme"); },
    get accent() { return root.getAttribute("data-accent"); },
  };
})();
