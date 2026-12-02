"use strict";

const animals = [
  {name:"Singa",emoji:"🦁",habitat:"SAVANA AFRIKA",clue:"Aumanku menggema jauh di padang rumput. Aku hidup berkelompok.",fact:"Singa adalah satu-satunya jenis kucing besar yang hidup dalam kelompok sosial bernama pride.",sound:"roar", audio: "asset/sound/singa.mp3", image: "asset/image/singa.jpg"},
  {name:"Gajah",emoji:"🐘",habitat:"HUTAN & SABANA",clue:"Aku berkomunikasi dengan suara rendah yang dapat merambat jauh.",fact:"Belalai gajah memiliki puluhan ribu otot dan dipakai untuk mencium, minum, dan mengambil benda.",sound:"trumpet", audio: "asset/sound/gajah.mp3", image: "asset/image/gajah.jpg"},
  {name:"Harimau",emoji:"🐅",habitat:"HUTAN ASIA",clue:"Aumanku terdengar kuat. Garis pada tubuhku unik seperti sidik jari.",fact:"Setiap harimau memiliki pola garis yang berbeda, termasuk pada kulitnya.",sound:"roar", audio: "asset/sound/harimau.mp3", image: "asset/image/harimau.jpg"},
  {name:"Jerapah",emoji:"🦒",habitat:"SAVANA AFRIKA",clue:"Aku mencari daun tinggi dengan leher dan lidah yang panjang.",fact:"Lidah jerapah dapat mencapai sekitar 45 cm dan membantu meraih daun akasia.",sound:"low", audio: "asset/sound/jerapah.mp3", image: "asset/image/jerapah.jpg"},
  {name:"Zebra",emoji:"🦓",habitat:"PADANG RUMPUT",clue:"Aku mengeluarkan ringkikan dan hidup di padang rumput.",fact:"Pola garis setiap zebra berbeda seperti sidik jari manusia.",sound:"whinny", audio: "asset/sound/zebra.mp3", image: "asset/image/zebra.jpg"},
  {name:"Beruang",emoji:"🐻",habitat:"HUTAN & PEGUNUNGAN",clue:"Aku bisa menggeram dan memiliki penciuman yang tajam.",fact:"Beruang dapat mencium bau makanan dari jarak yang sangat jauh.",sound:"growl", audio: "asset/sound/beruang.mp3", image: "asset/image/beruang.jpg"},
  {name:"Panda",emoji:"🐼",habitat:"HUTAN BAMBU",clue:"Aku mengeluarkan suara mirip kambing dan sangat suka bambu.",fact:"Sebagian besar makanan panda raksasa adalah bambu.",sound:"bleat" , audio: "asset/sound/panda.mp3", image: "asset/image/panda.jpg"},
  {name:"Serigala",emoji:"🐺",habitat:"HUTAN & TUNDRA",clue:"Aku melolong untuk berkomunikasi dengan anggota kawanan.",fact:"Lolongan serigala membantu kawanan menjaga kontak dan menandai wilayah.",sound:"howl", audio: "asset/sound/serigala.mp3", image: "asset/image/serigala.jpg"},
  {name:"Rubah",emoji:"🦊",habitat:"HUTAN & PADANG",clue:"Aku dapat mengeluarkan gonggongan pendek dan bergerak lincah.",fact:"Rubah merah memiliki pendengaran tajam untuk mendeteksi mangsa kecil.",sound:"bark", audio: "asset/sound/rubah.mp3", image: "asset/image/rubah.jpg"},
  {name:"Monyet",emoji:"🐒",habitat:"HUTAN TROPIS",clue:"Aku bersuara riuh dan menggunakan tangan untuk memanjat.",fact:"Banyak monyet memakai ekspresi wajah dan suara untuk berkomunikasi.",sound:"chatter", audio: "asset/sound/monyet.mp3", image: "asset/image/monyet.jpg"},
  {name:"Gorila",emoji:"🦍","habitat":"HUTAN AFRIKA","clue":"Aku dapat mengeluarkan geraman dan hidup dalam kelompok keluarga.","fact":"Gorila berkomunikasi memakai suara, gerakan tubuh, dan ekspresi wajah.","sound":"growl","audio": "asset/sound/gorila.mp3", image: "asset/image/gorila.jpg"},
  {name:"Koala",emoji:"🐨",habitat:"HUTAN EUKALIPTUS",clue:"Aku mengeluarkan suara dengkuran dalam yang mengejutkan.",fact:"Koala tidur hingga sekitar 18 jam sehari karena makanannya rendah energi.",sound:"low", audio: "asset/sound/koala.mp3" , image: "asset/image/koala.jpg"},
  {name:"Kanguru",emoji:"🦘",habitat:"PADANG AUSTRALIA",clue:"Aku mendengus dan bergerak dengan lompatan besar.",fact:"Kanguru merah dapat melompat lebih dari 8 meter.",sound:"snort" , audio: "asset/sound/kanguru.mp3" , image: "asset/image/kanguru.jpg"},
  {name:"Kuda",emoji:"🐎",habitat:"PADANG RUMPUT",clue:"Ringkikanku nyaring dan kuku kakiku berlari di tanah.",fact:"Kuda dapat tidur sambil berdiri berkat sistem pengunci pada kakinya.",sound:"whinny" , audio: "asset/sound/kuda.mp3" , image: "asset/image/kuda.jpg"},
  {name:"Sapi",emoji:"🐄",habitat:"PADANG & PETERNAKAN",clue:"Suara khas dariku adalah lenguhan panjang.",fact:"Sapi memiliki penglihatan hampir 360 derajat.",sound:"moo" , audio: "asset/sound/sapi.mp3" , image: "asset/image/sapi.jpg"},
  {name:"Kambing",emoji:"🐐",habitat:"BUKIT & PEGUNUNGAN",clue:"Aku mengembik dan senang memanjat permukaan berbatu.",fact:"Pupil mata kambing berbentuk persegi panjang untuk melihat area luas.",sound:"bleat" , audio: "asset/sound/kambing.mp3" , image: "asset/image/kambing.jpg"},
  {name:"Domba",emoji:"🐑",habitat:"PADANG RUMPUT",clue:"Aku mengembik dan tubuhku ditutupi wol tebal.",fact:"Domba memiliki penglihatan lebar hingga bisa melihat hampir ke belakang.",sound:"bleat" , audio: "asset/sound/domba.mp3" , image: "asset/image/domba.jpg"},
  {name:"Babi",emoji:"🐷",habitat:"HUTAN & PADANG",clue:"Aku mendengus dan punya penciuman yang sangat peka.",fact:"Babi dapat mempelajari tugas sederhana dan mengenali pola.",sound:"snort" , audio: "asset/sound/babi.mp3" , image: "asset/image/babi.jpg"},
  {name:"Anjing",emoji:"🐶",habitat:"BERAGAM LINGKUNGAN",clue:"Aku menggonggong dan punya indra penciuman kuat.",fact:"Hidung anjing memiliki banyak reseptor penciuman.",sound:"bark" , audio: "asset/sound/anjing.mp3" , image: "asset/image/anjing.jpg"},
  {name:"Kucing",emoji:"🐱",habitat:"BERAGAM LINGKUNGAN",clue:"Aku mengeong dan mendengkur.",fact:"Kucing dapat mengarahkan telinganya ke sumber suara.",sound:"meow" , audio: "asset/sound/kucing.mp3" , image: "asset/image/kucing.jpg"},
  {name:"Kelinci",emoji:"🐰",habitat:"PADANG & SEMAK",clue:"Aku punya telinga panjang dan mengeluarkan dengusan kecil.",fact:"Telinga kelinci membantu menangkap suara sekaligus melepaskan panas.",sound:"sniff" , audio: "asset/sound/kelinci.mp3" , image: "asset/image/kelinci.jpg"},
  {name:"Tikus",emoji:"🐭",habitat:"BERAGAM LINGKUNGAN",clue:"Aku mencicit dengan suara tinggi dan menggunakan kumis untuk meraba.",fact:"Kumis tikus membantu menjelajahi ruang gelap.",sound:"squeak" , audio: "asset/sound/tikus.mp3" , image: "asset/image/tikus.jpg"},
  {name:"Kelelawar",emoji:"🦇",habitat:"GUA & HUTAN",clue:"Aku menggunakan bunyi tinggi untuk mengetahui letak benda.",fact:"Kelelawar memakai ekolokasi untuk memetakan lingkungan.",sound:"chirp" , audio: "asset/sound/kelelawar.mp3" , image: "asset/image/kelelawar.jpg"},
  {name:"Lumba-lumba",emoji:"🐬",habitat:"LAUT",clue:"Aku bersiul dan mengklik untuk berkomunikasi di bawah air.",fact:"Lumba-lumba memakai ekolokasi untuk mencari mangsa.",sound:"click" , audio: "asset/sound/lumba-lumba.mp3" , image: "asset/image/lumba-lumba.jpg"},
  {name:"Paus",emoji:"🐋",habitat:"LAUTAN",clue:"Nyanyianku dapat menempuh jarak jauh di dalam laut.",fact:"Nyanyian paus bungkuk dapat berlangsung lama dan berubah dari tahun ke tahun.",sound:"whale" , audio: "asset/sound/paus.mp3" , image: "asset/image/paus.jpg"},
  {name:"Anjing laut",emoji:"🦭",habitat:"PANTAI & LAUT DINGIN",clue:"Aku bergerak dengan sirip dan mengeluarkan dengusan.",fact:"Kumis anjing laut dapat merasakan jejak gerakan ikan di air.",sound:"bark" , audio: "asset/sound/anjing-laut.mp3" , image: "asset/image/anjing laut.jpg"},
  {name:"Penguin",emoji:"🐧",habitat:"PESISIR DINGIN",clue:"Aku memanggil dengan suara riuh untuk mengenali pasanganku.",fact:"Pola suara membantu penguin menemukan anggota keluarganya di koloni.",sound:"squawk" , audio: "asset/sound/penguin.mp3" , image: "asset/image/penguin.jpg"},
  {name:"Burung hantu",emoji:"🦉",habitat:"HUTAN",clue:"Aku memanggil pada malam hari dan terbang nyaris tanpa suara.",fact:"Susunan bulu khusus pada sayap membuat kepakan burung hantu lebih senyap.",sound:"hoot" , audio: "asset/sound/burung-hantu.mp3" , image: "asset/image/burung hantu.jpg"},
  {name:"Elang",emoji:"🦅",habitat:"PEGUNUNGAN & LANGIT",clue:"Aku berseru nyaring dari udara dan melihat mangsa dari kejauhan.",fact:"Penglihatan elang tajam untuk menemukan mangsa dari ketinggian.",sound:"squawk" , audio: "asset/sound/elang.mp3" , image: "asset/image/elang.jpg"},
  {name:"Burung beo",emoji:"🦜",habitat:"HUTAN TROPIS",clue:"Aku berkicau keras dan dapat menirukan beragam suara.",fact:"Burung beo memakai paruh kuat dan kaki untuk memegang makanan.",sound:"chirp" , audio: "asset/sound/burung-beo.mp3" , image: "asset/image/burung beo.jpg"},
  {name:"Merpati",emoji:"🕊️",habitat:"KOTA & TEBING",clue:"Suaraku berupa gumaman lembut dan aku sering terlihat di kota.",fact:"Merpati dapat mengenali wajah manusia dan menemukan jalan pulang.",sound:"coo" , audio: "asset/sound/merpati.mp3" , image: "asset/image/merpati.jpg"},
  {name:"Bebek",emoji:"🦆",habitat:"DANAU & RAWA",clue:"Aku bersuara kwek-kwek dan senang berada di air.",fact:"Bulu bebek memiliki lapisan minyak yang membantu menahan air.",sound:"quack" , audio: "asset/sound/bebek.mp3" , image: "asset/image/bebek.jpg"},
  {name:"Ayam",emoji:"🐓",habitat:"DARATAN",clue:"Aku berkokok saat pagi dan mengais tanah mencari makanan.",fact:"Ayam bisa mengenali banyak wajah dan memiliki beragam suara panggilan.",sound:"crow" , audio: "asset/sound/ayam.mp3" , image: "asset/image/ayam.jpg"},
  {name:"Burung gereja",emoji:"🐦",habitat:"KOTA & KEBUN",clue:"Kicauanku ringan, dan tubuhku kecil serta lincah.",fact:"Burung kecil ini sering bersarang di celah bangunan.",sound:"chirp" , audio: "asset/sound/burung-gereja.mp3" , image: "asset/image/burung-gereja.jpg"},
  {name:"Flamingo",emoji:"🦩",habitat:"DANAU ASIN",clue:"Aku berkotek dan sering berdiri dengan satu kaki.",fact:"Warna merah muda flamingo berasal dari pigmen dalam makanannya.",sound:"squawk" , audio: "asset/sound/flamingo.mp3" , image: "asset/image/flamingo.jpg"},
  {name:"Merak",emoji:"🦚",habitat:"HUTAN & SEMAK",clue:"Aku memekik nyaring dan memamerkan bulu ekor menawan.",fact:"Bulu ekor merak jantan membantu menarik perhatian pasangan.",sound:"squawk" , audio: "asset/sound/merak.mp3" , image: "asset/image/merak.jpg"},
  {name:"Katak",emoji:"🐸",habitat:"RAWA & KOLAM",clue:"Kroakanku terdengar dekat air, terutama malam atau saat hujan.",fact:"Katak menyerap air melalui kulitnya.",sound:"frog" , audio: "asset/sound/katak.mp3" , image: "asset/image/katak.jpg"},
  {name:"Buaya",emoji:"🐊",habitat:"SUNGAI & RAWA",clue:"Aku mendesis pelan dan bersembunyi dekat permukaan air.",fact:"Buaya memiliki sensor pada rahang untuk mendeteksi getaran air.",sound:"hiss" , audio: "asset/sound/buaya.mp3" , image: "asset/image/buaya.jpg"},
  {name:"Ular",emoji:"🐍",habitat:"HUTAN & PADANG",clue:"Aku mendesis dan mengumpulkan bau dengan lidah bercabang.",fact:"Lidah ular membawa partikel bau ke organ khusus di mulutnya.",sound:"hiss" , audio: "asset/sound/ular.mp3" , image: "asset/image/ular.jpg"},
  {name:"Kura-kura",emoji:"🐢",habitat:"DARAT & PERAIRAN",clue:"Aku membawa rumah keras di punggung.",fact:"Cangkang kura-kura terhubung dengan tulang dan menjadi bagian kerangkanya.",sound:"hiss" , audio: "asset/sound/kura-kura.mp3" , image: "asset/image/kura-kura.jpg"},
  {name:"Komodo",emoji:"🦎",habitat:"PULAU INDONESIA",clue:"Aku menjulurkan lidah dan hanya hidup alami di Indonesia.",fact:"Komodo adalah kadal terbesar di dunia dan hidup alami di Nusa Tenggara.",sound:"hiss" , audio: "asset/sound/komodo.mp3" , image: "asset/image/komodo.jpg"},
  {name:"Ikan badut",emoji:"🐠",habitat:"TERUMBU KARANG",clue:"Aku hidup di laut di antara tentakel anemon.",fact:"Lapisan lendir ikan badut melindunginya dari sengatan anemon.",sound:"bubble" , audio: "asset/sound/ikan-badut.mp3" , image: "asset/image/ikan badut.jpg"},
  {name:"Hiu",emoji:"🦈",habitat:"LAUTAN",clue:"Aku bergerak di laut dan dapat merasakan getaran mangsa.",fact:"Hiu dapat mendeteksi sinyal listrik lemah dari hewan lain.",sound:"bubble" , audio: "asset/sound/hiu.mp3" , image: "asset/image/hiu.jpg"},
  {name:"Gurita",emoji:"🐙",habitat:"LAUT",clue:"Aku dapat menyemprotkan tinta dan mengubah warna kulit.",fact:"Gurita memiliki tiga jantung dan banyak sel saraf di lengannya.",sound:"bubble" , audio: "asset/sound/gurita.mp3" , image: "asset/image/gurita.jpg"},
  {name:"Ubur-ubur",emoji:"🪼",habitat:"LAUT",clue:"Aku bergerak mengikuti arus dan tubuhku berdenyut lembut.",fact:"Ubur-ubur tidak memiliki otak, tetapi memiliki jaringan saraf.",sound:"bubble" , audio: "asset/sound/ubur-ubur.mp3" , image: "asset/image/ubur-ubur.jpg"},
  {name:"Kupu-kupu",emoji:"🦋",habitat:"KEBUN & HUTAN",clue:"Aku terbang ringan dengan sayap berwarna-warni.",fact:"Kupu-kupu merasakan rasa dengan kaki untuk memeriksa tanaman.",sound:"buzz" , audio: "asset/sound/kupu-kupu.mp3" , image: "asset/image/kupu kupu.jpg"},
  {name:"Lebah",emoji:"🐝",habitat:"KEBUN & PADANG",clue:"Dengunganku terdengar saat aku mengunjungi bunga.",fact:"Lebah membantu penyerbukan tanaman saat berpindah dari bunga ke bunga.",sound:"buzz" , audio: "asset/sound/lebah.mp3" , image: "asset/image/lebah.jpg"},
  {name:"Kepik",emoji:"🐞",habitat:"KEBUN",clue:"Aku kecil, berdengung saat terbang, dan punya sayap berbintik.",fact:"Kepik memangsa kutu daun sehingga membantu tanaman kebun.",sound:"buzz", audio:"asset/sound/kepik.mp3" , image: "asset/image/kepik.jpg"},
  {name:"Jangkrik",emoji:"🦗",habitat:"RUMPUT & SEMAK",clue:"Bunyi cericitku muncul ketika aku menggesekkan sayap.",fact:"Jangkrik jantan membuat bunyi dengan menggesekkan kedua sayapnya.",sound:"cricket", audio:"asset/sound/jangkrik.mp3" , image: "asset/image/jangkrik.jpg"},
  {name:"Nyamuk",emoji:"🦟",habitat:"DAERAH LEMBAP",clue:"Dengunganku melengking saat terbang dekat telinga.",fact:"Pada banyak spesies, nyamuk betina mengisap darah untuk membantu perkembangan telur.",sound:"buzz", audio:"asset/sound/nyamuk.mp3" , image: "asset/image/nyamuk.jpg"},
  {name:"Laba-laba",emoji:"🕷️",habitat:"HUTAN & RUMAH",clue:"Aku punya delapan kaki dan membuat jaring.",fact:"Laba-laba bukan serangga: serangga punya enam kaki, laba-laba delapan.",sound:"click", audio:"asset/sound/laba-laba.mp3" , image: "asset/image/laba laba.jpg"}
];

