function showToast(message: string) {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('.reveal');
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
  );
  items.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
    observer.observe(item);
  });
}

function initPointerTrail() {
  const canvas = document.querySelector<HTMLCanvasElement>('.pointer-trail');
  if (!canvas || window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const context = canvas.getContext('2d');
  if (!context) return;

  const points: { x: number; y: number; age: number }[] = [];
  const pointer = { x: -100, y: -100 };
  const draw = { x: -100, y: -100 };
  let seen = false;
  let frame = 0;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!seen) {
      draw.x = pointer.x;
      draw.y = pointer.y;
      seen = true;
    }
  });

  const tick = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (seen) {
      draw.x += (pointer.x - draw.x) * 0.5;
      draw.y += (pointer.y - draw.y) * 0.5;
      points.push({ x: draw.x, y: draw.y, age: 0 });
    }
    for (const point of points) point.age += 1;
    while (points.length && points[0].age >= 40) points.shift();

    if (points.length > 2) {
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.lineWidth = 2.5;
      for (let index = 1; index < points.length - 1; index += 1) {
        const previous = points[index - 1];
        const current = points[index];
        const next = points[index + 1];
        context.beginPath();
        context.moveTo((previous.x + current.x) / 2, (previous.y + current.y) / 2);
        context.quadraticCurveTo(current.x, current.y, (current.x + next.x) / 2, (current.y + next.y) / 2);
        const hue = (Date.now() / 3 + index * 3) % 360;
        const alpha = Math.max(0, 1 - current.age / 40);
        context.strokeStyle = `hsla(${hue}, 100%, 65%, ${alpha})`;
        context.stroke();
      }
    }
    frame = requestAnimationFrame(tick);
  };
  tick();

  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
}

function animationDuration(animation: Animation) {
  const value = animation.effect?.getComputedTiming().duration;
  return typeof value === 'number' && value > 0 ? value : 38_000;
}

function wrapTime(time: number, duration: number) {
  const remainder = time % duration;
  return remainder < 0 ? remainder + duration : remainder;
}

function initProjectReel() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((reel) => {
    const track = reel.querySelector<HTMLElement>('.project-reel__track');
    if (!track) return;

    let pointerId = -1;
    let startX = 0;
    let startTime = 0;
    let moved = false;
    let animation: Animation | null = null;

    const finish = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      pointerId = -1;
      animation?.play();
      animation = null;
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      if (!moved) return;
      const blockClick = (click: Event) => {
        click.preventDefault();
        click.stopPropagation();
        reel.removeEventListener('click', blockClick, true);
      };
      reel.addEventListener('click', blockClick, true);
      window.setTimeout(() => reel.removeEventListener('click', blockClick, true), 400);
    };

    const drag = (event: PointerEvent) => {
      if (event.pointerId !== pointerId || !animation) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 8) moved = true;
      const distance = track.getBoundingClientRect().width / 2;
      if (!distance) return;
      const duration = animationDuration(animation);
      animation.currentTime = wrapTime(startTime - (dx / distance) * duration, duration);
    };

    reel.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' || pointerId !== -1) return;
      animation = track.getAnimations()[0] ?? null;
      if (!animation) return;
      animation.pause();
      pointerId = event.pointerId;
      startX = event.clientX;
      startTime = Number(animation.currentTime) || 0;
      moved = false;
      window.addEventListener('pointermove', drag);
      window.addEventListener('pointerup', finish);
      window.addEventListener('pointercancel', finish);
    });
  });
}

function initCursor() {
  const cursor = document.querySelector<HTMLElement>('.cursor-follower');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let cx = x;
  let cy = y;

  window.addEventListener('mousemove', (event) => {
    x = event.clientX;
    y = event.clientY;
  });

  const tick = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(tick);
  };
  tick();

  document.querySelectorAll('a, button, [data-magnetic], .project-card').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
  });
}

function initMagnetic() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (event) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

function initTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 8;
      const rotateX = (0.5 - py) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initDrawer() {
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  const openBtn = document.querySelector<HTMLElement>('[data-drawer-open]');
  const closeBtn = document.querySelector<HTMLElement>('[data-drawer-close]');
  if (!drawer || !openBtn) return;

  const setOpen = (open: boolean) => {
    drawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    openBtn.setAttribute('aria-expanded', String(open));
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  drawer.querySelector('[data-drawer-backdrop]')?.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

function initFilters() {
  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-category]');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const value = tab.dataset.filter || 'All';
      tabs.forEach((item) => item.classList.toggle('is-active', item === tab));
      cards.forEach((card) => {
        const match = value === 'All' || card.dataset.category === value;
        card.classList.add('is-filtering');
        window.setTimeout(() => {
          card.classList.toggle('is-hidden', !match);
          card.classList.remove('is-filtering');
        }, 180);
      });
    });
  });
}

function initAccordion() {
  document.querySelectorAll<HTMLElement>('[data-accordion] .accordion-item').forEach((item, index) => {
    const button = item.querySelector('button');
    if (index === 0) item.classList.add('is-open');
    button?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      item.parentElement?.querySelectorAll('.accordion-item').forEach((other) => other.classList.remove('is-open'));
      if (!open) item.classList.add('is-open');
    });
  });
}

function initLightbox() {
  const root = document.querySelector<HTMLElement>('[data-lightbox]');
  if (!root) return;
  const image = root.querySelector('img');
  const caption = root.querySelector('[data-lightbox-caption]');
  const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox-src]'));
  let index = 0;

  const render = () => {
    const trigger = triggers[index];
    if (!trigger || !image) return;
    image.src = trigger.dataset.lightboxSrc || '';
    image.alt = trigger.dataset.lightboxAlt || '';
    if (caption) caption.textContent = trigger.dataset.lightboxCaption || '';
  };

  const open = (nextIndex: number) => {
    index = nextIndex;
    render();
    root.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    root.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  triggers.forEach((trigger, triggerIndex) => {
    trigger.addEventListener('click', () => open(triggerIndex));
  });

  root.querySelector('[data-lightbox-close]')?.addEventListener('click', close);
  root.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => {
    index = (index - 1 + triggers.length) % triggers.length;
    render();
  });
  root.querySelector('[data-lightbox-next]')?.addEventListener('click', () => {
    index = (index + 1) % triggers.length;
    render();
  });
  root.addEventListener('click', (event) => {
    if (event.target === root) close();
  });
  window.addEventListener('keydown', (event) => {
    if (!root.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') {
      index = (index - 1 + triggers.length) % triggers.length;
      render();
    }
    if (event.key === 'ArrowRight') {
      index = (index + 1) % triggers.length;
      render();
    }
  });
}

function initCopyEmail() {
  document.querySelectorAll<HTMLElement>('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail || '';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied');
      } catch {
        showToast(email);
      }
    });
  });
}

function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (String(data.get('company') || '')) return;

    const accessKey = form.dataset.accessKey || '';
    const email = form.dataset.email || '';
    const name = String(data.get('name') || '');
    const from = String(data.get('email') || '');
    const service = String(data.get('service') || '');
    const message = String(data.get('message') || '');

    if (!accessKey) {
      const subject = encodeURIComponent(`Project inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${from}\nService: ${service}\n\n${message}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      showToast('Opening your email app');
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email: from,
          service,
          message,
          subject: `Portfolio inquiry: ${service}`,
        }),
      });
      const result = await response.json();
      if (result.success) {
        form.reset();
        showToast('Message sent');
      } else {
        showToast('Could not send message');
      }
    } catch {
      showToast('Could not send message');
    }
  });
}

document.documentElement.classList.add('js');
initReveal();
initProjectReel();
initPointerTrail();
initCursor();
initMagnetic();
initTilt();
initDrawer();
initFilters();
initAccordion();
initLightbox();
initCopyEmail();
initContactForm();
