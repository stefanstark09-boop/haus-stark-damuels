/* ==========================================================================
   Haus Stark - Damüls (Vorarlberg)
   Interaktive Steuerung: Saison-Wechsel, Glas-Header, Scroll-Übergänge,
   Zimmer-Karussells, Fullscreen-Lightbox, Akkordeon & Anfrageformular
   ========================================================================== */

(function () {
    'use strict';

    const isEn = (document.documentElement.lang || 'de').toLowerCase().startsWith('en');
    const assetPrefix = (document.body && document.body.dataset.assetPrefix) || '';

    const UI = isEn
        ? {
              heroVideoPlay: 'Play video',
              heroVideoPause: 'Pause video',
              welcomeVideoPlay: 'Play video',
              welcomeVideoPause: 'Pause video',
              menuOpen: 'Open menu',
              menuClose: 'Close menu',
              lightboxFallbackAlt: 'Haus Stark gallery',
              detailsShow: 'Details & Prices',
              detailsHide: 'Hide details',
              errNameEmail: 'Please enter your name and a valid email address.',
              errDates: 'The departure date must be after the arrival date.',
              errConsent: 'Please confirm that you have read the privacy policy.',
              successMessage: (name, chosenRoom) => {
                  const roomNote = chosenRoom ? ` for ${chosenRoom}` : '';
                  return `Thank you, ${name}. Your non-binding inquiry${roomNote} has been checked in draft mode. For live operation, the form will be connected to your mail server.`;
              }
          }
        : {
              heroVideoPlay: 'Video abspielen',
              heroVideoPause: 'Video pausieren',
              welcomeVideoPlay: 'Video abspielen',
              welcomeVideoPause: 'Video pausieren',
              menuOpen: 'Menü öffnen',
              menuClose: 'Menü schließen',
              lightboxFallbackAlt: 'Haus Stark Galerie',
              detailsShow: 'Details & Preise',
              detailsHide: 'Details ausblenden',
              errNameEmail: 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an.',
              errDates: 'Das Abreisedatum muss nach dem Anreisedatum liegen.',
              errConsent: 'Bitte bestätigen Sie den Hinweis zur Datenschutzerklärung.',
              successMessage: (name, chosenRoom) => {
                  const roomNote = chosenRoom ? ` für ${chosenRoom}` : '';
                  return `Vielen Dank, ${name}. Ihre unverbindliche Anfrage${roomNote} wurde im Entwurfsmodus geprüft. Für den Live-Betrieb wird das Formular an Ihren Mailserver angebunden.`;
              }
          };

    // ===== SAISON-KONFIGURATION (ZEIGT AUTOMATISCH NUR DIE AKTUELLE SAISON) =====
    const SEASON_CONFIG = isEn
        ? {
              winter: {
                  bodyClass: 'season-winter',
                  heroLocation: 'Winter season · Damüls, 1,430 m',
                  heroTxt: 'Quiet holiday home at the edge of the forest in Bregenzerwald. Right by the snow, in the heart of the snowiest village in the Alps.',
                  label: 'Currently: Winter season',
                  title: 'Winter in Damüls',
                  lead: 'Damüls is among the snowiest villages in the Alps. In the Damüls-Mellau ski area, wide pistes, family-friendly slopes, and quiet winter trails await.',
                  image: `${assetPrefix}images/damuels-skitag-editorial.jpg`,
                  alt: 'Family on skis in deep snow in Damüls overlooking snow-covered mountains',
                  caption: 'Photographed on site in Damüls in winter',
                  lightboxCaption: 'Winter in Damüls: Straight onto the skis',
                  activities: [
                      'Skiing and snowboarding in the Damüls-Mellau ski area',
                      'Cross-country skiing on groomed high-altitude trails',
                      'Winter hiking and snowshoe tours',
                      'Tobogganing on the floodlit natural toboggan run'
                  ]
              },
              fruehling: {
                  bodyClass: 'season-spring',
                  heroLocation: 'Spring · Damüls, 1,430 m',
                  heroTxt: 'Quiet holiday home at the edge of the forest in Bregenzerwald. As the snow recedes, flowering alpine meadows and crisp mountain days awaken.',
                  label: 'Currently: Alpine spring',
                  title: 'Spring in Damüls',
                  lead: 'In spring, Damüls and the Bregenzerwald reveal their calm, fresh side: the first crocuses on the meadows, snow-dusted peaks, and peaceful days in the mountains.',
                  image: `${assetPrefix}images/damuels-saison-fruehling.jpg`,
                  alt: 'Spring alpine meadows with crocuses and snow-capped mountain peaks around Damüls',
                  caption: 'Alpine spring around Damüls in Bregenzerwald',
                  lightboxCaption: 'Spring in Damüls: Flowering meadows and crisp mountain air',
                  activities: [
                      'First spring hikes across flowering alpine meadows',
                      'Crocus blooms and clear views of snow-capped summits',
                      'Relaxed excursions to Bregenzerwald villages and alpine dairies',
                      'Restful days away from peak season at 1,430 meters'
                  ]
              },
              sommer: {
                  bodyClass: 'season-summer',
                  heroLocation: 'Summer season · Damüls, 1,430 m',
                  heroTxt: 'Quiet holiday home at the edge of the forest in Bregenzerwald. Starting point for around 300 km of high-altitude trails and blooming alpine pastures.',
                  label: 'Currently: Summer season',
                  title: 'Summer in Damüls',
                  lead: 'In summer, blooming mountain pastures, clear alpine lakes, and welcoming mountain huts open up all around Damüls in Bregenzerwald.',
                  image: `${assetPrefix}images/damuels-saison-sommer.jpg`,
                  alt: 'Summer alpine meadows with a wooden hut and rugged limestone peaks around Damüls',
                  caption: 'Summer landscape around Damüls in Bregenzerwald',
                  lightboxCaption: 'Summer in Damüls: Alpine meadows and high-altitude trails',
                  activities: [
                      'Hiking along around 300 km of marked trails',
                      'Mountain bike and e-bike routes starting from Damüls',
                      'Traditional alpine pastures and mountain huts along the way',
                      'Cable cars and excursions with the Bregenzerwald Guest Card'
                  ]
              },
              herbst: {
                  bodyClass: 'season-autumn',
                  heroLocation: 'Autumn · Damüls, 1,430 m',
                  heroTxt: 'Quiet holiday home at the edge of the forest in Bregenzerwald. Golden larch forests, crystal-clear views, and unhurried days in the mountains.',
                  label: 'Currently: Autumn',
                  title: 'Autumn in Damüls',
                  lead: 'When the larches turn gold and the air grows crisp and clear, Damüls shows its quiet, unhurried, and flavorful side.',
                  image: `${assetPrefix}images/damuels-saison-herbst.jpg`,
                  alt: 'Golden larch trees along a mountain trail with valley mist and peaks in Damüls',
                  caption: 'Golden mountain autumn around Damüls',
                  lightboxCaption: 'Autumn in Damüls: Golden larches and wide mountain views',
                  activities: [
                      'Panoramic hikes with far-reaching autumn visibility',
                      'Regional cuisine along the Bregenzerwald Cheese Route',
                      'Traditional cattle drives and autumn village festivals',
                      'Peaceful days to unwind at 1,430 meters'
                  ]
              }
          }
        : {
              winter: {
                  bodyClass: 'season-winter',
                  heroLocation: 'Wintersaison · Damüls, 1.430 m',
                  heroTxt: 'Ruhiges Ferienhaus am Waldrand im Bregenzerwald. Direkt am Schnee, mitten im schneereichsten Dorf der Alpen.',
                  label: 'Aktuell: Wintersaison',
                  title: 'Winter in Damüls',
                  lead: 'Damüls zählt zu den schneereichsten Orten der Alpen. Im Skigebiet Damüls-Mellau erwarten Sie weitläufige Abfahrten, familienfreundliche Hänge und ruhige Winterwege.',
                  image: `${assetPrefix}images/damuels-skitag-editorial.jpg`,
                  alt: 'Familie auf Skiern im tiefen Schnee in Damüls mit Blick auf die verschneiten Berge',
                  caption: 'Aufnahme vor Ort in Damüls im Winter',
                  lightboxCaption: 'Winter in Damüls: Direkt auf die Ski',
                  activities: [
                      'Skifahren und Snowboarden im Skigebiet Damüls-Mellau',
                      'Langlaufen auf gepflegten Höhenloipen',
                      'Winterwandern und Schneeschuh-Touren',
                      'Rodeln auf der beleuchteten Naturrodelbahn'
                  ]
              },
              fruehling: {
                  bodyClass: 'season-spring',
                  heroLocation: 'Frühling · Damüls, 1.430 m',
                  heroTxt: 'Ruhiges Ferienhaus am Waldrand im Bregenzerwald. Wenn der Schnee weicht, erwachen blühende Almwiesen und klare Bergtage.',
                  label: 'Aktuell: Bergfrühling',
                  title: 'Frühling in Damüls',
                  lead: 'Im Frühling zeigen sich Damüls und der Bregenzerwald von ihrer stillen, frischen Seite: erste Krokusse auf den Wiesen, schneebedeckte Gipfel und viel Ruhe am Berg.',
                  image: `${assetPrefix}images/damuels-saison-fruehling.jpg`,
                  alt: 'Frühlingshafte Almwiesen mit Krokussen und verschneiten Berggipfeln rund um Damüls',
                  caption: 'Bergfrühling rund um Damüls im Bregenzerwald',
                  lightboxCaption: 'Frühling in Damüls: Blühende Wiesen und klare Bergluft',
                  activities: [
                      'Erste Frühlingswanderungen durch blühende Almwiesen',
                      'Krokusblüte und klare Aussichten auf noch verschneite Gipfel',
                      'Ruhige Ausflüge in die Dörfer und Sennereien im Bregenzerwald',
                      'Erholsame Tage abseits der Hauptsaison auf 1.430 Metern'
                  ]
              },
              sommer: {
                  bodyClass: 'season-summer',
                  heroLocation: 'Sommersaison · Damüls, 1.430 m',
                  heroTxt: 'Ruhiges Ferienhaus am Waldrand im Bregenzerwald. Ausgangspunkt für rund 300 km Höhenwege und blühende Alpen.',
                  label: 'Aktuell: Sommersaison',
                  title: 'Sommer in Damüls',
                  lead: 'Im Sommer erschließen sich rund um Damüls blühende Alpwiesen, klare Bergseen und bewirtschaftete Hütten im Bregenzerwald.',
                  image: `${assetPrefix}images/damuels-saison-sommer.jpg`,
                  alt: 'Sommerliche Alpwiesen mit Holzhütte und schroffen Kalkgipfeln rund um Damüls',
                  caption: 'Sommerlandschaft rund um Damüls im Bregenzerwald',
                  lightboxCaption: 'Sommer in Damüls: Alpwiesen und Höhenwege',
                  activities: [
                      'Wandern auf rund 300 km markierten Wegen',
                      'Mountainbike- und E-Bike-Routen ab Damüls',
                      'Einkehr auf traditionellen Alpen und Berghütten',
                      'Bergbahnen und Ausflüge mit der Bregenzerwald Gäste-Card'
                  ]
              },
              herbst: {
                  bodyClass: 'season-autumn',
                  heroLocation: 'Herbstzeit · Damüls, 1.430 m',
                  heroTxt: 'Ruhiges Ferienhaus am Waldrand im Bregenzerwald. Goldene Lärchenwälder, klare Fernsicht und ruhige Tage am Berg.',
                  label: 'Aktuell: Herbstzeit',
                  title: 'Herbst in Damüls',
                  lead: 'Wenn sich die Lärchen färben und die Luft besonders klar wird, zeigt sich Damüls von seiner ruhigen, genussvollen Seite.',
                  image: `${assetPrefix}images/damuels-saison-herbst.jpg`,
                  alt: 'Goldene Lärchen entlang eines Bergwegs mit Talnebel und Gipfeln in Damüls',
                  caption: 'Goldener Berg-Herbst rund um Damüls',
                  lightboxCaption: 'Herbst in Damüls: Goldene Lärchen und Fernsicht',
                  activities: [
                      'Panoramawanderungen bei weiter Herbstfernsicht',
                      'Regionale Küche entlang der Käsestraße Bregenzerwald',
                      'Traditionelle Alpfahrt und herbstliche Dorffeste',
                      'Ruhige Tage zum Abschalten auf 1.430 Metern'
                  ]
              }
          };

    const SEASON_ALIASES = {
        winter: 'winter',
        fruehling: 'fruehling',
        'frühling': 'fruehling',
        spring: 'fruehling',
        sommer: 'sommer',
        summer: 'sommer',
        herbst: 'herbst',
        autumn: 'herbst'
    };

    function detectInitialSeason() {
        const params = new URLSearchParams(window.location.search);
        const querySeason = params.get('season');
        if (querySeason && SEASON_ALIASES[querySeason.toLowerCase()]) {
            return SEASON_ALIASES[querySeason.toLowerCase()];
        }

        const month = new Date().getMonth() + 1;
        if (month === 11 || month === 12 || month <= 3) return 'winter';
        if (month === 4 || month === 5) return 'fruehling';
        if (month >= 6 && month <= 8) return 'sommer';
        return 'herbst';
    }

    function setTextIfExists(id, value) {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    }

    function applySeason(seasonKey) {
        const key = SEASON_CONFIG[seasonKey] ? seasonKey : 'winter';
        const cfg = SEASON_CONFIG[key];

        document.body.classList.remove('season-winter', 'season-spring', 'season-summer', 'season-autumn');
        document.body.classList.add(cfg.bodyClass);

        setTextIfExists('heroLocation', cfg.heroLocation);
        setTextIfExists('heroText', cfg.heroTxt);
        setTextIfExists('seasonLabel', cfg.label);
        setTextIfExists('seasonTitle', cfg.title);
        setTextIfExists('seasonLead', cfg.lead);
        setTextIfExists('seasonCaption', cfg.caption);

        const seasonImg = document.getElementById('seasonImage');
        const seasonTrigger = document.getElementById('seasonImageTrigger');
        if (seasonImg) {
            seasonImg.src = cfg.image;
            seasonImg.alt = cfg.alt;
        }
        if (seasonTrigger) {
            seasonTrigger.dataset.singleLightbox = cfg.image;
            seasonTrigger.dataset.caption = cfg.lightboxCaption;
        }

        const list = document.getElementById('seasonActivities');
        if (list && Array.isArray(cfg.activities)) {
            list.innerHTML = '';
            cfg.activities.forEach((itemText) => {
                const li = document.createElement('li');
                li.textContent = itemText;
                list.appendChild(li);
            });
        }
    }

    // ===== HERO DROHNENVIDEO (RESPONSIV DESKTOP/MOBILE) & KAMERAFAHRT =====
    function initHeroMotion() {
        const hero = document.getElementById('home');
        const toggleBtn = document.getElementById('heroMotionToggle');
        const video = document.getElementById('heroVideo');
        if (!hero) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const saveData = Boolean(navigator.connection && navigator.connection.saveData);
        const mobileQuery = window.matchMedia('(max-width: 768px) and (orientation: portrait), (max-width: 600px)');
        const isWinter = () => document.body.classList.contains('season-winter');
        let videoActive = false;
        let currentSrc = '';
        let heroInView = true;

        function updateToggleLabel(isPaused) {
            if (!toggleBtn) return;
            const showToggle = videoActive && isWinter();
            toggleBtn.hidden = !showToggle;
            const label = isPaused ? UI.heroVideoPlay : UI.heroVideoPause;
            toggleBtn.textContent = label;
            toggleBtn.setAttribute('aria-pressed', String(isPaused));
            toggleBtn.setAttribute('aria-label', label);
        }

        function applyResponsiveVideoSource() {
            if (!video) return;
            const useMobile = mobileQuery.matches;
            const targetPoster = useMobile ? video.dataset.posterMobile : video.dataset.posterDesktop;
            const targetSrc = useMobile ? video.dataset.srcMobile : video.dataset.srcDesktop;

            if (targetPoster) {
                video.poster = targetPoster;
            }

            // Im Datensparmodus, bei reduzierter Bewegung oder außerhalb des Winters kein Video laden
            if (reducedMotion || saveData || !targetSrc || !isWinter()) {
                videoActive = false;
                video.classList.remove('is-ready');
                video.pause();
                updateToggleLabel(hero.classList.contains('is-paused'));
                return;
            }

            if (currentSrc === targetSrc) return;
            currentSrc = targetSrc;
            videoActive = false;
            video.classList.remove('is-ready');

            const onReady = () => {
                videoActive = true;
                video.classList.add('is-ready');
                if (isWinter() && !hero.classList.contains('is-paused') && heroInView) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
                updateToggleLabel(hero.classList.contains('is-paused'));
            };

            video.addEventListener('canplay', onReady, { once: true });
            video.src = targetSrc;
            video.load();
        }

        if (video) {
            applyResponsiveVideoSource();

            if (typeof mobileQuery.addEventListener === 'function') {
                mobileQuery.addEventListener('change', applyResponsiveVideoSource);
            } else if (typeof mobileQuery.addListener === 'function') {
                mobileQuery.addListener(applyResponsiveVideoSource);
            }

            // Pausiert das Hero-Video automatisch, wenn es aus dem Sichtbereich gescrollt wird (spart Akku & GPU)
            if ('IntersectionObserver' in window) {
                const heroObserver = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            heroInView = entry.isIntersecting;
                            if (!videoActive || !isWinter() || hero.classList.contains('is-paused')) return;
                            if (heroInView) {
                                video.play().catch(() => {});
                            } else {
                                video.pause();
                            }
                        });
                    },
                    { threshold: 0.05 }
                );
                heroObserver.observe(hero);
            }
        }

        if (!toggleBtn) return;
        updateToggleLabel(false);

        toggleBtn.addEventListener('click', () => {
            const isPaused = hero.classList.toggle('is-paused');
            updateToggleLabel(isPaused);

            if (video && videoActive && isWinter()) {
                if (isPaused) {
                    video.pause();
                } else {
                    video.play().catch(() => {});
                }
            }
        });
    }

    // ===== WILLKOMMEN-RODELVIDEO (STARTET IM SICHTBEREICH, TONLOS) =====
    function initWelcomeVideo() {
        const video = document.getElementById('welcomeVideo');
        const toggleBtn = document.getElementById('welcomeVideoToggle');
        if (!video) return;

        const wrap = video.closest('.media-video-wrap');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let userPaused = reducedMotion;

        function syncState(paused) {
            if (wrap) wrap.classList.toggle('is-paused', paused);
            if (toggleBtn) {
                toggleBtn.setAttribute('aria-pressed', String(paused));
                toggleBtn.setAttribute('aria-label', paused ? UI.welcomeVideoPlay : UI.welcomeVideoPause);
                toggleBtn.textContent = paused ? '▶' : '❚❚';
            }
        }

        if (reducedMotion) {
            video.pause();
            syncState(true);
        } else {
            syncState(false);
        }

        function togglePlayback() {
            if (video.paused) {
                userPaused = false;
                video.play().catch(() => {});
                syncState(false);
            } else {
                userPaused = true;
                video.pause();
                syncState(true);
            }
        }

        video.addEventListener('click', togglePlayback);
        if (toggleBtn) {
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                togglePlayback();
            });
        }

        if (!reducedMotion && 'IntersectionObserver' in window) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (userPaused) return;
                        if (entry.isIntersecting) {
                            video.play().catch(() => {});
                            syncState(false);
                        } else {
                            video.pause();
                        }
                    });
                },
                { threshold: 0.25 }
            );
            observer.observe(video);
        }
    }

    // ===== SCHWEBENDER HEADER (TRANSPARENT ÜBER HERO, MILCHIG BEIM SCROLLEN) =====
    function initFloatingHeader() {
        const header = document.getElementById('siteHeader');
        if (!header) return;

        const hero = document.querySelector('.hero');
        if (!hero) {
            // Unterseiten ohne dunkles Hero-Foto starten direkt im milchigen Zustand
            header.classList.add('is-scrolled');
            return;
        }

        if (!('IntersectionObserver' in window)) {
            header.classList.add('is-scrolled');
            return;
        }

        const sentinel = document.createElement('div');
        sentinel.setAttribute('aria-hidden', 'true');
        sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:48px;pointer-events:none;';
        hero.prepend(sentinel);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    header.classList.toggle('is-scrolled', !entry.isIntersecting);
                });
            },
            { threshold: 0 }
        );

        observer.observe(sentinel);
    }

    // ===== ANIMIERTER SCROLL-FORTSCHRITT & VERTIKALE ABSCHNITTSLEISTE =====
    function initScrollIndicators() {
        const progressBar = document.getElementById('scrollProgressBar');
        const rail = document.getElementById('scrollRail');

        // Fallback für Browser ohne natives CSS animation-timeline: scroll()
        const supportsNativeTimeline =
            typeof CSS !== 'undefined' &&
            typeof CSS.supports === 'function' &&
            CSS.supports('animation-timeline', 'scroll()');

        if (progressBar && !supportsNativeTimeline) {
            let ticking = false;
            const updateProgress = () => {
                const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
                progressBar.style.setProperty('--scroll-progress', ratio.toFixed(4));
                ticking = false;
            };
            const onScroll = () => {
                if (!ticking) {
                    window.requestAnimationFrame(updateProgress);
                    ticking = true;
                }
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onScroll, { passive: true });
            updateProgress();
        }

        if (!rail || !('IntersectionObserver' in window)) return;

        const items = Array.from(rail.querySelectorAll('.scroll-rail-item'));
        const sectionIds = items.map((item) => item.dataset.section).filter(Boolean);
        const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
        if (!sections.length) return;

        function setActiveSection(id) {
            items.forEach((item) => {
                const active = item.dataset.section === id;
                item.classList.toggle('is-active', active);
                if (active) {
                    item.setAttribute('aria-current', 'true');
                } else {
                    item.removeAttribute('aria-current');
                }
            });
            rail.classList.toggle('is-on-hero', id === 'home');
        }

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length) {
                    setActiveSection(visible[0].target.id);
                }
            },
            {
                rootMargin: '-30% 0px -45% 0px',
                threshold: [0, 0.25, 0.5, 0.75]
            }
        );

        sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // ===== WEICHE SCROLL-ÜBERGÄNGE (INTERSECTION OBSERVER) =====
    function initScrollReveals() {
        const revealEls = document.querySelectorAll('.reveal');
        if (!revealEls.length) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || !('IntersectionObserver' in window)) {
            revealEls.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        revealEls.forEach((el) => observer.observe(el));
    }

    // ===== NAVIGATION / MOBILES MENÜ =====
    function initNavigation() {
        const header = document.getElementById('siteHeader');
        const burgerBtn = document.getElementById('burgerBtn');
        const navLinks = document.getElementById('navLinks');
        if (!burgerBtn || !navLinks) return;

        function setMenuOpen(isOpen) {
            navLinks.classList.toggle('active', isOpen);
            if (header) header.classList.toggle('is-menu-open', isOpen);
            burgerBtn.setAttribute('aria-expanded', String(isOpen));
            burgerBtn.setAttribute('aria-label', isOpen ? UI.menuClose : UI.menuOpen);
            burgerBtn.textContent = isOpen ? '✕' : '☰';
        }

        burgerBtn.addEventListener('click', () => {
            setMenuOpen(!navLinks.classList.contains('active'));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                setMenuOpen(false);
            }
        });
    }

    // ===== ZIMMER-KARUSSELL =====
    const carouselState = {};

    function getCarouselSlides(roomId) {
        const carousel = document.getElementById('carousel-' + roomId);
        return carousel ? Array.from(carousel.querySelectorAll('.carousel-slide')) : [];
    }

    function updateCarousel(roomId) {
        const carousel = document.getElementById('carousel-' + roomId);
        const track = document.getElementById('track-' + roomId);
        if (!carousel || !track) return;

        const currentIdx = carouselState[roomId] || 0;
        track.style.transform = `translateX(-${currentIdx * 100}%)`;

        carousel.querySelectorAll('.indicator').forEach((ind, idx) => {
            ind.classList.toggle('active', idx === currentIdx);
        });
    }

    function moveCarousel(roomId, dir) {
        const slides = getCarouselSlides(roomId);
        if (!slides.length) return;
        const current = carouselState[roomId] || 0;
        carouselState[roomId] = (current + dir + slides.length) % slides.length;
        updateCarousel(roomId);
    }

    function goToSlide(roomId, index) {
        const slides = getCarouselSlides(roomId);
        if (!slides.length) return;
        const safeIndex = Math.max(0, Math.min(index, slides.length - 1));
        carouselState[roomId] = safeIndex;
        updateCarousel(roomId);
    }

    function initCarousels(openGalleryLightbox) {
        document.querySelectorAll('[data-carousel]').forEach((carousel) => {
            const roomId = carousel.dataset.carousel;
            carouselState[roomId] = 0;

            let touchStartX = 0;
            carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].clientX;
            }, { passive: true });

            carousel.addEventListener('touchend', (e) => {
                const deltaX = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 45) {
                    moveCarousel(roomId, deltaX < 0 ? 1 : -1);
                }
            }, { passive: true });

            carousel.querySelectorAll('.carousel-slide').forEach((slide, idx) => {
                slide.addEventListener('click', () => {
                    openGalleryLightbox(roomId, idx);
                });
            });
        });

        document.querySelectorAll('[data-carousel-move]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const roomId = btn.dataset.carouselMove;
                const dir = Number(btn.dataset.dir || 1);
                moveCarousel(roomId, dir);
            });
        });

        document.querySelectorAll('[data-carousel-goto]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const roomId = btn.dataset.carouselGoto;
                const index = Number(btn.dataset.index || 0);
                goToSlide(roomId, index);
            });
        });

        document.querySelectorAll('[data-lightbox-room]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const roomId = btn.dataset.lightboxRoom;
                const activeIndex = carouselState[roomId] || 0;
                openGalleryLightbox(roomId, activeIndex);
            });
        });
    }

    // ===== FULLSCREEN-LIGHTBOX =====
    function initLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxCounter = document.getElementById('lightboxCounter');
        const btnClose = document.getElementById('lightboxClose');
        const btnPrev = document.getElementById('lightboxPrev');
        const btnNext = document.getElementById('lightboxNext');

        if (!lightbox || !lightboxImg) {
            return { openGallery: () => {}, openSingle: () => {} };
        }

        let items = [];
        let currentIndex = 0;
        let lastFocusedElement = null;

        function renderLightbox() {
            if (!items.length) return;
            const item = items[currentIndex];
            lightboxImg.src = item.src;
            lightboxImg.alt = item.caption || UI.lightboxFallbackAlt;
            lightboxImg.classList.toggle('is-graded', Boolean(item.graded));
            lightboxCaption.textContent = item.caption || '';

            const hasMultiple = items.length > 1;
            btnPrev.classList.toggle('is-hidden', !hasMultiple);
            btnNext.classList.toggle('is-hidden', !hasMultiple);
            lightboxCounter.textContent = hasMultiple ? `${currentIndex + 1} / ${items.length}` : '';
        }

        function showLightbox(newItems, startIdx) {
            if (!newItems.length) return;
            lastFocusedElement = document.activeElement;
            items = newItems;
            currentIndex = startIdx || 0;
            renderLightbox();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            btnClose.focus();
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
        }

        function navigateLightbox(dir) {
            if (items.length <= 1) return;
            currentIndex = (currentIndex + dir + items.length) % items.length;
            renderLightbox();
        }

        btnClose.addEventListener('click', closeLightbox);
        btnPrev.addEventListener('click', () => navigateLightbox(-1));
        btnNext.addEventListener('click', () => navigateLightbox(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        let lbTouchStartX = 0;
        lightbox.addEventListener('touchstart', (e) => {
            lbTouchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - lbTouchStartX;
            if (Math.abs(deltaX) > 45) {
                navigateLightbox(deltaX < 0 ? 1 : -1);
            }
        }, { passive: true });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });

        function openGallery(roomId, startIdx) {
            const slides = getCarouselSlides(roomId);
            const galleryItems = slides.map((slide) => ({
                src: slide.dataset.full,
                caption: slide.dataset.caption || '',
                graded: slide.classList.contains('is-graded')
            }));
            showLightbox(galleryItems, startIdx);
        }

        function openSingle(src, caption) {
            showLightbox([{ src, caption }], 0);
        }

        document.querySelectorAll('[data-single-lightbox]').forEach((el) => {
            el.addEventListener('click', () => {
                openSingle(el.dataset.singleLightbox, el.dataset.caption || '');
            });
        });

        return { openGallery, openSingle };
    }

    // ===== ZIMMER-DETAILS (AKKORDEON) & DIREKTANFRAGE =====
    function initRoomDetails() {
        document.querySelectorAll('[data-toggle-details]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const roomId = btn.dataset.toggleDetails;
                const details = document.getElementById('details-' + roomId);
                if (!details) return;

                const isCurrentlyOpen = details.classList.contains('active');

                document.querySelectorAll('.room-details').forEach((panel) => {
                    panel.classList.remove('active');
                });
                document.querySelectorAll('[data-toggle-details]').forEach((otherBtn) => {
                    otherBtn.classList.remove('active');
                    otherBtn.setAttribute('aria-expanded', 'false');
                    const label = otherBtn.querySelector('.expand-btn-text');
                    if (label) label.textContent = UI.detailsShow;
                });

                if (!isCurrentlyOpen) {
                    details.classList.add('active');
                    btn.classList.add('active');
                    btn.setAttribute('aria-expanded', 'true');
                    const label = btn.querySelector('.expand-btn-text');
                    if (label) label.textContent = UI.detailsHide;
                }
            });
        });

        document.querySelectorAll('[data-inquire-room]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const roomName = btn.dataset.inquireRoom;
                const roomSelect = document.getElementById('roomSelect');
                const contactSection = document.getElementById('kontakt');

                if (roomSelect && roomName) {
                    roomSelect.value = roomName;
                }
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    // ===== ANFRAGEFORMULAR =====
    function initInquiryForm() {
        const form = document.getElementById('inquiryForm');
        const feedback = document.getElementById('formFeedback');
        if (!form || !feedback) return;

        const arrivalInput = document.getElementById('arrivalDate');
        const departureInput = document.getElementById('departureDate');

        if (arrivalInput && departureInput) {
            arrivalInput.addEventListener('change', () => {
                if (arrivalInput.value) {
                    departureInput.min = arrivalInput.value;
                }
            });
        }

        function showFeedback(type, message) {
            feedback.className = 'form-feedback is-visible ' + (type === 'success' ? 'is-success' : 'is-error');
            feedback.textContent = message;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = (document.getElementById('guestName')?.value || '').trim();
            const email = (document.getElementById('guestEmail')?.value || '').trim();
            const arrival = arrivalInput?.value || '';
            const departure = departureInput?.value || '';
            const consent = document.getElementById('privacyConsent')?.checked || false;

            if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showFeedback('error', UI.errNameEmail);
                return;
            }

            if (arrival && departure && departure <= arrival) {
                showFeedback('error', UI.errDates);
                return;
            }

            if (!consent) {
                showFeedback('error', UI.errConsent);
                return;
            }

            const chosenRoom = document.getElementById('roomSelect')?.value;

            showFeedback('success', UI.successMessage(name, chosenRoom));
            form.reset();
        });
    }

    // ===== SPRACHUMSCHALTER: SAISON-PARAMETER BEIBEHALTEN =====
    function initLanguageSwitch() {
        const params = new URLSearchParams(window.location.search);
        const seasonParam = params.get('season');
        if (!seasonParam || !SEASON_ALIASES[seasonParam.toLowerCase()]) return;

        document.querySelectorAll('.lang-switch a.lang-link').forEach((link) => {
            const rawHref = link.getAttribute('href');
            if (!rawHref) return;
            try {
                const url = new URL(rawHref, window.location.href);
                if (/(^|\/)(index\.html)?$/.test(url.pathname)) {
                    url.searchParams.set('season', seasonParam);
                    const hash = url.hash || '';
                    const [basePath] = rawHref.split(/[?#]/);
                    link.setAttribute('href', `${basePath}?${url.searchParams.toString()}${hash}`);
                }
            } catch {
                // Ungültige Links unverändert lassen
            }
        });
    }

    // ===== INITIALISIERUNG =====
    document.addEventListener('DOMContentLoaded', () => {
        setTextIfExists('currentYear', String(new Date().getFullYear()));

        const initialSeason = detectInitialSeason();
        applySeason(initialSeason);

        initLanguageSwitch();
        initHeroMotion();
        initWelcomeVideo();
        initFloatingHeader();
        initScrollIndicators();
        initScrollReveals();
        initNavigation();
        const lightbox = initLightbox();
        initCarousels(lightbox.openGallery);
        initRoomDetails();
        initInquiryForm();
    });
})();
