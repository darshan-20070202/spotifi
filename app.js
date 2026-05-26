// ============================
// SONG DATA
// ============================
const SONGS = [
    {
        id: 1,
        title: "God Mode",
        artist: "Unknown Artist",
        album: "God Mode - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789962/God-Mode-MassTamilan.dev_yjmcjb.mp3",
        cover: "covers/god_mode.png",
        color: "#6B21A8"
    },
    {
        id: 2,
        title: "Verappa (Extended)",
        artist: "Unknown Artist",
        album: "Verappa - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789961/Verappa---Extended-MassTamilan.dev_ociiq6.mp3",
        cover: "covers/verappa.png",
        color: "#B91C1C"
    },
    {
        id: 3,
        title: "Naanga Naalu Peru",
        artist: "Unknown Artist",
        album: "Naanga Naalu Peru - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789937/Naanga-Naalu-Peru-MassTamilan.dev_ci5gxy.mp3",
        cover: "covers/naanga.png",
        color: "#C2410C"
    },
    {
        id: 4,
        title: "Ain't Nobody",
        artist: "Unknown Artist",
        album: "Ain't Nobody - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789853/Ain_t_Nobody_hdv35v.mp3",
        cover: "covers/aint_nobody.png",
        color: "#1E3A5F"
    },
    {
        id: 5,
        title: "A Life Full of Love",
        artist: "Unknown Artist",
        album: "Instrumental Collection",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789852/A_Life_Full_of_Love_Theme_Instrumental_ozsly6.mp3",
        cover: "covers/life_love.png",
        color: "#BE185D"
    },
    {
        id: 6,
        title: "Karuppa Kooda Va",
        artist: "Unknown Artist",
        album: "Karuppu - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789841/Karuppu_-_Karuppa_Kooda_Va_Song_brigfj.mp3",
        cover: "covers/karuppa.png",
        color: "#991B1B"
    },
    {
        id: 7,
        title: "Endhira Logathu Sundhariye",
        artist: "Unknown Artist",
        album: "2.0 (Original Soundtrack)",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789821/Endhira-Logathu-Sundhariye-MassTamilan.com_c0fgs1.mp3",
        cover: "covers/endhira.png",
        color: "#1E40AF"
    },
    {
        id: 8,
        title: "Karuppan Neruppaa",
        artist: "Unknown Artist",
        album: "Karuppu - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789798/Karuppan_Neruppaa_Erangi_Vandhaane_-_Karuppa_Kooda_Va___Karuppu___Tamil_z27wh0.mp3",
        cover: "covers/karuppan.png",
        color: "#9A3412"
    },
    {
        id: 9,
        title: "Raathu Raasan",
        artist: "Unknown Artist",
        album: "Raathu Raasan - Single",
        url: "https://res.cloudinary.com/ddigxqelw/video/upload/v1779789764/Raathu-Raasan-MassTamilan.dev_fl2ewk.mp3",
        cover: "covers/raathu.png",
        color: "#5B21B6"
    }
];

// Playlist definitions
const PLAYLISTS = {
    liked: {
        name: "Liked Songs",
        desc: "Your favorite tracks, all in one place.",
        songIds: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        gradient: "linear-gradient(135deg, #450AF5, #C4EFD9)",
        coverType: "liked"
    },
    "tamil-hits": {
        name: "Tamil Hits",
        desc: "The hottest Tamil tracks right now.",
        songIds: [1, 2, 3, 6, 7, 8, 9],
        gradient: "linear-gradient(135deg, #E13300, #E8115B)",
        coverType: "tamil"
    },
    "chill-vibes": {
        name: "Chill Vibes",
        desc: "Relax and unwind with these smooth tracks.",
        songIds: [4, 5, 3, 7, 9],
        gradient: "linear-gradient(135deg, #2D46B9, #509BF5)",
        coverType: "chill"
    }
};

