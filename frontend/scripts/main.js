const formatAudioTime = (seconds) => {
    if (!Number.isFinite(seconds)) {
        return '0:00';
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${remainingSeconds}`;
};

const updateArchiveClock = () => {
    const now = new Date();
    const pad = (value) => value.toString().padStart(2, '0');
    const date = document.querySelector('[data-current-date]');
    const time = document.querySelector('[data-current-time]');

    if (date) {
        date.textContent = `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()}`;
    }
    if (time) {
        time.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }
};

updateArchiveClock();
if (document.querySelector('[data-current-time]')) {
    window.setInterval(updateArchiveClock, 1000);
}

const header = document.querySelector('[data-layout="header"]');
if (header) {
    let lastScrollY = window.scrollY;
    let scrollTicking = false;

    const updateHeaderVisibility = () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY <= 0 || currentScrollY < lastScrollY) {
            header.classList.remove('is-hidden');
        } else if (currentScrollY > lastScrollY) {
            header.classList.add('is-hidden');
        }

        lastScrollY = currentScrollY;
        scrollTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateHeaderVisibility);
            scrollTicking = true;
        }
    }, { passive: true });
}

const layoutPhotos = (collage) => {
    const gap = Number.parseFloat(window.getComputedStyle(collage).getPropertyValue('--photo-gap'));
    const photos = [...collage.querySelectorAll('[data-photo-item]:not([hidden])')];

    if (!collage.clientWidth || !photos.length) {
        return;
    }

    const targetRowCount = Math.max(2, Math.round(collage.clientWidth / 240));
    const rowCount = Math.ceil(photos.length / targetRowCount);
    const baseRowCount = Math.floor(photos.length / rowCount);
    const extraPhotos = photos.length % rowCount;
    let photoIndex = 0;
    let top = 0;

    for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
        const photosInRow = baseRowCount + (rowIndex < extraPhotos ? 1 : 0);
        const rowPhotos = photos.slice(photoIndex, photoIndex + photosInRow);
        const availableWidth = collage.clientWidth - gap * (photosInRow - 1);
        const weights = rowPhotos.map((photo) => {
            const ratio = window.getComputedStyle(photo).aspectRatio.match(/(\d*\.?\d+)\s*\/\s*(\d*\.?\d+)/);
            const aspectRatio = ratio ? Number(ratio[1]) / Number(ratio[2]) : 3 / 2;

            return Math.max(0.8, Math.min(aspectRatio, 2));
        });
        const totalWeight = weights.reduce((total, weight) => total + weight, 0);
        const rowHeight = Math.max(120, Math.min(320, availableWidth / totalWeight));
        let left = 0;

        rowPhotos.forEach((photo, index) => {
            const width = index === rowPhotos.length - 1
                ? collage.clientWidth - left
                : availableWidth * weights[index] / totalWeight;

            photo.style.left = `${left}px`;
            photo.style.top = `${top}px`;
            photo.style.width = `${width}px`;
            photo.style.height = `${rowHeight}px`;
            left += width + gap;
        });

        photoIndex += photosInRow;
        top += rowHeight + gap;
    }

    collage.style.height = `${Math.max(0, top - gap)}px`;
};

const updateVisiblePhotos = (collage) => {
    const photos = [...collage.querySelectorAll('[data-photo-item]')];
    const photosPerRow = Math.max(2, Math.round(collage.clientWidth / 240));
    const maxPhotos = Math.min(photos.length, Math.max(10, photosPerRow * 4));

    photos.forEach((photo, index) => {
        photo.hidden = index >= maxPhotos;
    });

    layoutPhotos(collage);
};

const shufflePhotos = (collage) => {
    const photos = [...collage.querySelectorAll('[data-photo-item]')];
    const layouts = ['portrait', 'landscape', 'wide', 'tall', 'square'];

    for (let index = photos.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [photos[index], photos[randomIndex]] = [photos[randomIndex], photos[index]];
    }

    photos.forEach((photo, index) => {
        photo.classList.remove('portrait', 'landscape', 'wide', 'tall', 'square');
        photo.classList.add('photo', layouts[Math.floor(Math.random() * layouts.length)]);
        photo.style.order = index;
        photo.style.setProperty('--photo-delay', `${Math.random() * 420}ms`);
        photo.hidden = false;
        collage.appendChild(photo);
    });

    updateVisiblePhotos(collage);
    collage.classList.remove('is-shuffling');
    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
            collage.classList.add('is-shuffling');
        });
    });
};

document.querySelectorAll('[data-photo-collage]').forEach((collage) => {
    shufflePhotos(collage);

    let resizeFrame = 0;
    window.addEventListener('resize', () => {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(() => updateVisiblePhotos(collage));
    }, { passive: true });

    const shuffleButton = collage.closest('[data-module="photography_project"]')
        ?.querySelector('[data-photo-shuffle]');
    shuffleButton?.addEventListener('click', () => {
        shufflePhotos(collage);
        window.setTimeout(() => collage.classList.remove('is-shuffling'), 650);
    });
});

document.querySelectorAll('[data-module="hero_front"]').forEach((hero) => {
    const photos = [...hero.querySelectorAll('[data-hero-photo]')];
    hero.querySelectorAll('.title .letter').forEach((letter) => {
        const desktopFontStyles = [
            { family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', weight: '300', spacing: '-0.02em' },
            { family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', weight: '400', spacing: '0' },
            { family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', weight: '500', spacing: '0.01em' },
            { family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', weight: '600', spacing: '0.02em' },
            { family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', weight: '700', spacing: '-0.01em' },
            { family: 'Arial, Helvetica, sans-serif', weight: '400', spacing: '0.03em' },
        ];
        const mobileFontStyles = [
            { family: 'Arial, Helvetica, sans-serif', weight: '400', spacing: '-0.04em' },
            { family: '"Helvetica Neue", Helvetica, Arial, sans-serif', weight: '300', spacing: '0.02em' },
            { family: 'Verdana, Geneva, sans-serif', weight: '400', spacing: '-0.02em' },
            { family: '"Trebuchet MS", Arial, sans-serif', weight: '500', spacing: '0.04em' },
            { family: 'Tahoma, Arial, sans-serif', weight: '700', spacing: '-0.03em' },
            { family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', weight: '600', spacing: '0.03em' },
        ];
        const changeFont = () => {
            const fontStyles = window.matchMedia('(max-width: 768px)').matches
                ? mobileFontStyles
                : desktopFontStyles;
            const style = fontStyles[Math.floor(Math.random() * fontStyles.length)];
            letter.style.fontFamily = style.family;
            letter.style.fontWeight = style.weight;
            letter.style.letterSpacing = style.spacing;
        };

        changeFont();
        window.setInterval(changeFont, 1500 + Math.random() * 1500);
    });

    if (!photos.length) {
        return;
    }

    let lastPhoto;
    let lastShownAt = 0;
    const showRandomPhoto = () => {
        const now = performance.now();
        if (now - lastShownAt < 250) {
            return;
        }

        const availablePhotos = photos.filter((item) => item.complete && item.naturalWidth > 0);
        const photoPool = availablePhotos.length ? availablePhotos : photos;
        const photo = photoPool[Math.floor(Math.random() * photoPool.length)];
        if (photo === lastPhoto && photos.length > 1) {
            return;
        }

        photos.forEach((item) => {
            item.classList.remove('is-visible');
        });
        photo.style.left = `${15 + Math.random() * 70}%`;
        photo.style.top = `${15 + Math.random() * 70}%`;
        photo.classList.add('is-visible');
        lastPhoto = photo;
        lastShownAt = now;
    };

    hero.addEventListener('pointermove', () => {
        if (window.matchMedia('(max-width: 768px)').matches) {
            return;
        }
        showRandomPhoto();
    });

    showRandomPhoto();
    const scheduleNextPhoto = () => {
        if (window.matchMedia('(max-width: 768px)').matches) {
            showRandomPhoto();
        }
        window.setTimeout(scheduleNextPhoto, 500 + Math.random() * 700);
    };
    scheduleNextPhoto();
});

document.querySelectorAll('[data-video-player]').forEach((player) => {
    const launch = player.querySelector('[data-video-launch]');
    const embed = player.querySelector('[data-video-embed]');
    const frame = embed?.querySelector('iframe');
    const poster = player.querySelector('.video-poster');

    if (!launch || !embed || !frame) {
        return;
    }

    launch.addEventListener('click', () => {
        frame.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');

        const source = frame.getAttribute('src');
        if (source) {
            const separator = source.includes('?') ? '&' : '?';
            const autoplaySource = /[?&]autoplay=/.test(source)
                ? source.replace(/([?&])autoplay=[^&]*/i, '$1autoplay=1')
                : `${source}${separator}autoplay=1`;
            frame.setAttribute('src', autoplaySource);
        }
        player.classList.add('is-playing');
        if (poster) {
            poster.hidden = true;
        }
        launch.hidden = true;
        embed.hidden = false;
    });
});

document.querySelectorAll('[data-audio-player]').forEach((player) => {
    const audio = player.querySelector('audio');
    const toggle = player.querySelector('[data-audio-toggle]');
    const seek = player.querySelector('[data-audio-seek]');
    const current = player.querySelector('[data-audio-current]');
    const duration = player.querySelector('[data-audio-duration]');
    const fill = player.querySelector('[data-audio-fill]');
    const thumb = player.querySelector('[data-audio-thumb]');

    if (!audio || !toggle || !seek || !current || !duration || !fill || !thumb) {
        return;
    }

    const updateProgress = () => {
        const progress = audio.duration ? audio.currentTime / audio.duration : 0;
        const percentage = `${Math.min(100, Math.max(0, progress * 100))}%`;
        current.textContent = formatAudioTime(audio.currentTime);
        fill.style.width = percentage;
        thumb.style.left = percentage;
    };

    const updateDuration = () => {
        if (Number.isFinite(audio.duration)) {
            duration.textContent = formatAudioTime(audio.duration);
        }
    };

    const updateToggle = () => {
        const isPlaying = !audio.paused;
        toggle.textContent = isPlaying ? '[PAUSE]' : '[ABSPIELEN]';
        toggle.setAttribute('aria-label', isPlaying ? 'Audio pausieren' : 'Audio abspielen');
    };

    toggle.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch((error) => {
                console.error('Audio konnte nicht abgespielt werden.', error);
                updateToggle();
            });
        } else {
            audio.pause();
        }
    });

    seek.addEventListener('click', (event) => {
        if (!audio.duration) {
            return;
        }

        const bounds = seek.getBoundingClientRect();
        const position = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
        audio.currentTime = position * audio.duration;
    });

    audio.addEventListener('loadedmetadata', () => {
        updateDuration();
        updateProgress();
    });
    audio.addEventListener('durationchange', updateDuration);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('play', updateToggle);
    audio.addEventListener('pause', updateToggle);
    audio.addEventListener('ended', () => {
        updateToggle();
        updateProgress();
    });
});
