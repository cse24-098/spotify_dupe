// ============================================
// SPOTIFY PLAYER - COMPLETE
// ============================================

// ============================================
// REFERENCES
// ============================================
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progress = document.getElementById('progress');
const volume = document.getElementById('volume');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');

// ============================================
// PLAYLIST DATA
// ============================================
const songs = [
    {
        id: 1,
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        duration: '3:20'
    },
    {
        id: 2,
        title: 'Starboy',
        artist: 'The Weeknd',
        duration: '4:16'
    },
    {
        id: 3,
        title: 'Shape of You',
        artist: 'Ed Sheeran',
        duration: '3:53'
    },
    {
        id: 4,
        title: 'Levitating',
        artist: 'Dua Lipa',
        duration: '3:23'
    },
    {
        id: 5,
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        duration: '3:35'
    }
];

let currentSongIndex = 0;
let isPlaying = false;
let isShuffled = false;
let isRepeated = false;
let progressInterval = null;

// ============================================
// UPDATE UI FUNCTIONS
// ============================================

function updateSongInfo(index) {
    const song = songs[index];
    const songTitle = document.querySelector('.song-title');
    const songArtist = document.querySelector('.song-artist');
    const songImage = document.querySelector('.song-info img');
    
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    
    // Update image with random seed based on song
    const seed = song.title.replace(/\s/g, '');
    songImage.src = `https://picsum.photos/seed/${seed}/60/60`;
    
    totalTimeEl.textContent = song.duration;
    progress.value = 0;
    currentTimeEl.textContent = '0:00';
}

function togglePlay() {
    isPlaying = !isPlaying;
    const icon = playBtn.querySelector('i');
    
    if (isPlaying) {
        icon.className = 'fas fa-pause-circle';
        startProgress();
    } else {
        icon.className = 'fas fa-play-circle';
        stopProgress();
    }
}

// ============================================
// PROGRESS BAR SIMULATION
// ============================================

function startProgress() {
    stopProgress();
    progressInterval = setInterval(() => {
        const currentValue = parseFloat(progress.value);
        if (currentValue >= 100) {
            // Song ended - move to next
            nextSong();
        } else {
            progress.value = currentValue + 0.5;
            updateCurrentTime();
        }
    }, 200);
}

function stopProgress() {
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

function updateCurrentTime() {
    const totalSeconds = getTotalSeconds();
    const currentSeconds = Math.floor((progress.value / 100) * totalSeconds);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function getTotalSeconds() {
    const duration = songs[currentSongIndex].duration;
    const parts = duration.split(':');
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
}

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

function nextSong() {
    if (isShuffled) {
        currentSongIndex = Math.floor(Math.random() * songs.length);
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    updateSongInfo(currentSongIndex);
    if (isPlaying) {
        startProgress();
    }
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    updateSongInfo(currentSongIndex);
    if (isPlaying) {
        startProgress();
    }
}

// ============================================
// TOGGLE FUNCTIONS
// ============================================

function toggleShuffle() {
    isShuffled = !isShuffled;
    shuffleBtn.style.color = isShuffled ? '#1ed760' : '#b3b3b3';
}

function toggleRepeat() {
    isRepeated = !isRepeated;
    repeatBtn.style.color = isRepeated ? '#1ed760' : '#b3b3b3';
}

// ============================================
// SEEK & VOLUME
// ============================================

function seekSong(value) {
    progress.value = value;
    updateCurrentTime();
}

function changeVolume(value) {
    const icon = document.querySelector('.volume-controls i');
    if (value == 0) {
        icon.className = 'fas fa-volume-mute';
    } else if (value < 40) {
        icon.className = 'fas fa-volume-down';
    } else {
        icon.className = 'fas fa-volume-up';
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

playBtn.addEventListener('click', togglePlay);

nextBtn.addEventListener('click', () => {
    nextSong();
});

prevBtn.addEventListener('click', () => {
    prevSong();
});

shuffleBtn.addEventListener('click', toggleShuffle);

repeatBtn.addEventListener('click', toggleRepeat);

progress.addEventListener('input', (e) => {
    seekSong(e.target.value);
});

volume.addEventListener('input', (e) => {
    changeVolume(e.target.value);
});

// Click on the progress bar to seek
progress.addEventListener('click', (e) => {
    const rect = progress.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percentage = (x / width) * 100;
    seekSong(percentage);
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // Space = Play/Pause
    if (e.key === ' ' || e.key === 'Space') {
        e.preventDefault();
        togglePlay();
    }
    // Right Arrow = Next
    if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSong();
    }
    // Left Arrow = Previous
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSong();
    }
});

// ============================================
// INITIALIZE
// ============================================

// Load the first song
updateSongInfo(currentSongIndex);

// Set initial volume
changeVolume(70);

// Update current time when progress changes
progress.addEventListener('input', updateCurrentTime);

console.log('🎵 Spotify Player loaded!');
console.log(`🎶 Now playing: ${songs[currentSongIndex].title} - ${songs[currentSongIndex].artist}`);
console.log('💡 Keyboard shortcuts: Space (Play/Pause), ← (Previous), → (Next)');