
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
const areaSearch = document.querySelector('[data-area-search]');
const tags = [...document.querySelectorAll('.tag[data-name]')];
const pills = [...document.querySelectorAll('[data-filter]')];
const noResult = document.querySelector('.no-result');
function normalizeTR(value){
  return value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
function filterTags(){
  if(!tags.length) return;
  const q = normalizeTR(areaSearch?.value || '');
  const active = document.querySelector('[data-filter].active')?.dataset.filter || 'all';
  let count = 0;
  tags.forEach(tag => {
    const name = normalizeTR(tag.dataset.name || '');
    const district = tag.dataset.district || '';
    const show = (!q || name.includes(q)) && (active === 'all' || district === active);
    tag.classList.toggle('hidden', !show);
    if(show) count++;
  });
  if(noResult) noResult.classList.toggle('show', count === 0);
}
if(areaSearch){ areaSearch.addEventListener('input', filterTags); }
pills.forEach(pill => pill.addEventListener('click', () => {
  pills.forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  filterTags();
}));
