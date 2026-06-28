// Sample Data
const tracks = [
    { title: "We go On", artist: "Bia", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjAyQz1Q5CMhDyhKh1NIC4SX9StSKsqRqKJslFzn2iSw&s", src: "1.mp3" },
    { title: "HOOLIGANG", artist: "Joey Valence & Brae", cover: "https://i.scdn.co/image/ab67616d0000b27320f08caabcf7658d36c98637", src: "2.mp3" },
    { title: "Landslide", artist: "Oh wonder", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUkD8eQ8CI9jW64n1tLKgbSuvwO5Ee-mcv-ihBwNeVMCB0Pg3AOz85yjI&s=10", src: "3.mp3" },
    { title: "Wild Flower", artist: "Billie Eilish", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF6EedFNTIroMUEMBcKS8UVDJlGG7udixQ-pL3ac_3uqnScBuy2UfLKO8&s=10", src: "4.mp3" }
];

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const playlistGrid = document.getElementById('playlist-grid');

// State Variables
let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let lastVolume = 0.7;

// ==========================================
// 1. INITIALIZATION & RENDERING
// ==========================================
function initApp() {
    renderPlaylist();
    loadSong(tracks[songIndex]);
    audioPlayer.volume = volumeBar.value;
    setupSidebarNavigation();
}

function renderPlaylist() {
    playlistGrid.innerHTML = ''; // Clear existing
    tracks.forEach((track, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="cover-wrapper">
                <img src="${track.cover}" alt="Cover">
                <div class="play-overlay"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
            </div>
            <div class="card-title">${track.title}</div>
            <div class="card-artist">${track.artist}</div>
        `;
        card.addEventListener('click', () => {
            songIndex = index;
            loadSong(tracks[songIndex]);
            playSong();
        });
        playlistGrid.appendChild(card);
    });
}

function loadSong(track) {
    document.getElementById('current-title').innerText = track.title;
    document.getElementById('current-artist').innerText = track.artist;
    document.getElementById('current-cover').src = track.cover;
    audioPlayer.src = track.src;
}

// ==========================================
// 2. PLAYBACK CONTROLS
// ==========================================
function playSong() {
    isPlaying = true;
    document.getElementById('play-icon').style.display = 'none';
    document.getElementById('pause-icon').style.display = 'block';
    audioPlayer.play();
}

function pauseSong() {
    isPlaying = false;
    document.getElementById('play-icon').style.display = 'block';
    document.getElementById('pause-icon').style.display = 'none';
    audioPlayer.pause();
}

playBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());

function nextSong() {
    if (isShuffle) {
        let randomIndex = songIndex;
        while (randomIndex === songIndex) { // Prevent playing same song twice in a row
            randomIndex = Math.floor(Math.random() * tracks.length);
        }
        songIndex = randomIndex;
    } else {
        songIndex = (songIndex + 1) % tracks.length;
    }
    loadSong(tracks[songIndex]);
    if (isPlaying) playSong();
}

function prevSong() {
    songIndex = (songIndex - 1 + tracks.length) % tracks.length;
    loadSong(tracks[songIndex]);
    if (isPlaying) playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Handle Song End
audioPlayer.addEventListener('ended', () => {
    if (isRepeat) {
        audioPlayer.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// ==========================================
// 3. SHUFFLE & REPEAT TOGGLES
// ==========================================
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
});

repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
});

// ==========================================
// 4. PROGRESS & VOLUME BARS
// ==========================================
audioPlayer.addEventListener('timeupdate', (e) => {
    const { duration, currentTime } = e.srcElement;
    if (duration) {
        progressBar.value = (currentTime / duration) * 100;
        document.getElementById('time-current').innerText = formatTime(currentTime);
        document.getElementById('time-total').innerText = formatTime(duration);
    }
});

progressBar.addEventListener('input', (e) => {
    const duration = audioPlayer.duration;
    if (duration) {
        audioPlayer.currentTime = (e.target.value / 100) * duration;
    }
});

volumeBar.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value;
    lastVolume = e.target.value; // Store for muting/unmuting
});

// Format time helper (seconds to M:SS)
function formatTime(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    if (sec < 10) sec = `0${sec}`;
    return `${min}:${sec}`;
}

// ==========================================
// 5. SIDEBAR NAVIGATION LOGIC
// ==========================================
function setupSidebarNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const headerTitle = document.querySelector('.main-header h1');

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all, add to clicked
            menuItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update Page Title based on button clicked
            headerTitle.innerText = item.innerText;
        });
    });
}

// Boot up
initApp();