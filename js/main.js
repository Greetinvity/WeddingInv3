/* ==========================================================================
   MAIN.JS - ORCHESTRATOR UNDANGAN PERNIKAHAN ISLAMI 3D (WALIMATUL 'URS)
   ========================================================================== */

const STORAGE_ISLAMIC_WISHES = 'wedding_islami_3d_wishes_v1';

document.addEventListener('DOMContentLoaded', () => {
    const cfg = window.ISLAMIC_WEDDING_CONFIG;
    if (!cfg) return;

    document.body.classList.add('is-locked');

    hydrateGuestName();
    hydrateContent(cfg);
    renderCouple(cfg.couple, cfg.showPhotos);
    renderEvents(cfg.events);
    renderEtiquetteAndDressCode(cfg.etiquette, cfg.dressCode);
    renderStories(cfg.stories);
    renderGifts(cfg.gifts);
    initCountdown(cfg.couple.weddingDateISO);
    initSaveToCalendar(cfg);
    initWishesAndRSVP(cfg.rsvp);
    initOpenInvitation();
    initAudioButton();
    initScrollReveal();
    initDockSpy();
});

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function showToast(text) {
    const toast = document.getElementById('toast-msg');
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
}

function copyText(value, msg = 'Berhasil disalin') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(() => showToast(msg)).catch(() => fallbackCopy(value, msg));
    } else {
        fallbackCopy(value, msg);
    }
}

function fallbackCopy(value, msg) {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        showToast(msg);
    } catch {
        showToast('Salin manual: ' + value);
    }
    ta.remove();
}

function hydrateGuestName() {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to') || params.get('kepada');
    const guestEl = document.getElementById('guest-name-display');
    const nameInput = document.getElementById('rsvp-name');

    if (to && to.trim()) {
        const clean = to.trim().replace(/\+/g, ' ');
        if (guestEl) guestEl.textContent = clean;
        if (nameInput) nameInput.value = clean;
    }
}

function hydrateContent(cfg) {
    document.title = `Walimatul 'Urs ${cfg.couple.shortTitle}`;
    document.querySelectorAll('.js-monogram').forEach(el => el.textContent = cfg.couple.monogram);
    document.querySelectorAll('.js-couple-title').forEach(el => el.textContent = cfg.couple.shortTitle);
    document.querySelectorAll('.js-groom-nick').forEach(el => el.textContent = cfg.couple.groom.nickname);
    document.querySelectorAll('.js-bride-nick').forEach(el => el.textContent = cfg.couple.bride.nickname);
    document.querySelectorAll('.js-date-masehi').forEach(el => el.textContent = cfg.couple.displayDateMasehi);
    document.querySelectorAll('.js-date-hijri').forEach(el => el.textContent = cfg.couple.displayDateHijri);
    document.querySelectorAll('.js-city').forEach(el => el.textContent = cfg.couple.city);
    document.querySelectorAll('.js-hashtag').forEach(el => el.textContent = cfg.couple.hashtag);

    document.getElementById('ayat-arabic').textContent = cfg.ayat.arabic;
    document.getElementById('ayat-translation').textContent = `"${cfg.ayat.translation}"`;
    document.getElementById('ayat-source').textContent = cfg.ayat.source;

    document.getElementById('prayer-arabic').textContent = cfg.prayer.arabic;
    document.getElementById('prayer-translation').textContent = `"${cfg.prayer.translation}"`;
    document.getElementById('prayer-source').textContent = cfg.prayer.source;
}

function renderCouple(couple, showPhotos) {
    const groomEl = document.getElementById('groom-card');
    const brideEl = document.getElementById('bride-card');

    const renderPerson = (p, roleLabel) => `
        <div class="arch-emblem-frame">
            <div class="arch-emblem-inner">
                ${showPhotos
                    ? `<img src="${escapeHTML(p.photo)}" alt="${escapeHTML(p.fullName)}" loading="lazy">`
                    : `<span class="monogram-initial">${escapeHTML(p.initial)}</span><span class="monogram-sub">${escapeHTML(roleLabel)}</span>`
                }
            </div>
        </div>
        <h3 class="person-name">${escapeHTML(p.fullName)}</h3>
        <div class="person-parents-label">${escapeHTML(p.childOrder)}</div>
        <p class="person-parents">${escapeHTML(p.parents)}</p>
        <a class="person-ig" href="${escapeHTML(p.instagramUrl)}" target="_blank" rel="noopener">
            <span>Instagram</span> · <span>${escapeHTML(p.instagram)}</span>
        </a>
    `;

    if (groomEl) groomEl.innerHTML = renderPerson(couple.groom, 'Al-Aris');
    if (brideEl) brideEl.innerHTML = renderPerson(couple.bride, 'Al-Arus');
}

