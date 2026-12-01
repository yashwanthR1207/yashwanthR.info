if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// ============================================
// CUSTOM CURSOR (desktop only)
// ============================================
const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

let cursor, cursorDot;

if (!isTouchDevice) {
    cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    cursorDot = document.createElement('div');
    cursorDot.classList.add('custom-cursor-dot');
    document.body.appendChild(cursorDot);

    document.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
        });
    });

    const interactives = document.querySelectorAll('a, button, input, textarea, .id-card.black-edition');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
    });
}


// ============================================
// HOME PAGE — Hero Animation Sequence
// ============================================
const heroGreeting = document.getElementById('hero-greeting');
const heroName = document.getElementById('hero-name');
const heroDivider = document.getElementById('hero-divider');
const heroRoles = document.getElementById('hero-roles');
const heroDesc = document.getElementById('hero-desc');
const heroActions = document.getElementById('hero-actions');
const heroStats = document.getElementById('hero-stats');
const heroStatus = document.getElementById('hero-status');
const heroCoords = document.getElementById('hero-coords');
const scrollIndicator = document.getElementById('scroll-indicator');

if (heroGreeting && heroName) {
    
    // Typewriter with cursor
    const typeWriter = (element, text, speed = 40) => {
        return new Promise(resolve => {
            let i = 0;
            element.innerHTML = '';
            const interval = setInterval(() => {
                if (i < text.length) {
                    element.innerHTML = text.substring(0, i + 1) + '<span class="blink-cursor"></span>';
                    i++;
                } else {
                    clearInterval(interval);
                    element.innerHTML = text + '<span class="blink-cursor"></span>'; // keep cursor after typing
                    resolve();
                }
            }, speed);
        });
    };


    // Animate element in
    const animateIn = (el, delay = 0) => {
        return new Promise(resolve => {
            setTimeout(() => {
                el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                resolve();
            }, delay);
        });
    };

    // Counter animation
    const animateCounter = (el, target, duration = 1200) => {
        const start = 0;
        const startTime = performance.now();
        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(start + (target - start) * eased) + '+';
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    };

    
    // Main sequence
    const runHeroAnimation = async () => {
        // Reveal ID card promptly with drop animation as greeting begins
        const heroImg = document.getElementById('hero-image');
        if (heroImg) {
            heroImg.style.transition = 'opacity 0.55s ease';
            heroImg.style.opacity = '1';
            heroImg.classList.add('is-ready');
        }

        // Step 1: Type greeting
        await new Promise(r => setTimeout(r, 250));
        await typeWriter(heroGreeting, '> System initialized... Hello, I\'m', 28);

        // Step 2: Reveal name with fixed 2-line box height (no vertical shift)
        await new Promise(r => setTimeout(r, 80));
        const nameEl = heroName;
        nameEl.style.transition = 'opacity 0.5s ease';
        nameEl.style.opacity = '1';

        await new Promise(resolve => {
            let text1 = 'YASHWANTH';
            let text2 = 'R.';
            let i = 0;
            nameEl.innerHTML = '<br><span class="accent">&nbsp;</span>';
            const interval = setInterval(() => {
                if (i < text1.length) {
                    nameEl.innerHTML = text1.substring(0, i + 1) + '<br><span class="accent">&nbsp;</span>';
                } else if (i < text1.length + text2.length) {
                    nameEl.innerHTML = text1 + '<br><span class="accent">' + text2.substring(0, i - text1.length + 1) + '</span>';
                } else {
                    clearInterval(interval);
                    resolve();
                }
                i++;
            }, 55);
        });

        // Step 3: Divider scale in
        await new Promise(r => setTimeout(r, 80));
        heroDivider.style.transition = 'opacity 0.45s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1)';
        heroDivider.style.opacity = '1';
        heroDivider.style.transform = 'scaleX(1)';

        // Step 4: Role tags — stagger each tag
        await new Promise(r => setTimeout(r, 80));
        heroRoles.style.transition = 'opacity 0.1s';
        heroRoles.style.opacity = '1';
        heroRoles.style.transform = 'translateY(0)';
        
        // Stagger individual tags
        const tags = heroRoles.querySelectorAll('.role-tag');
        tags.forEach((tag, i) => {
            tag.style.opacity = '0';
            tag.style.transform = 'translateY(10px)';
            setTimeout(() => {
                tag.style.transition = 'opacity 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), background 0.3s, color 0.3s';
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0)';
            }, i * 80);
        });

        // Step 5: Description
        await new Promise(r => setTimeout(r, 150 + tags.length * 80));
        heroDesc.style.transition = 'opacity 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        heroDesc.style.opacity = '1';
        heroDesc.style.transform = 'translateY(0)';

        // Step 6: Action buttons
        await new Promise(r => setTimeout(r, 140));
        heroActions.style.transition = 'opacity 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        heroActions.style.opacity = '1';
        heroActions.style.transform = 'translateY(0)';

        // Step 7: Stats with counters
        await new Promise(r => setTimeout(r, 140));
        heroStats.style.transition = 'opacity 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        heroStats.style.opacity = '1';
        heroStats.style.transform = 'translateY(0)';
        
        // Animate counter values
        const statProjects = document.getElementById('stat-projects');
        const statCerts = document.getElementById('stat-certs');
        const statTech = document.getElementById('stat-tech');
        if (statProjects) animateCounter(statProjects, 10, 1200);
        if (statCerts) setTimeout(() => animateCounter(statCerts, 8, 1000), 150);
        if (statTech) setTimeout(() => animateCounter(statTech, 15, 1100), 300);

        // Step 8: Status bar & decorative elements
        await new Promise(r => setTimeout(r, 200));
        if (heroStatus) {
            heroStatus.style.transition = 'opacity 0.6s ease';
            heroStatus.style.opacity = '1';
        }
        if (heroCoords) {
            heroCoords.style.transition = 'opacity 1s ease';
            heroCoords.style.opacity = '1';
        }
        if (scrollIndicator) {
            scrollIndicator.style.transition = 'opacity 0.8s ease';
            scrollIndicator.style.opacity = '0.5';
        }
    };

    runHeroAnimation();
}


