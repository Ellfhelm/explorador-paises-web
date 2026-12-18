const API_URL = 'https://api.allorigins.win/raw?url=' + encodeURIComponent('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags');
const countriesGrid = document.getElementById('countries-grid');
const summaryTableBody = document.getElementById('summary-table-body');
const apiStatus = document.getElementById('api-status');

const searchInput = document.getElementById('search-input');
const regionSelect = document.getElementById('region-select');
const btnToggleFilters = document.getElementById('btn-toggle-filters');
const filtersPanel = document.getElementById('filters-panel');

const btnTheme = document.getElementById('btn-theme');
const btnFontDec = document.getElementById('btn-font-dec');
const btnFontInc = document.getElementById('btn-font-inc');

const navLinks = document.querySelectorAll('.nav-link');
const suggestionForm = document.getElementById('suggestion-form');
const formFeedback = document.getElementById('form-feedback');

let allCountries = [];
let currentFontSize = 16;

async function fetchCountries() {
  apiStatus.textContent = 'Cargando países desde la API...';
  apiStatus.classList.remove('is-error');

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      console.error('Respuesta inesperada de la API:', data);
      throw new Error('La API no devolvió una lista de países.');
    }

    allCountries = data.sort((a, b) =>
      a.name.common.localeCompare(b.name.common, 'es')
    );

    renderView(allCountries);
  } catch (error) {
    console.error('Error al obtener los países:', error);
    apiStatus.textContent = 'No se pudieron cargar los datos en este momento. Comprueba tu conexión e inténtalo de nuevo.';
    apiStatus.classList.add('is-error');
    summaryTableBody.innerHTML = '<tr><td colspan="4">Error al cargar la tabla de datos.</td></tr>';
  }
}

function renderView(countries) {
  countriesGrid.innerHTML = '';
  summaryTableBody.innerHTML = '';

  if (countries.length === 0) {
    apiStatus.textContent = 'No se encontraron países que coincidan con tu búsqueda.';
    summaryTableBody.innerHTML = '<tr><td colspan="4">Sin resultados para mostrar.</td></tr>';
    return;
  }

  const visibleCountries = countries.slice(0, 24);
  apiStatus.textContent = `Mostrando ${visibleCountries.length} de ${countries.length} países encontrados.`;

  const cardsFragment = document.createDocumentFragment();
  visibleCountries.forEach((country) => {
    const capital = country.capital && country.capital.length > 0 ? country.capital[0] : 'Sin capital';
    const population = country.population ? country.population.toLocaleString('es-ES') : 'N/D';
    const flagUrl = country.flags && country.flags.svg ? country.flags.svg : country.flags.png;

    const card = document.createElement('article');
    card.className = 'country-card';
    card.innerHTML = `
      <img src="${flagUrl}" alt="Bandera de ${country.name.common}" class="country-flag" loading="lazy">
      <div class="country-info">
        <h3>${country.name.common}</h3>
        <p><strong>Capital:</strong> ${capital}</p>
        <p><strong>Región:</strong> ${country.region || 'N/D'}</p>
        <p><strong>Población:</strong> ${population}</p>
      </div>
    `;
    cardsFragment.appendChild(card);
  });
  countriesGrid.appendChild(cardsFragment);

  const tableRows = countries.slice(0, 10).map((country) => {
    const capital = country.capital && country.capital.length > 0 ? country.capital[0] : 'Sin capital';
    const population = country.population ? country.population.toLocaleString('es-ES') : 'N/D';

    return `
      <tr>
        <td>${country.name.common}</td>
        <td>${capital}</td>
        <td>${country.region || 'N/D'}</td>
        <td>${population}</td>
      </tr>
    `;
  }).join('');

  summaryTableBody.innerHTML = tableRows;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionSelect.value;

  const filtered = allCountries.filter((country) => {
    const matchesName = country.name.common.toLowerCase().includes(query);
    const matchesRegion = selectedRegion === 'all' || country.region === selectedRegion;
    return matchesName && matchesRegion;
  });

  renderView(filtered);
}

searchInput.addEventListener('input', applyFilters);
regionSelect.addEventListener('change', applyFilters);

btnToggleFilters.addEventListener('click', () => {
  const isCollapsed = filtersPanel.classList.toggle('is-collapsed');
  btnToggleFilters.setAttribute('aria-expanded', String(!isCollapsed));
  btnToggleFilters.textContent = isCollapsed ? 'Mostrar filtros' : 'Ocultar filtros';
});

btnTheme.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  btnTheme.setAttribute('aria-pressed', String(isDark));
  btnTheme.textContent = isDark ? '☀️ Modo claro' : '🌙 Modo oscuro';
});

btnFontInc.addEventListener('click', () => {
  if (currentFontSize < 22) {
    currentFontSize += 2;
    document.documentElement.style.fontSize = `${currentFontSize}px`;
  }
});

btnFontDec.addEventListener('click', () => {
  if (currentFontSize > 12) {
    currentFontSize -= 2;
    document.documentElement.style.fontSize = `${currentFontSize}px`;
  }
});

// Indicador de sección activa en la navegación
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

suggestionForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!suggestionForm.checkValidity()) {
    formFeedback.textContent = 'Por favor, completa correctamente todos los campos obligatorios (*).';
    formFeedback.className = 'form-feedback is-error';
    suggestionForm.reportValidity();
    return;
  }

  const userName = document.getElementById('user-name').value.trim();
  formFeedback.textContent = `¡Gracias, ${userName}! Tu sugerencia se ha registrado correctamente.`;
  formFeedback.className = 'form-feedback is-success';
  suggestionForm.reset();
});

fetchCountries();