function renderEvents(events) {
    const container = document.getElementById('events-grid');
    if (!container) return;

    container.innerHTML = events.map(ev => `
        <article class="glass-card is-framed event-card reveal">
            <div class="event-index">${escapeHTML(ev.label)}</div>
            <h3 class="event-title">${escapeHTML(ev.title)}</h3>
            <div class="event-masehi">${escapeHTML(ev.dayDate)}</div>
            <div class="event-hijri">${escapeHTML(ev.hijri)}</div>
            <div class="event-time">${escapeHTML(ev.time)}</div>
            <div class="event-venue">${escapeHTML(ev.venue)}</div>
            <p class="event-address">${escapeHTML(ev.address)}</p>
            <p class="event-note">${escapeHTML(ev.note)}</p>
            <a class="btn-outline-gold" href="${escapeHTML(ev.mapsUrl)}" target="_blank" rel="noopener">
                Petunjuk Lokasi
            </a>
        </article>
    `).join('');
}

function renderEtiquetteAndDressCode(etiquette, dc) {
    const listEl = document.getElementById('etiquette-list');
    if (listEl) {
        listEl.innerHTML = etiquette.map(item => `<li>${escapeHTML(item)}</li>`).join('');
    }

    const dcTitle = document.getElementById('dresscode-title');
    const dcSub = document.getElementById('dresscode-subtitle');
    const swatchEl = document.getElementById('dresscode-swatches');

    if (dcTitle) dcTitle.textContent = dc.title;
    if (dcSub) dcSub.textContent = dc.subtitle;
    if (swatchEl) {
        swatchEl.innerHTML = dc.swatches.map(s => `
            <div class="swatch-item">
                <div class="swatch-circle" style="background-color: ${escapeHTML(s.hex)};"></div>
                <span class="swatch-name">${escapeHTML(s.name)}</span>
            </div>
        `).join('');
    }
}

function renderStories(stories) {
    const container = document.getElementById('story-timeline');
    if (!container) return;

    container.innerHTML = stories.map(st => `
        <article class="story-item reveal">
            <div class="story-dot"></div>
            <div class="glass-card story-card">
                <div class="story-meta-row">
                    <span class="story-step-badge">${escapeHTML(st.step)}</span>
                    <span class="story-year">${escapeHTML(st.year)}</span>
                </div>
                <h3 class="story-title">${escapeHTML(st.title)}</h3>
                <p class="story-text">${escapeHTML(st.text)}</p>
            </div>
        </article>
    `).join('');
}

function renderGifts(gifts) {
    const accountsEl = document.getElementById('gift-accounts-grid');
    if (accountsEl) {
        accountsEl.innerHTML = gifts.accounts.map(acc => `
            <div class="glass-card gift-bank-card reveal">
                <div class="gift-bank-name">${escapeHTML(acc.bank)}</div>
                <div class="gift-account-num">${escapeHTML(acc.number)}</div>
                <div class="gift-account-holder">a.n. ${escapeHTML(acc.holder)}</div>
                <button class="btn-outline-gold" type="button" data-copy="${escapeHTML(acc.number)}" data-copy-msg="Nomor rekening ${escapeHTML(acc.bank)} disalin">
                    Salin Rekening
                </button>
            </div>
        `).join('');
    }

    const shipEl = document.getElementById('gift-shipping-card');
    if (shipEl && gifts.shipping) {
        const s = gifts.shipping;
        const fullAddr = `${s.recipient} (${s.phone}) - ${s.address}`;
        shipEl.innerHTML = `
            <div class="gift-bank-name">Kirim Kado Fisik</div>
            <p class="person-parents" style="margin: 8px 0 4px; font-weight: 500; color: var(--emerald-deep);">
                ${escapeHTML(s.recipient)} · ${escapeHTML(s.phone)}
            </p>
            <p class="person-parents" style="max-width: 480px; margin: 0 auto 18px;">
                ${escapeHTML(s.address)}
            </p>
            <button class="btn-outline-gold" type="button" data-copy="${escapeHTML(fullAddr)}" data-copy-msg="Alamat pengiriman disalin">
                Salin Alamat
            </button>
        `;
    }

    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => {
            copyText(btn.getAttribute('data-copy'), btn.getAttribute('data-copy-msg'));
        });
    });
}