// ============================
// APP STATE
// ============================
const state = {
    currentSong: null,
    currentIndex: -1,
    isPlaying: false,
    queue: [...SONGS],
    shuffle: false,
    repeat: 'off', // off | all | one
    volume: 0.7,
    currentPage: 'home',
    currentPlaylist: null,
    history: ['home']
};

// ============================
// DOM ELEMENTS
// ============================
const audio = document.getElementById('audio-player');
const npCoverImg = document.getElementById('np-cover-img');
const npTitle = document.getElementById('np-title');
const npArtist = document.getElementById('np-artist');
const npLikeBtn = document.getElementById('np-like-btn');
const btnPlay = document.getElementById('btn-play');
const iconPlay = btnPlay.querySelector('.icon-play');
const iconPause = btnPlay.querySelector('.icon-pause');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle-player');
const btnRepeat = document.getElementById('btn-repeat');
const progressFill = document.getElementById('progress-fill');
const progressHandle = document.getElementById('progress-handle');
const progressWrapper = document.getElementById('progress-bar-wrapper');
const timeElapsed = document.getElementById('time-elapsed');
const timeTotal = document.getElementById('time-total');
const volumeFill = document.getElementById('volume-fill');
const volumeWrapper = document.getElementById('volume-bar-wrapper');
const searchInput = document.getElementById('search-input');
const mainContent = document.getElementById('main-content');
const topbar = document.getElementById('topbar');
const heroGradient = document.getElementById('hero-gradient');

// ============================
// INITIALIZATION
// ============================
document.addEventListener('DOMContentLoaded', () => {
    setGreeting();
    renderQuickAccess();
    renderFeaturedCards();
    renderRecentCards();
    renderSongsList();
    setupEventListeners();
    setVolume(state.volume);
});

// ============================
// GREETING
// ============================
function setGreeting() {
    const hour = new Date().getHours();
    let greeting;
    if (hour < 12) greeting = "Good Morning";
    else if (hour < 18) greeting = "Good Afternoon";
    else greeting = "Good Evening";
    document.getElementById('greeting').textContent = greeting;
}

// ============================
// RENDER FUNCTIONS
// ============================

function renderQuickAccess() {
    const container = document.getElementById('quick-access');
    const quickSongs = SONGS.slice(0, 6);
    container.innerHTML = quickSongs.map(song => `
        <div class="quick-card" data-song-id="${song.id}" id="quick-${song.id}">
            <img class="quick-card-img" src="${song.cover}" alt="${song.title}" loading="lazy">
            <span class="quick-card-name">${song.title}</span>
            <button class="quick-card-play" aria-label="Play ${song.title}">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="black">
                    <path d="M7.05 3.606l13.49 7.788a.7.7 0 010 1.212L7.05 20.394A.7.7 0 016 19.788V4.212a.7.7 0 011.05-.606z"/>
                </svg>
            </button>
        </div>
    `).join('');

    container.querySelectorAll('.quick-card').forEach(card => {
        card.addEventListener('click', () => {
            const songId = parseInt(card.dataset.songId);
            playSongById(songId);
        });
    });
}

function renderFeaturedCards() {
    const container = document.getElementById('card-row-featured');
    const featured = SONGS.slice(0, 5);
    container.innerHTML = featured.map(song => createSongCard(song)).join('');
    attachSongCardListeners(container);
}

function renderRecentCards() {
    const container = document.getElementById('card-row-recent');
    const recent = [...SONGS].reverse().slice(0, 5);
    container.innerHTML = recent.map(song => createSongCard(song)).join('');
    attachSongCardListeners(container);
}

