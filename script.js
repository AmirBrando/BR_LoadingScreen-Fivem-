document.addEventListener('DOMContentLoaded', function() {
    // Audio elements
    const audio = document.getElementById('backgroundMusic');
    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const vinylEffect = document.querySelector('.vinyl-effect');
    
    // Loading elements
    const progressFill = document.getElementById('progressFill');
    const percentText = document.getElementById('percent');
    const statusText = document.getElementById('statusText');
    const steps = document.querySelectorAll('.step');
    
    // Track elements
    const trackTitle = document.getElementById('trackTitle');
    const trackArtist = document.getElementById('trackArtist');
    const musicCover = document.getElementById('musicCover');
    
    // Track data
    const playlist = [
        {
            title: "Midnight City",
            artist: "M83",
            cover: "assets/music-cover.png"
        },
        {
            title: "Blinding Lights",
            artist: "The Weeknd",
            cover: "assets/music-cover2.png"
        },
        {
            title: "Levitating",
            artist: "Dua Lipa",
            cover: "assets/music-cover3.png"
        }
    ];
    
    let currentTrackIndex = 0;
    
    // Initialize
    audio.volume = volumeSlider.value / 100;
    updateTrackInfo();
    
    // Play/Pause
    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play();
            playIcon.classList.replace('fa-play', 'fa-pause');
            vinylEffect.style.animationPlayState = 'running';
        } else {
            audio.pause();
            playIcon.classList.replace('fa-pause', 'fa-play');
            vinylEffect.style.animationPlayState = 'paused';
        }
    });
    
    // Previous track
    prevBtn.addEventListener('click', function() {
        currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
        updateTrackInfo();
        audio.play();
        playIcon.classList.replace('fa-play', 'fa-pause');
        vinylEffect.style.animationPlayState = 'running';
    });
    
    // Next track
    nextBtn.addEventListener('click', function() {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
        updateTrackInfo();
        audio.play();
        playIcon.classList.replace('fa-play', 'fa-pause');
        vinylEffect.style.animationPlayState = 'running';
    });
    
    // Volume control
    volumeSlider.addEventListener('input', function() {
        audio.volume = this.value / 100;
    });
    
    // Update track info
    function updateTrackInfo() {
        const track = playlist[currentTrackIndex];
        trackTitle.textContent = track.title;
        trackArtist.textContent = track.artist;
        musicCover.src = track.cover;
    }
    
    // FiveM Loading Progress
    window.addEventListener('message', function(event) {
        if (event.data.eventName === 'loadProgress') {
            const percentage = Math.floor(event.data.loadFraction * 100);
            
            // Update progress bar
            progressFill.style.width = percentage + '%';
            percentText.textContent = percentage + '%';
            
            // Update steps
            steps.forEach((step, index) => {
                const stepThreshold = (index + 1) * 25;
                if (percentage >= stepThreshold) {
                    step.classList.add('active');
                }
            });
            
            // Update status
            if (percentage < 25) {
                statusText.textContent = 'CONNECTING...';
            } else if (percentage < 50) {
                statusText.textContent = 'LOADING RESOURCES...';
            } else if (percentage < 75) {
                statusText.textContent = 'LOADING SCRIPTS...';
            } else if (percentage < 100) {
                statusText.textContent = 'FINALIZING...';
            } else {
                statusText.textContent = 'READY TO PLAY';
            }
        }
    });
    
    // Simulate loading for demo
    let simulatedProgress = 0;
    const simulateLoading = setInterval(() => {
        if (simulatedProgress < 100) {
            simulatedProgress += Math.random() * 3;
            if (simulatedProgress > 100) simulatedProgress = 100;
            
            progressFill.style.width = simulatedProgress + '%';
            percentText.textContent = Math.floor(simulatedProgress) + '%';
            
            steps.forEach((step, index) => {
                const stepThreshold = (index + 1) * 25;
                if (simulatedProgress >= stepThreshold) {
                    step.classList.add('active');
                }
            });
        }
    }, 100);
});