function initCountdown(iso) {
    const target = new Date(iso).getTime();
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-minutes');
    const sEl = document.getElementById('cd-seconds');
    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) {
            if (dEl) dEl.textContent = '00';
            if (hEl) hEl.textContent = '00';
            if (mEl) mEl.textContent = '00';
            if (sEl) sEl.textContent = '00';
            return;
        }
        if (dEl) dEl.textContent = pad(Math.floor(diff / 86400000));
        if (hEl) hEl.textContent = pad(Math.floor((diff / 3600000) % 24));
        if (mEl) mEl.textContent = pad(Math.floor((diff / 60000) % 60));
        if (sEl) sEl.textContent = pad(Math.floor((diff / 1000) % 60));
    };

    tick();
    setInterval(tick, 1000);
}

function initSaveToCalendar(cfg) {
    const btn = document.getElementById('btn-save-calendar');
    if (!btn) return;
    const start = new Date(cfg.couple.weddingDateISO);
    const end = new Date(start.getTime() + 5.5 * 3600000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const title = encodeURIComponent(`Walimatul 'Urs ${cfg.couple.shortTitle}`);
    const details = encodeURIComponent(`Akad Nikah & Walimatul 'Urs ${cfg.couple.groom.fullName} & ${cfg.couple.bride.fullName}.`);
    const loc = encodeURIComponent(`${cfg.events[0].venue}, ${cfg.events[0].address}`);
    btn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${loc}`;
}

function loadWishes(fallback) {
    try {
        const raw = localStorage.getItem(STORAGE_ISLAMIC_WISHES);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length) return parsed;
        }
    } catch {}
    return fallback;
}

function renderWishes(list) {
    const wall = document.getElementById('wishes-wall');
    if (!wall) return;
    wall.innerHTML = list.map(w => `
        <div class="wish-entry">
            <div class="wish-entry-head">
                <span class="wish-name">${escapeHTML(w.name)}</span>
                <span class="wish-status-pill ${w.attendance === 'Belum Dapat Hadir' ? 'is-absent' : ''}">
                    ${escapeHTML(w.attendance)}
                </span>
            </div>
            <p class="wish-message">${escapeHTML(w.message)}</p>
            <div class="wish-time">${escapeHTML(w.time || 'Baru saja')}</div>
        </div>
    `).join('');
}

function initWishesAndRSVP(rsvpCfg) {
    let wishes = loadWishes(rsvpCfg.initialWishes);
    renderWishes(wishes);

    const form = document.getElementById('rsvp-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('rsvp-name').value.trim();
        const attendance = document.getElementById('rsvp-attendance').value;
        const message = document.getElementById('rsvp-message').value.trim();
        if (!name || !message) {
            showToast('Mohon lengkapi nama dan doa restu');
            return;
        }

        wishes = [{ name, attendance, message, time: 'Baru saja' }, ...wishes];
        try {
            localStorage.setItem(STORAGE_ISLAMIC_WISHES, JSON.stringify(wishes));
        } catch {}
        renderWishes(wishes);
        form.reset();
        showToast('Jazakumullahu khairan atas doa dan konfirmasinya');
    });

    const waBtn = document.getElementById('btn-rsvp-wa');
    if (waBtn) {
        waBtn.addEventListener('click', () => {
            const name = document.getElementById('rsvp-name').value.trim() || 'Tamu Undangan';
            const attendance = document.getElementById('rsvp-attendance').value;
            const message = document.getElementById('rsvp-message').value.trim();
            const text = `Assalamu'alaikum, saya ${name}. Konfirmasi kehadiran: ${attendance}.${message ? '\nDoa: ' + message : ''}`;
            window.open(`https://wa.me/${rsvpCfg.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        });
    }
}

function initOpenInvitation() {
    const openBtn = document.getElementById('btn-open-invitation');
    const cover = document.getElementById('cover-overlay');
    const audioBtn = document.getElementById('audio-toggle-btn');
    const dock = document.getElementById('floating-dock');

    if (!openBtn || !cover) return;
    openBtn.addEventListener('click', () => {
        cover.classList.add('is-hidden');
        document.body.classList.remove('is-locked');
        if (audioBtn) audioBtn.classList.add('is-visible');
        if (dock) dock.classList.add('is-visible');
        if (window.islamicWedding3D) window.islamicWedding3D.unlockScene();
        if (window.islamicAudio) window.islamicAudio.start();
    });
}

function initAudioButton() {
    const btn = document.getElementById('audio-toggle-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
        if (window.islamicAudio) window.islamicAudio.toggle();
    });
}

function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('is-inview'));
        return;
    }
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-inview');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });
    els.forEach(el => obs.observe(el));
}

function initDockSpy() {
    const links = document.querySelectorAll('#floating-dock a');
    const secs = Array.from(links).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    window.addEventListener('scroll', () => {
        const y = window.scrollY + window.innerHeight * 0.4;
        let current = secs[0] ? secs[0].id : '';
        secs.forEach(sec => {
            if (sec.offsetTop <= y) current = sec.id;
        });
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
    }, { passive: true });
}
