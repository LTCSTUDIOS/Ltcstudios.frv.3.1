// Only released Minuit Bis tracks may be added here, with paths relative to this directory.
// Empty catalogue = session-only file picker. Never upload local selections.
const releases = [];
const $ = selector => document.querySelector(selector);
const audio = $("audio");
const files = $("#files");
const seek = $("#seek");
const dialog = $("dialog");
const tracks = releases.map(({ title, file }) => ({
  title, url: new URL(file, import.meta.url).href
}));
let index = 0;
let revision = 0;

const scenes = [...document.querySelectorAll("nav button")];
const images = [...document.querySelectorAll(".art img")];
function showScene(number) {
  scenes.forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === number));
    images[i].classList.toggle("visible", i === number);
  });
}
scenes.forEach((button, i) => button.onclick = () => showScene(i));

function clock(seconds) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

function updateTime() {
  const valid = Number.isFinite(audio.duration) && audio.duration > 0;
  $("#current").textContent = clock(audio.currentTime);
  $("#duration").textContent = valid ? clock(audio.duration) : "–:––";
  seek.disabled = !valid;
  seek.value = valid ? 100 * audio.currentTime / audio.duration : 0;
  seek.setAttribute("aria-valuetext", clock(audio.currentTime));
  $("progress").value = Number(seek.value);
}

function updateButton() {
  $("#toggle").setAttribute("aria-label", audio.paused ? "Lecture" : "Pause");
  $("#symbol").setAttribute("d", audio.paused ? "M6 3 21 12 6 21Z" : "M6 4h3v16H6ZM15 4h3v16h-3Z");
}

function renderList() {
  $("ol").replaceChildren(...tracks.map((track, i) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = track.title;
    if (i === index) button.setAttribute("aria-current", "true");
    button.onclick = () => {
      dialog.close();
      loadTrack(i, true);
    };
    item.append(button);
    return item;
  }));
}

async function play() {
  const token = revision;
  $("#status").textContent = "";
  try {
    await audio.play();
  } catch (error) {
    if (token !== revision || error.name === "AbortError") return;
    $("#status").textContent = error.name === "NotAllowedError"
      ? "Appuie sur Lecture pour démarrer."
      : "Lecture impossible. Essaie un autre fichier MP3 ou WAV.";
    updateButton();
  }
}

function loadTrack(i, autoplay) {
  revision++;
  index = i;
  const track = tracks[i];
  $("#empty").hidden = true;
  $("#player").hidden = false;
  $("#prev").hidden = $("#next").hidden = tracks.length === 1;
  $("#open").hidden = releases.length > 0 && tracks.length === 1;
  $("#title").textContent = track.title;
  $("#status").textContent = "";
  audio.src = track.url;
  audio.load();
  showScene(i % scenes.length);
  renderList();
  updateTime();
  updateButton();
  if (autoplay) play();
}

$("#choose").onclick = () => files.click();
$("#add").onclick = () => files.click();
$("#open").onclick = () => dialog.showModal();
$("#close").onclick = () => dialog.close();
files.onchange = () => {
  const first = tracks.length;
  for (const file of files.files) {
    if (!file.type.startsWith("audio/") && !/\.(mp3|wav|m4a|flac|ogg|aac|opus)$/i.test(file.name)) continue;
    // Blob URLs live only for this document and are released by the browser on unload.
    tracks.push({title: file.name.replace(/\.[^.]+$/, "") || file.name, url: URL.createObjectURL(file)});
  }
  files.value = "";
  if (dialog.open) dialog.close();
  if (first === tracks.length) {
    $("#status").textContent = "Sélectionne un fichier audio.";
  } else if (!first) {
    loadTrack(0, true);
  } else {
    $("#status").textContent = "";
    $("#prev").hidden = $("#next").hidden = false;
    renderList();
    dialog.showModal();
  }
};
$("#toggle").onclick = () => audio.paused ? play() : audio.pause();
$("#next").onclick = () => loadTrack((index + 1) % tracks.length, true);
$("#prev").onclick = () => loadTrack((index + tracks.length - 1) % tracks.length, true);
seek.oninput = () => {
  if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * Number(seek.value) / 100;
  updateTime();
};
audio.onplay = audio.onpause = updateButton;
audio.ontimeupdate = audio.ondurationchange = updateTime;
audio.onended = () => {
  if (index + 1 < tracks.length) loadTrack(index + 1, true);
  else updateButton();
};
audio.onerror = () => {
  $("#status").textContent = "Ce titre est illisible. Choisis un autre fichier dans Titres.";
  updateButton();
};
if (tracks.length) {
  $("#mode").textContent = "En écoute";
  $("#add").hidden = true;
  loadTrack(0, false);
}