const $ = (selector) => document.querySelector(selector);
const screens = {home:$("#home"), game:$("#game"), result:$("#result")};
const state = {deck:[], index:0, score:0, correct:0, seconds:20, timer:null, locked:false, audio:null};
const letters = ["A","B","C","D"];

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
}

function startGame() {
  clearInterval(state.timer);
  state.deck = shuffle(animals);
  state.index = 0;
  state.score = 0;
  state.correct = 0;
  showScreen("game");
  renderQuestion();
}

function renderQuestion() {
  state.locked = false;
  state.seconds = 20;
  const animal = state.deck[state.index];

  $("#question-number").textContent = String(state.index + 1).padStart(2, "0");
  $("#score").textContent = String(state.score).padStart(4, "0");
  $("#progress-fill").style.width = `${state.index / animals.length * 100}%`;
  $("#habitat-label").textContent = `HABITAT / ${animal.habitat}`;
  $("#specimen-index").textContent = `NO. ${String(state.index + 1).padStart(3, "0")}`;
  const gambar = $("#specimen-animal");
gambar.innerHTML = "";

if (animal.image) {
  const img = document.createElement("img");
  img.src = animal.image;
  img.alt = animal.name;
  gambar.appendChild(img);
} else {
  gambar.textContent = animal.emoji;
}
  $("#clue-text").textContent = animal.clue;
  $("#feedback").textContent = "";
  $("#feedback").className = "feedback";
  $("#fact-card").classList.remove("show");
  $("#next-button").classList.remove("show");

  const wrongAnswers = shuffle(animals.filter(item => item.name !== animal.name)).slice(0, 3);
  const choices = shuffle([animal, ...wrongAnswers]);

  $("#answers").innerHTML = choices.map((item, i) => `
    <button class="answer-option" data-name="${item.name}" type="button">
      <span class="option-key">${letters[i]}</span><span>${item.name}</span>
    </button>
  `).join("");

  $("#answers").querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => chooseAnswer(button, animal));
  });

  updateTimer();
  state.timer = setInterval(() => {
    state.seconds--;
    updateTimer();
    if (state.seconds <= 0) {
      clearInterval(state.timer);
      if (!state.locked) chooseAnswer(null, animal, true);
    }
  }, 1000);
}