function createSongCard(song) {
    return `
        <div class="song-card" data-song-id="${song.id}" id="card-${song.id}">
            <div class="song-card-cover">
                <img src="${song.cover}" alt="${song.title}" loading="lazy">
                <button class="song-card-play" aria-label="Play ${song.title}">
                    <svg viewBox="0 0 24 24" width="22" height="22">
                        <path d="M7.05 3.606l13.49 7.788a.7.7 0 010 1.212L7.05 20.394A.7.7 0 016 19.788V4.212a.7.7 0 011.05-.606z"/>
                    </svg>
                </button>
            </div>
            <div class="song-card-title">${song.title}</div>
            <div class="song-card-artist">${song.artist}</div>
        </div>
    `;
}

function attachSongCardListeners(container) {
    container.querySelectorAll('.song-card').forEach(card => {
        card.addEventListener('click', () => {
            const songId = parseInt(card.dataset.songId);
            playSongById(songId);
        });
    });
}

function renderSongsList() {
    const container = document.getElementById('songs-list-home');
    container.innerHTML = SONGS.map((song, i) => createSongRow(song, i + 1)).join('');
    attachSongRowListeners(container);
}

function createSongRow(song, num) {
    return `
        <div class="song-row ${state.currentSong && state.currentSong.id === song.id ? 'playing' : ''}" data-song-id="${song.id}" id="row-${song.id}">
            <div class="song-row-num">
                <span class="num-text">${num}</span>
                <svg class="play-icon" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                    <path d="M7.05 3.606l13.49 7.788a.7.7 0 010 1.212L7.05 20.394A.7.7 0 016 19.788V4.212a.7.7 0 011.05-.606z"/>
                </svg>
                <div class="equalizer-icon">
                    <span class="eq-bar"></span>
                    <span class="eq-bar"></span>
                    <span class="eq-bar"></span>
                    <span class="eq-bar"></span>
                </div>
            </div>
            <div class="song-row-info">
                <div class="song-row-cover">
                    <img src="${song.cover}" alt="${song.title}" loading="lazy">
                </div>
                <div class="song-row-text">
                    <span class="song-row-title">${song.title}</span>
                    <span class="song-row-artist">${song.artist}</span>
                </div>
            </div>
            <span class="song-row-album">${song.album}</span>
            <span class="song-row-duration" data-song-url="${song.url}">--:--</span>
        </div>
    `;
}

function attachSongRowListeners(container) {
    container.querySelectorAll('.song-row').forEach(row => {
        row.addEventListener('click', () => {
            const songId = parseInt(row.dataset.songId);
            playSongById(songId);
        });
        row.addEventListener('dblclick', () => {
            const songId = parseInt(row.dataset.songId);
            playSongById(songId);
        });
    });
}

// ============================
// PLAYLIST RENDERING
// ============================

function renderPlaylist(playlistKey) {
    const playlist = PLAYLISTS[playlistKey];
    if (!playlist) return;

    state.currentPlaylist = playlistKey;

    // Set hero
    const heroGrad = document.getElementById('playlist-hero-gradient');
    heroGrad.style.background = `linear-gradient(180deg, ${getSongColor(playlist.songIds[0])} 0%, var(--bg-base) 100%)`;

    // Set cover
    const heroCover = document.getElementById('playlist-hero-cover');
    if (playlist.coverType === 'liked') {
        heroCover.innerHTML = `<div style="width:100%;height:100%;background:${playlist.gradient};display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" width="80" height="80" fill="white">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        </div>`;
    } else {
        const firstSong = SONGS.find(s => s.id === playlist.songIds[0]);
        heroCover.innerHTML = `<img src="${firstSong ? firstSong.cover : ''}" alt="${playlist.name}">`;
    }

    document.getElementById('playlist-name').textContent = playlist.name;
    document.getElementById('playlist-desc').textContent = playlist.desc;
    document.getElementById('playlist-count').textContent = `${playlist.songIds.length} songs`;

    // Render tracks
    const tracksBody = document.getElementById('playlist-tracks-body');
    const songs = playlist.songIds.map(id => SONGS.find(s => s.id === id)).filter(Boolean);
    tracksBody.innerHTML = songs.map((song, i) => createSongRow(song, i + 1)).join('');
    attachSongRowListeners(tracksBody);

    // Play all button
    document.getElementById('btn-play-all').onclick = () => {
        state.queue = [...songs];
        playSong(songs[0], 0);
    };

    navigateTo('playlist');
}

