function initScrollSpy(): void {
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  if (navLinks.length === 0) return;

  const sectionIds = navLinks
    .map((link) => link.dataset.sectionId)
    .filter((id): id is string => Boolean(id));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length === 0) return;

  const setActiveLink = (activeId: string | null): void => {
    for (const link of navLinks) {
      const isActive = activeId !== null && link.dataset.sectionId === activeId;
      link.dataset.active = isActive ? 'true' : 'false';
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const visibleRatios = new Map<string, number>();

  const updateFromScrollAndVisibility = (): void => {
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (window.scrollY < 100) {
      setActiveLink(null);
      return;
    }

    if (docHeight - scrollBottom < 48) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) {
        setActiveLink(lastSection.id);
        return;
      }
    }

    let bestId: string | null = null;
    let bestRatio = 0;

    for (const section of sections) {
      const ratio = visibleRatios.get(section.id) ?? 0;
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestId = section.id;
      }
    }

    if (bestId !== null) {
      setActiveLink(bestId);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const target = entry.target;
        if (target instanceof HTMLElement) {
          visibleRatios.set(target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
      }
      updateFromScrollAndVisibility();
    },
    {
      rootMargin: '-22% 0px -48% 0px',
      threshold: [0, 0.15, 0.35, 0.6, 0.85],
    }
  );

  for (const section of sections) {
    observer.observe(section);
  }

  window.addEventListener('scroll', updateFromScrollAndVisibility, { passive: true });
}

function initCopyEmailButtons(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-email]'));
  const liveRegion = document.getElementById('copy-live-region');
  const timers = new WeakMap<HTMLButtonElement, number>();

  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail;
      if (!email) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        window.location.href = `mailto:${email}`;
        return;
      }

      const activeTimer = timers.get(button);
      if (activeTimer !== undefined) {
        window.clearTimeout(activeTimer);
      }

      const labelEl = button.querySelector<HTMLElement>('[data-copy-label]');
      const defaultLabel = button.dataset.defaultLabel ?? email;

      button.dataset.copied = 'true';
      if (labelEl) {
        labelEl.textContent = 'Correo copiado';
      }
      if (liveRegion) {
        liveRegion.textContent = `Correo electrónico ${email} copiado al portapapeles.`;
      }

      const nextTimer = window.setTimeout(() => {
        button.dataset.copied = 'false';
        if (labelEl) {
          labelEl.textContent = defaultLabel;
        }
        timers.delete(button);
      }, 2400);

      timers.set(button, nextTimer);
    });
  }
}

initScrollSpy();
initCopyEmailButtons();
