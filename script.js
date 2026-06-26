const video = document.getElementById('wildlifeVideo');
const wrapper = document.getElementById('videoWrapper');
const btn = document.getElementById('toggleBtn');
const status = document.getElementById('statusText');

function updateStatus(message) {
    status.textContent = message;
}

function updateButtonLabel() {
    if (wrapper.classList.contains('hidden')) {
        btn.textContent = 'Play Video';
    } else if (video.paused || video.ended) {
        btn.textContent = 'Play Video';
    } else {
        btn.textContent = 'Hide Video';
    }
}

btn.addEventListener('click', () => {
    if (wrapper.classList.contains('hidden')) {
        wrapper.classList.remove('hidden');
        video.play()
            .then(() => {
                updateStatus('Video is playing.');
            })
            .catch(() => {
                updateStatus('Unable to play the video. Make sure wildlife.mp4 is available.');
            });
    } else if (video.paused || video.ended) {
        video.play()
            .then(() => {
                updateStatus('Video is playing.');
            })
            .catch(() => {
                updateStatus('Unable to play the video. Make sure wildlife.mp4 is available.');
            });
    } else {
        video.pause();
        wrapper.classList.add('hidden');
        updateStatus('Video is hidden.');
    }
    updateButtonLabel();
});

video.addEventListener('play', () => {
    updateButtonLabel();
    updateStatus('Video is playing.');
});

video.addEventListener('pause', () => {
    updateButtonLabel();
});

video.addEventListener('ended', () => {
    updateButtonLabel();
    updateStatus('Video has finished playing.');
});

video.addEventListener('error', () => {
    updateStatus('Error loading the video. Please check that wildlife.mp4 is present.');
});

updateButtonLabel();
