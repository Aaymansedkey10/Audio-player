const audios = [
  {
    id: 1,
    title: "أسري إليها - يوسف الأيوب",
    src: "data/audios/أسري إليها _ يوسف الأيوب(MP3_160K).mp3",
    image: "data/images/يوسف أيوب.jpg",
  },
  {
    id: 2,
    title: "عروسة النور - محمد المقيط",
    src: "data/audios/عروسة النور - محمد المقيط _ مع الكلمات(MP3_160K).mp3",
    image: "data/images/محمد المقيط.jpg",
  },
  {
    id: 3,
    title: "طال ليلي - يوسف الأيوب",
    src: "data/audios/طال ليلي _ يوسف الأيوب(MP3_160K).mp3",
    image: "data/images/يوسف أيوب.jpg",
  },
  {
    id: 4,
    title: "بك أستجير - محمد المقيط",
    src: "data/audios/مناجاة-بك-استجير-محمد-المقيط.mp3",
    image: "data/images/محمد المقيط.jpg",
  },
  {
    id: 4,
    title: "إلهي واسع الكرم - يوسف الأيوب",
    src: "data/audios/واسع الكرم HD _ يوسف الأيوب(MP3_160K).mp3",
    image: "data/images/يوسف أيوب.jpg",
  },
  {
    id: 5,
    title: "يا باري لطفك يشملُنا - محمد المقيط",
    src: "data/audios/يا-باري-لطفك-يشملنا-محمد-المقيط.mp3",
    image: "data/images/محمد المقيط.jpg",
  },
  {
    id: 6,
    title: "ولي أملُ بربي - يوسف الأيوب",
    src: "data/audios/ولي أمل بربي لأ يخيب _ انشودة بدون موسيقى بصوت يوسف أيوب(MP3_160K).mp3",
    image: "data/images/يوسف أيوب.jpg",
  },
];

const audio = document.getElementById("audio");
const readerImage = document.getElementById("reader-image");
const readerName = document.getElementById("reader-name");
const currntTimeLabel = document.getElementById("currnt-time");
const totalTimeLabel = document.getElementById("total-time");
const durationInput = document.getElementById("duration");
const rangeVolume = document.getElementById("range-volume");
const mutedBtn = document.getElementById("muted-btn");
const backwordBtn = document.getElementById("backword-btn");
const playBtn = document.getElementById("play-btn");
const speedBtn = document.getElementById("speed-btn");
const forwardBtn = document.getElementById("forward-btn");
const listGroup = document.querySelector(".list-group");

let currentIndex = 0;
console.dir(audio);
initApp();

// the functionality of the ininal App.
function initApp() {
  renderList();
  loadAudio(currentIndex);
  changeAudioSpeed(audio.defaultPlaybackRate);
}

// function for change the data of reader as selected.
function loadAudio(index) {
  currentIndex = index;
  const track = audios[currentIndex];
  audio.src = track.src;
  readerImage.src = track.image;
  readerName.textContent = track.title;
  document.querySelectorAll(".list-group-item").forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });
}

// function for togle the icon of paly and pause audio
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  } else {
    audio.pause();
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  }
}
// function for formate time form seconds to hours : minutes : seconds
function formatTime(seconds) {
  if (isNaN(seconds)) return "00:00";
  let hours = Math.floor(seconds / 3600);
  let minutes = Math.floor((seconds % 3600) / 60);
  let secs = Math.floor(seconds % 60);
  return `${hours > 0 ? hours + ":" : ""}${minutes < 10 ? "0" : ""}${minutes}:${secs < 10 ? "0" : ""}${secs}`;
}
// function for render the list of audios;
function renderList() {
  const listHTML = audios
    .map(function (item, index) {
      return `<div onclick="selectTrack(${index})" class="d-flex align-items-center justify-content-start gap-3 list-group-item list-group-item-action" style="cursor:pointer">
        <img src="${item.image}" id="active-image" class="img-fluid rounded-circle" style="width: 40px; height: 40px; object-fit: cover;" alt="">
        <p class="m-0 p-0">${item.title}</p>
    </div>`;
    })
    .join("");
  //when Don't write .join("") will return the items with , after each item. so that we add .join()
  listGroup.innerHTML = listHTML;
}

// function for select the track base on the index
function selectTrack(index) {
  loadAudio(index);
  audio.play();
  playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
}
// the functionality of the get meta data of audio.
audio.addEventListener("loadedmetadata", () => {
  totalTimeLabel.textContent = formatTime(audio.duration);
  durationInput.max = Math.floor(audio.duration);
  rangeVolume.value = audio.volume * 100;
});
// the functionality of the time update
audio.addEventListener("timeupdate", () => {
  currntTimeLabel.textContent = formatTime(audio.currentTime);
  durationInput.value = Math.floor(audio.currentTime);
});

// the functionality of the current time of audio.
durationInput.addEventListener("input", () => {
  audio.currentTime = durationInput.value;
});

// the functionality of the audio volume.
rangeVolume.addEventListener("input", () => {
  audio.volume = rangeVolume.value / 100;
  audio.muted = audio.volume === 0;
  updateMuteIcon();
});

// the functionality of the muted button.
mutedBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  updateMuteIcon();
});

// function for change the playback rate
function changeAudioSpeed(speed) {
  speedBtn.innerText = speed;
  audio.playbackRate = speed;
}

// function for udate the icon in the muted button.
function updateMuteIcon() {
  mutedBtn.innerHTML =
    audio.muted || audio.volume === 0
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
}
// the functionality of the play button.
playBtn.addEventListener("click", togglePlay);
// the functionality of the forward button.
forwardBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % audios.length;
  loadAudio(currentIndex);
  audio.play();
  playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
});
// the functionality of the backword button.
backwordBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + audios.length) % audios.length;
  loadAudio(currentIndex);
  audio.play();
  playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
});

audio.addEventListener("ended", () => {
  forwardBtn.click();
});