function getSongColor(songId) {
    const song = SONGS.find(s => s.id === songId);
    return song ? song.color : '#333333';
}

// ============================
// PLAYER FUNCTIONS
// ============================

function playSongById(id) {
    const song = SONGS.find(s => s.id === id);
    if (!song) return;

    // Set queue to all songs, starting from this song
    const songIndex = SONGS.indexOf(song);
    state.queue = [...SONGS];
    playSong(song, songIndex);
}

function playSong(song, index) {
    state.currentSong = song;
    state.currentIndex = index;

    // Update audio source
    audio.src = song.url;
    audio.play().then(() => {
        state.isPlaying = true;
        updatePlayButton();
    }).catch(err => {
        console.warn('Autoplay blocked:', err);
        state.isPlaying = false;
        updatePlayButton();
    });

    // Update Now Playing bar
    npTitle.textContent = song.title;
    npArtist.textContent = song.artist;
    npCoverImg.src = song.cover;
    npCoverImg.classList.add('loaded');

    // Update hero gradient color
    heroGradient.style.background = `linear-gradient(180deg, ${song.color} 0%, var(--bg-base) 100%)`;

    // Update active states in song rows
    document.querySelectorAll('.song-row').forEach(row => {
        row.classList.toggle('playing', parseInt(row.dataset.songId) === song.id);
    });

    // Update document title
    document.title = `${song.title} • Spotifi`;
}

function togglePlay() {
    if (!state.currentSong) {
        // Play first song
        playSong(SONGS[0], 0);
        return;
    }

    if (state.isPlaying) {
        audio.pause();
        state.isPlaying = false;
    } else {
        audio.play().then(() => {
            state.isPlaying = true;
        }).catch(() => {});
    }
    updatePlayButton();
}

function updatePlayButton() {
    if (state.isPlaying) {
        iconPlay.style.display = 'none';
        iconPause.style.display = 'block';
    } else {
        iconPlay.style.display = 'block';
        iconPause.style.display = 'none';
    }
}

function playNext() {
    if (state.queue.length === 0) return;

    if (state.repeat === 'one') {
        audio.currentTime = 0;
        audio.play();
        return;
    }

    let nextIndex;
    if (state.shuffle) {
        nextIndex = Math.floor(Math.random() * state.queue.length);
    } else {
        nextIndex = (state.currentIndex + 1) % state.queue.length;
    }

    playSong(state.queue[nextIndex], nextIndex);
}

function playPrev() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    let prevIndex;
    if (state.shuffle) {
        prevIndex = Math.floor(Math.random() * state.queue.length);
    } else {
        prevIndex = (state.currentIndex - 1 + state.queue.length) % state.queue.length;
    }

    playSong(state.queue[prevIndex], prevIndex);
}

function toggleShuffle() {
    state.shuffle = !state.shuffle;
    btnShuffle.classList.toggle('active', state.shuffle);
}

