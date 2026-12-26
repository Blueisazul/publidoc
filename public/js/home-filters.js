/**
 * Búsqueda instantánea ligera y filtrado por categoría en portada.
 * JavaScript vanilla sin dependencias externas, compatible con CSP estricta.
 */

function normalizeSearchText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function setupHomeFilters() {
  const searchInput = document.getElementById('doc-search');
  const clearBtn = document.getElementById('btn-clear-search');
  const resetEmptyBtn = document.getElementById('btn-reset-search');
  const emptyState = document.getElementById('search-empty-state');
  const searchStatus = document.getElementById('search-status');
  const headerDocCount = document.getElementById('header-doc-count');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const categoryGroups = Array.from(document.querySelectorAll('.category-group'));
  const docCards = Array.from(document.querySelectorAll('.doc-card'));

  let activeCategory = 'all';
  let activeQuery = '';

  const indexedCards = docCards.map((card) => {
    const title = card.getAttribute('data-title') || '';
    const description = card.getAttribute('data-description') || '';
    const categoryName = card.getAttribute('data-category-name') || '';
    const categoryId = card.getAttribute('data-category-id') || '';
    return {
      card,
      categoryId,
      searchable: normalizeSearchText(`${title} ${description} ${categoryName}`),
    };
  });

  function formatDocCount(count) {
    return `${count} documento${count === 1 ? '' : 's'} disponible${count === 1 ? '' : 's'}`;
  }

  function applyFilters() {
    const tokens = normalizeSearchText(activeQuery).split(/\s+/).filter(Boolean);
    const hasSearch = tokens.length > 0;

    if (clearBtn) {
      clearBtn.hidden = !hasSearch;
    }

    const countsByCategory = new Map();
    let totalMatchingSearch = 0;
    let totalVisible = 0;

    for (const item of indexedCards) {
      const matchesSearch = !hasSearch || tokens.every((t) => item.searchable.includes(t));
      if (matchesSearch) {
        totalMatchingSearch++;
        countsByCategory.set(item.categoryId, (countsByCategory.get(item.categoryId) || 0) + 1);
      }

      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
      const isVisible = matchesSearch && matchesCategory;
      item.card.hidden = !isVisible;
      if (isVisible) {
        totalVisible++;
      }
    }

    // Actualizar badges en los botones de filtro
    for (const btn of filterButtons) {
      const cat = btn.getAttribute('data-category');
      const badge = btn.querySelector('.badge');
      const isActive = cat === activeCategory;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (badge) {
        badge.textContent = String(cat === 'all' ? totalMatchingSearch : (countsByCategory.get(cat) || 0));
      }
    }

    // Mostrar/ocultar grupos de categorías y actualizar sus conteos
    for (const group of categoryGroups) {
      const groupId = group.getAttribute('data-category-id');
      const groupBadge = group.querySelector('.group-count-badge');
      const groupCount = countsByCategory.get(groupId) || 0;
      if (groupBadge) {
        groupBadge.textContent = String(groupCount);
      }

      const categorySelected = activeCategory === 'all' || groupId === activeCategory;
      if (!categorySelected) {
        group.hidden = true;
      } else if (hasSearch) {
        group.hidden = groupCount === 0;
      } else {
        group.hidden = false;
      }
    }

    if (headerDocCount) {
      headerDocCount.textContent = formatDocCount(totalVisible);
    }

    if (emptyState) {
      emptyState.hidden = !(hasSearch && totalVisible === 0);
    }

    if (searchStatus) {
      if (hasSearch) {
        searchStatus.textContent =
          totalVisible === 0
            ? `No se encontraron documentos para "${activeQuery.trim()}".`
            : `Mostrando ${totalVisible} resultado${totalVisible === 1 ? '' : 's'} para "${activeQuery.trim()}".`;
      } else {
        searchStatus.textContent = '';
      }
    }
  }

  function clearSearch() {
    activeQuery = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    applyFilters();
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      activeQuery = searchInput.value;
      applyFilters();
    });

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeQuery) {
        event.preventDefault();
        clearSearch();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', clearSearch);
  }

  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener('click', () => {
      activeCategory = 'all';
      clearSearch();
    });
  }

  filterButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category') || 'all';
      applyFilters();
    });

    btn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const dir = event.key === 'ArrowRight' ? 1 : -1;
        const next = filterButtons[(idx + dir + filterButtons.length) % filterButtons.length];
        next.focus();
        activeCategory = next.getAttribute('data-category') || 'all';
        applyFilters();
      }
    });
  });

  // Atajo de teclado '/' para enfocar el buscador
  document.addEventListener('keydown', (event) => {
    if (
      event.key === '/' &&
      searchInput &&
      document.activeElement !== searchInput &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')
    ) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  applyFilters();
}

if (typeof document !== 'undefined') {
  setupHomeFilters();
}