// ============================================
// OLD INDEX PAGE SUPPORT (backward compat)
// ============================================
const sysInit = document.getElementById('sys-init');
const sysHello = document.getElementById('sys-hello');
const sysName = document.getElementById('sys-name');
const sysFades = document.querySelectorAll('.sys-fade');

if (sysInit && sysHello && sysName) {
    const initText = "System initialized...";
    const helloText = "Hello, I'm";
    const nameText = "YASHWANTH R.";
    
    const typeWriterLegacy = (element, text, speed, callback) => {
        let i = 0;
        element.innerHTML = "";
        const interval = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(interval);
                if (callback) callback();
            }
        }, speed);
    };

    setTimeout(() => {
        typeWriterLegacy(sysInit, initText, 50, () => {
            sysInit.innerHTML = initText + '<span class="blink-cursor">_</span>';
            setTimeout(() => {
                sysInit.innerHTML = initText;
                typeWriterLegacy(sysHello, helloText, 50, () => {
                    setTimeout(() => {
                        sysName.style.opacity = 1;
                        const finalHtml = `YASHWANTH <span style="color: var(--accent-color)">R.</span>`;
                        typeWriterLegacy(sysName, nameText, 50, () => {
                            sysName.innerHTML = finalHtml;
                            sysFades.forEach((el, index) => {
                                setTimeout(() => {
                                    el.style.transition = "opacity 0.8s ease";
                                    el.style.opacity = 1;
                                }, index * 150);
                            });
                        });
                    }, 300);
                });
            }, 2000);
        });
    }, 500);
}