function toggleRepeat() {
    const modes = ['off', 'all', 'one'];
    const currentIdx = modes.indexOf(state.repeat);
    state.repeat = modes[(currentIdx + 1) % modes.length];

    btnRepeat.classList.toggle('active', state.repeat !== 'off');

    if (state.repeat === 'one') {
        btnRepeat.innerHTML = `
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                <path d="M0 4.75A3.75 3.75 0 013.75 1h8.5A3.75 3.75 0 0116 4.75v5a3.75 3.75 0 01-3.75 3.75H9.81l1.22 1.22a.75.75 0 11-1.06 1.06l-2.5-2.5a.75.75 0 010-1.06l2.5-2.5a.75.75 0 111.06 1.06L9.81 12h2.44a2.25 2.25 0 002.25-2.25v-5a2.25 2.25 0 00-2.25-2.25h-8.5A2.25 2.25 0 001.5 4.75v5A2.25 2.25 0 003.75 12H5v1.5H3.75A3.75 3.75 0 010 9.75v-5z"/>
                <text x="8" y="10" text-anchor="middle" font-size="6" font-weight="bold" fill="currentColor">1</text>
            </svg>
        `;
    } else {
        btnRepeat.innerHTML = `
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                <path d="M0 4.75A3.75 3.75 0 013.75 1h8.5A3.75 3.75 0 0116 4.75v5a3.75 3.75 0 01-3.75 3.75H9.81l1.22 1.22a.75.75 0 11-1.06 1.06l-2.5-2.5a.75.75 0 010-1.06l2.5-2.5a.75.75 0 111.06 1.06L9.81 12h2.44a2.25 2.25 0 002.25-2.25v-5a2.25 2.25 0 00-2.25-2.25h-8.5A2.25 2.25 0 001.5 4.75v5A2.25 2.25 0 003.75 12H5v1.5H3.75A3.75 3.75 0 010 9.75v-5z"/>
            </svg>
        `;
    }
}

// ============================
// PROGRESS BAR
// ============================

