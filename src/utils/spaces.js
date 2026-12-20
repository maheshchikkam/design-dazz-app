export const SPACE_CATEGORIES = [
  { id: 'tv-unit', label: 'TV Units', description: 'Custom TV unit designs across residential and villa projects.' },
  { id: 'mbr', label: 'MBR', description: 'Master Bedroom (MBR) interiors, wardrobes, and finishes.' },
  { id: 'cbr', label: 'CBR', description: 'Children’s Bedroom (CBR) layouts and study/storage units.' },
  { id: 'gbr', label: 'GBR', description: 'Guest Bedroom (GBR) designs crafted for comfort.' },
  { id: 'kitchen', label: 'Kitchen', description: 'Modular and custom kitchen designs across projects.' },
  { id: 'crockery', label: 'Crockery', description: 'Crockery unit and dining storage designs.' },
];

const SPACE_ALIASES = {
  'tv-unit': 'tv-unit',
  tv_unit: 'tv-unit',
  'tv unit': 'tv-unit',
  tvunit: 'tv-unit',
  tv: 'tv-unit',
  mbr: 'mbr',
  'master bedroom': 'mbr',
  'master-bedroom': 'mbr',
  cbr: 'cbr',
  'childrens bedroom': 'cbr',
  "children's bedroom": 'cbr',
  'kids bedroom': 'cbr',
  gbr: 'gbr',
  'guest bedroom': 'gbr',
  'guest-bedroom': 'gbr',
  kitchen: 'kitchen',
  'modular kitchen': 'kitchen',
  crockery: 'crockery',
  'crockery unit': 'crockery',
  'crockery-unit': 'crockery',
};

const SPACE_LABEL_MAP = SPACE_CATEGORIES.reduce((acc, item) => {
  acc[item.id] = item.label;
  return acc;
}, {});

export const normalizeSpaceKey = (rawKey) => {
  const cleaned = String(rawKey ?? '')
    .trim()
    .toLowerCase();
  return SPACE_ALIASES[cleaned] || cleaned;
};

export const getSpaceLabel = (spaceKey) => {
  const normalized = normalizeSpaceKey(spaceKey);
  return SPACE_LABEL_MAP[normalized] || spaceKey;
};

export const isValidSpaceCategory = (spaceKey) =>
  SPACE_CATEGORIES.some((category) => category.id === spaceKey);

/**
 * Flatten project-level `spaces` (or `roomImages`) metadata into a list of
 * space-tagged image entries across all projects.
 */
export const extractSpaceItems = (portfolioItems = [], activeSpace = 'all') => {
  const normalizedFilter = normalizeSpaceKey(activeSpace);
  const results = [];

  portfolioItems.forEach((project) => {
    const spacesSource = project?.spaces || project?.roomImages;
    if (!spacesSource) return;

    if (Array.isArray(spacesSource)) {
      spacesSource.forEach((entry, idx) => {
        if (!entry?.url || !entry?.space) return;
        const spaceKey = normalizeSpaceKey(entry.space);
        if (normalizedFilter !== 'all' && spaceKey !== normalizedFilter) return;

        results.push({
          id: `${project.id}-${spaceKey}-${idx}`,
          imageUrl: entry.url,
          spaceKey,
          spaceLabel: getSpaceLabel(spaceKey),
          projectId: project.id,
          projectTitle: project.title,
          location: project.location,
          year: project.year,
          project,
        });
      });
      return;
    }

    if (typeof spacesSource === 'object') {
      Object.entries(spacesSource).forEach(([rawSpaceKey, urls]) => {
        if (!Array.isArray(urls)) return;
        const spaceKey = normalizeSpaceKey(rawSpaceKey);
        if (normalizedFilter !== 'all' && spaceKey !== normalizedFilter) return;

        urls.forEach((imageUrl, idx) => {
          if (!imageUrl) return;
          results.push({
            id: `${project.id}-${spaceKey}-${idx}`,
            imageUrl,
            spaceKey,
            spaceLabel: getSpaceLabel(spaceKey),
            projectId: project.id,
            projectTitle: project.title,
            location: project.location,
            year: project.year,
            project,
          });
        });
      });
    }
  });

  return results;
};