// ============================================
// SINGLE PAGE SCROLL & ANIMATION LOGIC
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Keep initial open/reload locked cleanly at top hero ratio
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }

    // 2. Intersection Observer for minimal fade transition per section
    const navSections = document.querySelectorAll('.page-section');
    const revealTargets = document.querySelectorAll('.page-section, .about-section');

    const revealVisibleSections = () => {
        const triggerY = window.innerHeight - 20;
        revealTargets.forEach(sec => {
            if (!sec.classList.contains('is-visible') && sec.getBoundingClientRect().top <= triggerY) {
                sec.classList.add('is-visible');
            }
        });
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.04,
        rootMargin: "0px 0px -30px 0px"
    });

    revealTargets.forEach(section => {
        sectionObserver.observe(section);
    });
    revealVisibleSections();

    // 3. Scroll Spy + Scroll-to-Top (passive for instant scroll response)
    const navLinks = document.querySelectorAll('.nav-links a');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    const onScroll = () => {
        revealVisibleSections();

        let current = '';
        navSections.forEach(section => {
            if (window.pageYOffset >= (section.offsetTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('show', window.pageYOffset > 350);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (scrollTopBtn && cursor) {
        scrollTopBtn.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        scrollTopBtn.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    }

    // 4. Hamburger Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('mobile-open');
            // Prevent body scroll when menu is open
            document.body.style.overflow = navLinksContainer.classList.contains('mobile-open') ? 'hidden' : '';
        });

        // Close menu when a nav link is clicked
        navLinksContainer.addEventListener('click', (e) => {
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('mobile-open');
                document.body.style.overflow = '';
            }
        });
    }

    // 5. ID Card PCB corner LED + Cursor-driven spring tilt & drag motion
    const idCard = document.querySelector('.id-card.black-edition');
    if (idCard) {
        const lanyardStrap = document.querySelector('.lanyard-strap');
        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const STRAP_LEN = 284;
        const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

        let ledTouchTimer = null;
        const lightLed = () => {
            clearTimeout(ledTouchTimer);
            idCard.classList.add('is-touched');
        };
        const dimLed = (delay = 0) => {
            clearTimeout(ledTouchTimer);
            if (delay > 0) {
                ledTouchTimer = setTimeout(() => idCard.classList.remove('is-touched'), delay);
            } else {
                idCard.classList.remove('is-touched');
            }
        };

        const cardAnchor = idCard.parentElement || idCard;
        const axes = ['tx', 'ty', 'rx', 'ry', 'rz'];
        const current = { tx: 0, ty: 0, rx: 0, ry: 0, rz: 0 };
        const velocity = { tx: 0, ty: 0, rx: 0, ry: 0, rz: 0 };
        const target = { tx: 0, ty: 0, rx: 0, ry: 0, rz: 0 };
        let rafId = null;
        let isDragging = false;
        let isHovering = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragOriginTx = 0;
        let dragOriginTy = 0;

        const applyCardTransform = () => {
            idCard.style.transform =
                `translate3d(${current.tx.toFixed(2)}px, ${current.ty.toFixed(2)}px, 0) ` +
                `rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg) rotateZ(${current.rz.toFixed(2)}deg)`;

            if (lanyardStrap) {
                const spanY = Math.max(120, STRAP_LEN + current.ty);
                const angleDeg = -Math.atan2(current.tx, spanY) * (180 / Math.PI);
                const scaleY = clamp(Math.hypot(current.tx, spanY) / STRAP_LEN, 0.85, 1.35);
                lanyardStrap.style.transform =
                    `translateX(-50%) rotate(${angleDeg.toFixed(2)}deg) scaleY(${scaleY.toFixed(4)})`;
            }
        };

        const tickPhysics = () => {
            const stiffness = isDragging ? 0.28 : 0.11;
            const damping = isDragging ? 0.72 : 0.82;
            let moving = false;

            axes.forEach((axis) => {
                velocity[axis] = (velocity[axis] + (target[axis] - current[axis]) * stiffness) * damping;
                current[axis] += velocity[axis];
                if (Math.abs(velocity[axis]) > 0.015 || Math.abs(target[axis] - current[axis]) > 0.05) {
                    moving = true;
                }
            });

            applyCardTransform();

            if (isDragging || isHovering || moving) {
                rafId = requestAnimationFrame(tickPhysics);
            } else {
                axes.forEach((axis) => {
                    current[axis] = 0;
                    velocity[axis] = 0;
                });
                idCard.style.transform = '';
                if (lanyardStrap) lanyardStrap.style.transform = '';
                rafId = null;
            }
        };

        const startPhysics = () => {
            if (!prefersReducedMotion && !rafId) {
                rafId = requestAnimationFrame(tickPhysics);
            }
        };

        const resetTarget = () => {
            axes.forEach((axis) => { target[axis] = 0; });
            startPhysics();
        };

        const updateHoverTarget = (clientX, clientY) => {
            const rect = cardAnchor.getBoundingClientRect();
            const cardRect = idCard.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + idCard.offsetTop + cardRect.height / 2;
            const nx = clamp((clientX - cx) / (cardRect.width / 2), -1, 1);
            const ny = clamp((clientY - cy) / (cardRect.height / 2), -1, 1);

            target.tx = nx * 16;
            target.ty = ny * 8;
            target.rx = -ny * 10;
            target.ry = nx * 15;
            target.rz = -nx * 4;
            startPhysics();
        };

        idCard.addEventListener('dragstart', (e) => e.preventDefault());

        idCard.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'touch' && !isDragging) {
                isHovering = true;
                updateHoverTarget(e.clientX, e.clientY);
            }
        });

        idCard.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'touch' && !isDragging) {
                isHovering = true;
                updateHoverTarget(e.clientX, e.clientY);
            }
        });

        idCard.addEventListener('pointerdown', (e) => {
            lightLed();
            if (prefersReducedMotion || e.pointerType === 'touch') return;
            isDragging = true;
            idCard.classList.add('is-dragging');
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            dragOriginTx = current.tx;
            dragOriginTy = current.ty;
            startPhysics();
        });

        window.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            target.tx = clamp(dragOriginTx + dx, -110, 110);
            target.ty = clamp(dragOriginTy + dy, -35, 70);
            target.rz = clamp(-target.tx * 0.14 - velocity.tx * 0.25, -18, 18);
            target.ry = clamp(target.tx * 0.14, -18, 18);
            target.rx = clamp(-target.ty * 0.16, -12, 12);
        });

        const endDrag = (e) => {
            if (!isDragging && !idCard.classList.contains('is-touched')) return;
            if (isDragging) {
                isDragging = false;
                idCard.classList.remove('is-dragging');
                if (e && e.clientX !== undefined && isHovering) {
                    updateHoverTarget(e.clientX, e.clientY);
                } else {
                    resetTarget();
                }
            }
            if (e) {
                dimLed(e.pointerType === 'touch' ? 900 : 150);
            }
        };

        window.addEventListener('pointerup', endDrag);
        window.addEventListener('pointercancel', endDrag);

        idCard.addEventListener('pointerleave', (e) => {
            if (e.pointerType !== 'touch') {
                isHovering = false;
                dimLed(0);
                if (!isDragging) resetTarget();
            }
        });
    }
});