function updateProgress() {
    if (!audio.duration) return;

    const percent = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${percent}%`;
    timeElapsed.textContent = formatTime(audio.currentTime);
    timeTotal.textContent = formatTime(audio.duration);
}

function seekTo(e) {
    const rect = progressWrapper.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = percent * audio.duration;
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ============================
// VOLUME
// ============================

function setVolume(value) {
    state.volume = Math.max(0, Math.min(1, value));
    audio.volume = state.volume;
    volumeFill.style.width = `${state.volume * 100}%`;
}

function adjustVolume(e) {
    const rect = volumeWrapper.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setVolume(percent);
}

// ============================
// SEARCH
// ============================

function handleSearch(query) {
    const searchResults = document.getElementById('search-results');
    const browseCats = document.getElementById('browse-categories');
    const resultsList = document.getElementById('songs-list-search');

    if (!query.trim()) {
        searchResults.style.display = 'none';
        browseCats.style.display = 'block';
        return;
    }

    searchResults.style.display = 'block';
    browseCats.style.display = 'none';

    const filtered = SONGS.filter(song =>
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        song.artist.toLowerCase().includes(query.toLowerCase()) ||
        song.album.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
        resultsList.innerHTML = `
            <div style="text-align:center;padding:48px;color:var(--text-secondary);">
                <p style="font-size:1.2rem;font-weight:600;margin-bottom:8px;">No results found for "${query}"</p>
                <p style="font-size:0.875rem;">Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
            </div>
        `;
    } else {
        resultsList.innerHTML = filtered.map((song, i) => createSongRow(song, i + 1)).join('');
        attachSongRowListeners(resultsList);
    }
}

// ============================
// NAVIGATION
// ============================

function navigateTo(page) {
    state.currentPage = page;
    state.history.push(page);

    // Update pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Scroll to top
    mainContent.scrollTop = 0;
}

// ============================
// EVENT LISTENERS
// ============================

function setupEventListeners() {
    // Player controls
    btnPlay.addEventListener('click', togglePlay);
    btnPrev.addEventListener('click', playPrev);
    btnNext.addEventListener('click', playNext);
    btnShuffle.addEventListener('click', toggleShuffle);
    btnRepeat.addEventListener('click', toggleRepeat);

    // Audio events
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => {
        if (state.repeat === 'one') {
            audio.currentTime = 0;
            audio.play();
        } else if (state.repeat === 'all' || state.currentIndex < state.queue.length - 1) {
            playNext();
        } else {
            state.isPlaying = false;
            updatePlayButton();
        }
    });
    audio.addEventListener('loadedmetadata', () => {
        timeTotal.textContent = formatTime(audio.duration);
    });

    // Progress bar
    let isDraggingProgress = false;
    progressWrapper.addEventListener('mousedown', (e) => {
        isDraggingProgress = true;
        seekTo(e);
    });
    document.addEventListener('mousemove', (e) => {
        if (isDraggingProgress) seekTo(e);
    });
    document.addEventListener('mouseup', () => {
        isDraggingProgress = false;
    });

    // Volume bar
    let isDraggingVolume = false;
    volumeWrapper.addEventListener('mousedown', (e) => {
        isDraggingVolume = true;
        adjustVolume(e);
    });
    document.addEventListener('mousemove', (e) => {
        if (isDraggingVolume) adjustVolume(e);
    });
    document.addEventListener('mouseup', () => {
        isDraggingVolume = false;
    });

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(item.dataset.page);
        });
    });

    // Sidebar playlists
    document.querySelectorAll('.playlist-card').forEach(card => {
        card.addEventListener('click', () => {
            const playlistKey = card.dataset.playlist;
            renderPlaylist(playlistKey);
        });
    });

    // Back button
    document.getElementById('btn-back').addEventListener('click', () => {
        if (state.history.length > 1) {
            state.history.pop();
            const prevPage = state.history[state.history.length - 1];
            state.currentPage = prevPage;
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(`page-${prevPage}`).classList.add('active');
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.toggle('active', item.dataset.page === prevPage);
            });
        }
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });

    // Topbar scroll effect
    mainContent.addEventListener('scroll', () => {
        topbar.classList.toggle('scrolled', mainContent.scrollTop > 50);
    });

    // Like button
    npLikeBtn.addEventListener('click', () => {
        npLikeBtn.classList.toggle('liked');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowRight':
                if (e.shiftKey) playNext();
                else if (audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
                break;
            case 'ArrowLeft':
                if (e.shiftKey) playPrev();
                else if (audio.duration) audio.currentTime = Math.max(0, audio.currentTime - 5);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setVolume(state.volume + 0.05);
                break;
            case 'ArrowDown':
                e.preventDefault();
                setVolume(state.volume - 0.05);
                break;
            case 'KeyM':
                if (state.volume > 0) {
                    state._prevVolume = state.volume;
                    setVolume(0);
                } else {
                    setVolume(state._prevVolume || 0.7);
                }
                break;
            case 'KeyS':
                toggleShuffle();
                break;
        }
    });

    // Shuffle button on playlist page
    document.getElementById('btn-shuffle').addEventListener('click', () => {
        document.getElementById('btn-shuffle').classList.toggle('active');
        toggleShuffle();

        // If we have a playlist loaded, shuffle and play
        if (state.currentPlaylist) {
            const playlist = PLAYLISTS[state.currentPlaylist];
            const songs = playlist.songIds.map(id => SONGS.find(s => s.id === id)).filter(Boolean);
            const shuffled = [...songs].sort(() => Math.random() - 0.5);
            state.queue = shuffled;
            playSong(shuffled[0], 0);
        }
    });
}

// ============================
// MEDIA SESSION API (Browser Media Controls)
// ============================
if ('mediaSession' in navigator) {
    audio.addEventListener('play', () => {
        if (state.currentSong) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: state.currentSong.title,
                artist: state.currentSong.artist,
                album: state.currentSong.album,
                artwork: [
                    { src: state.currentSong.cover, sizes: '512x512', type: 'image/png' }
                ]
            });
        }
    });

    navigator.mediaSession.setActionHandler('play', () => togglePlay());
    navigator.mediaSession.setActionHandler('pause', () => togglePlay());
    navigator.mediaSession.setActionHandler('previoustrack', () => playPrev());
    navigator.mediaSession.setActionHandler('nexttrack', () => playNext());
}
