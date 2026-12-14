/** Combine all facets; changing one selection must never clear the other. */
export function filterLessons(lessons, { level = 'Todos', category = 'Todas', query = '', grammarTopic = 'all' } = {}) {
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const search = normalize(query.trim());
  const filtered = lessons.filter(lesson =>
    (level === 'Todos' || lesson.level === level || lesson.levels?.includes(level)) &&
    (category === 'Todas' || lesson.category === category) &&
    (grammarTopic === 'all' || lesson.category !== 'Gramática' || lesson.grammarTopic === grammarTopic) &&
    normalize(`${lesson.title} ${lesson.subtitle} ${lesson.tag} ${(lesson.searchAliases || []).join(' ')}`).includes(search)
  );
  const categoryOrder = {'Gramática':1,'Conversación':2,'Escucha':3,'Fonética':4,'Vocabulario':5};
  return [...filtered].sort((a,b) =>
    (categoryOrder[a.category] ?? 99) - (categoryOrder[b.category] ?? 99) ||
    (a.routeSequence ?? a.curriculumSequence ?? Number.MAX_SAFE_INTEGER) -
      (b.routeSequence ?? b.curriculumSequence ?? Number.MAX_SAFE_INTEGER)
  );
}

export function availableLevels(lessons, category = 'Todas') {
  const present = new Set(lessons.filter(l => category === 'Todas' || l.category === category)
    .flatMap(l => [l.level, ...(l.levels || [])]));
  return ['A0','A1','A2','B1','B2','C1','C2'].filter(level => present.has(level));
}

export const SURVIVAL_COLLECTION = 'Supervivencia · Intensivo';
export const CHUNKS_COLLECTION = 'Learn with Chunks';

/** Return the exact lesson collection opened by a category/family action. */
export function familyLessonsForCategory(
  lessons,
  { category = 'Todas', conversationMode = 'all', grammarMode = 'general', grammarTopic = '' } = {},
) {
  if (category === 'Todas') {
    return lessons.filter(lesson => !lesson.countryCollection);
  }
  if (category === 'Gramática') {
    if (grammarTopic) return lessons.filter(lesson => lesson.category === 'Gramática' && (grammarTopic === 'all' || lesson.grammarTopic === grammarTopic));
    if (grammarMode === 'all') {
      return lessons.filter(lesson => lesson.category === 'Gramática');
    }
    return lessons.filter(lesson =>
      lesson.category === 'Gramática' &&
      (grammarMode === 'system' ? lesson.verbalSystem : !lesson.verbalSystem)
    );
  }
  if (category !== 'Conversación') return lessons;
  // The library shows two routes: Gramática and Conversación. Conversación holds
  // every other class (Escucha, Fonética and Vocabulario included), split by how
  // the class is built: a registered 3D world goes to Mundos 3D, the rest to Clásicas.
  // Inside Mundos 3D the country worlds have their own shelf, «Países»: the
  // general 3D grid leaves them out.
  if (conversationMode === 'worlds3d' || conversationMode === 'classic') {
    return lessons.filter(lesson => lesson.category !== 'Gramática' && Boolean(lesson.world3d) === (conversationMode === 'worlds3d') &&
      !(conversationMode === 'worlds3d' && lesson.countryCollection));
  }
  // «Supervivencia · Intensivo» (Ale 2026-12-08): the survival series has its own shelf inside
  // Clásicas, in series order; its classes stay in the general Clásicas grid too.
  // «Learn with Chunks» (Ale 2026-12-10): the lexical-approach series, same kind of shelf.
  if (conversationMode === 'chunks') {
    // A0 classes first (2026-12-10: the series starts from zero), then series order.
    const rank = lesson => (lesson.level === 'A0' ? 0 : 1);
    return lessons.filter(lesson => lesson.category !== 'Gramática' && !lesson.world3d && lesson.collection === CHUNKS_COLLECTION)
      .sort((a,b) => rank(a) - rank(b) || a.id - b.id);
  }
  if (conversationMode === 'survival') {
    return lessons.filter(lesson => lesson.category !== 'Gramática' && !lesson.world3d && lesson.collection === SURVIVAL_COLLECTION)
      .sort((a,b) => a.id - b.id);
  }
  if (conversationMode === 'countries3d') {
    return lessons.filter(lesson => lesson.category !== 'Gramática' && lesson.world3d && lesson.countryCollection)
      .sort((a,b) => (a.countrySequence ?? Number.MAX_SAFE_INTEGER) - (b.countrySequence ?? Number.MAX_SAFE_INTEGER));
  }
  if (conversationMode === 'all') {
    return lessons.filter(lesson => lesson.category === 'Conversación');
  }
  if (conversationMode === 'countries') {
    return lessons.filter(lesson => lesson.category === 'Conversación' && lesson.countryCollection)
      .sort((a,b) => (a.countrySequence ?? Number.MAX_SAFE_INTEGER) - (b.countrySequence ?? Number.MAX_SAFE_INTEGER));
  }
  const conversationLessons = lessons.filter(
    lesson => lesson.category === 'Conversación' && !lesson.countryCollection
  );
  if (conversationMode === 'play') {
    return conversationLessons.filter(lesson => lesson.conversationMode === 'play');
  }
  if (conversationMode === 'boards') {
    return conversationLessons.filter(lesson => lesson.conversationMode === 'boards');
  }
  if (conversationMode === 'worlds') {
    return conversationLessons.filter(
      lesson => lesson.conversationMode !== 'play' && lesson.conversationMode !== 'boards'
    );
  }
  return conversationLessons;
}

