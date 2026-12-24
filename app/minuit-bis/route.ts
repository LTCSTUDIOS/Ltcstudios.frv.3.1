// A separate document keeps this listening room independent of the site's persistent radio.
export const dynamic = "force-static";

export function GET() {
  return new Response(documentHTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; media-src 'self' blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
    },
  });
}

const documentHTML = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#030817">
  <meta name="robots" content="noindex,nofollow">
  <title>Minuit Bis · LTC Studios</title>
  <link rel="icon" href="/icons/ltc.svg">
  <link rel="stylesheet" href="/media/minuit-bis/nuit.css">
  <script type="module" src="/media/minuit-bis/ecoute.js"></script>
</head>
<body>
  <div class="art" aria-hidden="true">
    <img alt="" src="/media/minuit-bis/cabine.webp" fetchpriority="high" class="visible">
    <img alt="" src="/media/minuit-bis/appel.webp">
    <img alt="" src="/media/minuit-bis/passage.webp">
  </div>
  <header>
    <a href="/"><svg viewBox="0 0 24 24"><path d="M21 12H3m8-8-8 8 8 8"/></svg>LTC Studios</a>
    <button id="open" hidden aria-label="Liste des titres" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24"><path d="M3 5h18M3 12h12M3 19h12M19 11l4 4-4 4Z"/></svg>Titres
    </button>
  </header>
  <main>
    <div class="identity">
      <div class="label"><i></i><span id="mode">Écoute locale</span></div>
      <h1>Minuit <em>Bis</em></h1>
    </div>
    <div class="deck">
      <div id="empty">
        <button id="choose" class="primary">
          <svg viewBox="0 0 24 24"><path d="M3 19h18M12 15V3m-6 6 6-6 6 6"/></svg>
          Choisir mes sons
        </button>
        <p>Les fichiers restent sur cet appareil.</p>
      </div>
      <section id="player" aria-label="Lecteur" hidden>
        <h2 id="title" aria-live="polite"></h2>
        <div class="time">
          <span id="current">0:00</span>
          <div class="bar"><progress max="100" value="0" aria-hidden="true"></progress>
            <input id="seek" type="range" min="0" max="100" step="0.05" value="0" disabled aria-label="Position dans le morceau">
          </div>
          <span id="duration">–:––</span>
        </div>
        <div class="controls">
          <button id="prev" aria-label="Titre précédent"><svg viewBox="0 0 24 24"><path d="M5 4v16M20 5 8 12l12 7Z"/></svg></button>
          <button id="toggle" aria-label="Lecture">
            <svg viewBox="0 0 24 24"><path id="symbol" d="M6 3 21 12 6 21Z"/></svg>
          </button>
          <button id="next" aria-label="Titre suivant"><svg viewBox="0 0 24 24"><path d="M19 4v16M4 5l12 7-12 7Z"/></svg></button>
        </div>
      </section>
      <p role="status" id="status"></p>
      <noscript>Active JavaScript pour écouter tes fichiers.</noscript>
    </div>
  </main>
  <nav aria-label="Décors">
    <button aria-pressed="true" aria-label="La cabine" title="La cabine">01</button>
    <button aria-pressed="false" aria-label="L’appel" title="L’appel">02</button>
    <button aria-pressed="false" aria-label="Le passage" title="Le passage">03</button>
  </nav>
  <dialog aria-labelledby="heading">
    <div class="row"><h2 id="heading">Titres</h2>
      <button id="close" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="m5 5 14 14m0-14L5 19"/></svg></button>
    </div>
    <ol></ol>
    <button id="add">+ Ajouter des sons</button>
  </dialog>
  <input type="file" id="files" accept="audio/*,.wav,.mp3,.m4a,.flac,.ogg,.aac,.opus" multiple hidden>
  <audio preload="metadata"></audio>
</body>
</html>`;