function updateTimer() {
  const timer = $("#timer");
  timer.innerHTML = `<i></i>${state.seconds}s`;
  timer.classList.toggle("urgent", state.seconds <= 5);
}

function chooseAnswer(button, animal, timedOut = false) {
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timer);

  const correct = Boolean(button && button.dataset.name === animal.name);
  const buttons = [...$("#answers").querySelectorAll("button")];

  buttons.forEach(option => {
    option.disabled = true;
    if (option.dataset.name === animal.name) option.classList.add("correct");
    else if (option === button && !correct) option.classList.add("wrong");
  });

  if (correct) {
    state.correct++;
    state.score += 100;
    $("#feedback").textContent = "Tepat sekali! +100 poin";
    $("#feedback").classList.add("good");
  } else {
    $("#feedback").textContent = timedOut
      ? `Waktu habis — spesimen ini adalah ${animal.name}.`
      : `Belum tepat — spesimen ini adalah ${animal.name}.`;
    $("#feedback").classList.add("bad");
  }

  $("#score").textContent = String(state.score).padStart(4, "0");
  $("#fact-text").textContent = animal.fact;
  $("#fact-card").classList.add("show");
  $("#next-button").textContent =
    state.index === animals.length - 1 ? "Lihat hasil ekspedisi" : "Lanjutkan";
  $("#next-button").classList.add("show");
}