/** Build short level shelves for the "Todos" view without changing catalog data. */
export function groupLessonsByLevel(lessons, levels = ['A0','A1','A2','B1','B2','C1','C2'], limit = 4) {
  const displayedFamilies = new Set();
  return levels.flatMap(level => {
    const allMatching = filterLessons(lessons, { level });
    const matching = allMatching.filter(lesson => !lesson.familyId || !displayedFamilies.has(lesson.familyId));
    const selected = [];
    for (const category of ['Gramática','Conversación','Escucha','Fonética','Vocabulario']) {
      const categoryLessons = matching.filter(lesson => lesson.category === category);
      const representative = categoryLessons.find(lesson => lesson.free) || categoryLessons[0];
      if (representative) selected.push(representative);
      if (selected.length === limit) break;
    }
    for (const lesson of matching) {
      if (selected.length === limit) break;
      if (!selected.includes(lesson)) selected.push(lesson);
    }
    for (const lesson of selected) if (lesson.familyId) displayedFamilies.add(lesson.familyId);
    return allMatching.length
      ? [{ level, total: allMatching.length, lessons: selected }]
      : [];
  });
}

export function levelForCategory(lessons, currentLevel, nextCategory) {
  return currentLevel === 'Todos' || availableLevels(lessons,nextCategory).includes(currentLevel) ? currentLevel : 'Todos';
}

/** Library sort: «recent»/«oldest» follow the catalog id (ids grow as classes are published); «level» goes A0→C2 keeping the curriculum order inside each level. */
export const LIBRARY_SORTS = ['recent', 'oldest', 'level'];
export function defaultLibrarySort(category) {
  return category === 'Gramática' || category === 'Todas' ? 'level' : 'recent';
}
export function sortLessons(lessons, sort = 'level') {
  const levels = ['A0','A1','A2','B1','B2','C1','C2'];
  const levelIndex = lesson => {
    const first = String(lesson.level || '').match(/[ABC][012]/)?.[0];
    const index = first ? levels.indexOf(first) : -1;
    return index === -1 ? levels.length : index;
  };
  const items = [...lessons];
  if (sort === 'recent') return items.sort((a, b) => b.id - a.id);
  if (sort === 'oldest') return items.sort((a, b) => a.id - b.id);
  return items.sort((a, b) => levelIndex(a) - levelIndex(b));
}
