export type CursorContextMode =
  | 'default'
  | 'nav'
  | 'project'
  | 'button'
  | 'portrait'
  | 'restrained';

export interface CursorContextInfo {
  mode: CursorContextMode;
  label?: string;
  sectionId: string;
  magneticTarget: HTMLElement | null;
}

export function detectCursorContext(target: EventTarget | null): CursorContextInfo {
  if (!(target instanceof HTMLElement)) {
    return { mode: 'default', sectionId: 'hero', magneticTarget: null };
  }

  const sectionEl = target.closest('section[id]');
  const sectionId = sectionEl?.id || 'hero';
  const isRestrainedSection = sectionId === 'research' || sectionId === 'publications';

  const projectCard = target.closest('.project-card');
  if (projectCard) {
    return {
      mode: 'project',
      label: 'EXPLORE',
      sectionId,
      magneticTarget: null,
    };
  }

  const portrait = target.closest('.hero-portrait-card, .intro-portrait-frame');
  if (portrait) {
    return {
      mode: 'portrait',
      sectionId,
      magneticTarget: null,
    };
  }

  const button = target.closest('button, .hero-cta, .contact-pill') as HTMLElement | null;
  if (button) {
    return {
      mode: 'button',
      sectionId,
      magneticTarget: button,
    };
  }

  const navOrLink = target.closest('a, .nav-link');
  if (navOrLink) {
    return {
      mode: 'nav',
      sectionId,
      magneticTarget: null,
    };
  }

  return {
    mode: isRestrainedSection ? 'restrained' : 'default',
    sectionId,
    magneticTarget: null,
  };
}