function nextQuestion() {
  state.index++;
  if (state.index >= animals.length) showResults();
  else renderQuestion();
}

function showResults() {
  clearInterval(state.timer);
  $("#progress-fill").style.width = "100%";
  $("#final-score").textContent = String(state.score).padStart(4, "0");
  $("#final-correct").innerHTML = `${String(state.correct).padStart(2, "0")} <small>/ 50</small>`;

  const accuracy = Math.round(state.correct / animals.length * 100);
  $("#final-accuracy").textContent = `${accuracy}%`;

  let result;
  if (accuracy >= 80) {
    result = ["✦", "Penjelajah<br><em>andal.</em>", "Wah, kamu mengenal banyak penghuni alam liar. Terus ikuti rasa ingin tahumu!"];
  } else if (accuracy >= 50) {
    result = ["✧", "Langkah kecil,<br><em>cerita besar.</em>", "Kamu sudah menemukan banyak fakta baru. Setiap ekspedisi membuatmu makin mengenal alam."];
  } else {
    result = ["✳", "Awal dari<br><em>petualangan.</em>", "Masih banyak cerita hewan menunggu untuk ditemukan. Coba lagi dan temukan fakta berbeda."];
  }

  $("#result-icon").textContent = result[0];
  $("#result-title").innerHTML = result[1];
  $("#result-message").textContent = result[2];
  showScreen("result");
}

let currentAudio;

function playSound() {
  const animal = state.deck[state.index];

  if (!animal || !animal.audio) {
    $("#feedback").textContent = "Audio untuk hewan ini belum ditambahkan.";
    return;
  }

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  currentAudio = new Audio(animal.audio);
  currentAudio.play().catch(() => {
    $("#feedback").textContent = "Audio tidak dapat diputar. Periksa nama dan lokasi file.";
  });
}

$("#start-button").addEventListener("click", startGame);
$("#replay-button").addEventListener("click", startGame);
$("#next-button").addEventListener("click", nextQuestion);
$("#sound-button").addEventListener("click", playSound);
$("#how-button").addEventListener("click", () => $("#instructions").classList.add("open"));
$("#close-instructions").addEventListener("click", () => $("#instructions").classList.remove("open"));

document.addEventListener("keydown", event => {
  if (!screens.game.classList.contains("active")) return;
  const key = event.key.toUpperCase();
  if (letters.includes(key)) {
    const button = $("#answers").querySelectorAll("button")[letters.indexOf(key)];
    if (button && !button.disabled) button.click();
  }
  if (event.key === "Enter" && $("#next-button").classList.contains("show")) nextQuestion();
});