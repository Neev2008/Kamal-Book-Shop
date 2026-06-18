// Configuration: change this number in one place to update WhatsApp contact
const CONFIG = {
  whatsappNumber: "+919967474558" // Example: +919XXXXXXXXX (use country code)
};

const DATA_PATH = 'data/books.json';

let books = [];

function el(q){return document.querySelector(q)}
function elAll(q){return Array.from(document.querySelectorAll(q))}

async function init(){
  try{
    const res = await fetch(DATA_PATH);
    books = await res.json();
  }catch(e){
    console.error('Failed to load books.json', e);
    books = [];
  }

  renderCategories();
  renderFeatured();
  renderAll(books);
  bindUI();
}

function renderFeatured(){
  const list = el('#featured-list');
  const featured = books.filter(b=>b.featured).slice(0,6);
  list.innerHTML = featured.map(cardHTML).join('');
}

function renderAll(data){
  const wrap = el('#books');
  if(!data.length) { wrap.innerHTML='<p>No books found.</p>'; return }
  wrap.innerHTML = data.map(cardHTML).join('');
}

function cardHTML(b){
  const stars = renderStars(b.condition_rating);
  const availClass = b.availability.toLowerCase().includes('in') ? 'in' : 'out';
  return `
    <article class="card" data-id="${b.id}" data-category="${escapeHtml(b.category)}">
      <div class="thumb"><img loading="lazy" src="images/${b.image}" alt="${escapeHtml(b.title)}"></div>
      <div class="card-body">
        <p class="meta">${escapeHtml(b.category)} • ${escapeHtml(b.author)}</p>
        <h4 class="title">${escapeHtml(b.title)}</h4>
        <p class="desc">${escapeHtml(b.description)}</p>
        <p class="meta">${stars} <span class="badge">${escapeHtml(b.condition_text)}</span></p>
        <p class="meta avail ${availClass}">${escapeHtml(b.availability)}</p>
        <div class="actions">
          <button class="btn btn-muted" data-action="view" data-id="${b.id}">View</button>
          <button class="btn btn-primary" data-action="whatsapp" data-id="${b.id}">Ask Now</button>
        </div>
      </div>
    </article>`;
}

function renderStars(n){
  n = Math.max(0, Math.min(5, Number(n)||0));
  let out = '';
  for(let i=1;i<=5;i++) out += (i<=n) ? '★' : '☆';
  return `<span class="stars" aria-hidden="true">${out}</span>`;
}

function bindUI(){
  el('#search').addEventListener('input', debounce(onFilter, 200));
  el('#category-filter').addEventListener('change', onFilter);
  el('#in-stock-only').addEventListener('change', onFilter);
  el('#books').addEventListener('click', onCardClick);
  el('#featured-list').addEventListener('click', onCardClick);
  el('#modal-close').addEventListener('click', closeModal);
  el('#image-modal').addEventListener('click', (e)=>{ if(e.target.id==='image-modal') closeModal() });
  // Footer whatsapp link
  const footerLink = el('#whatsapp-link-footer');
  if(footerLink) footerLink.href = whatsappLink('Hello, I have a query about your catalogue.');
}

function onCardClick(e){
  const btn = e.target.closest('button');
  if(!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  const book = books.find(b=>b.id==id);
  if(!book) return;
  if(action==='view') openModal(book);
  if(action==='whatsapp') openWhatsAppInquiry(book);
}

function openModal(book){
  const modal = el('#image-modal');
  el('#modal-image').src = `images/${book.image}`;
  el('#modal-caption').textContent = `${book.title} — ${book.author}`;
  modal.setAttribute('aria-hidden','false');
}
function closeModal(){
  const modal = el('#image-modal');
  modal.setAttribute('aria-hidden','true');
  el('#modal-image').src = '';
}

function openWhatsAppInquiry(book){
  const text = `Hello, I found ${book.title} by ${book.author} on your website. Is it available? What is the condition and price?`;
  window.open(whatsappLink(text), '_blank');
}

function whatsappLink(text){
  const base = `https://wa.me/${CONFIG.whatsappNumber.replace(/[^0-9+]/g,'')}`;
  return `${base}?text=${encodeURIComponent(text)}`;
}

function onFilter(){
  const q = el('#search').value.trim().toLowerCase();
  const cat = el('#category-filter').value;
  const inStock = el('#in-stock-only').checked;

  const filtered = books.filter(b=>{
    if(cat!=='all' && b.category !== cat) return false;
    if(inStock && !b.availability.toLowerCase().includes('in')) return false;
    const hay = (b.title + ' ' + b.author + ' ' + b.category + ' ' + b.description).toLowerCase();
    if(!q) return true;
    return hay.includes(q);
  });
  renderAll(filtered);
}

function renderCategories(){
  const cats = Array.from(new Set(books.map(b=>b.category))).sort();
  const catList = el('#category-list');
  const sel = el('#category-filter');
  catList.innerHTML = '';
  sel.innerHTML = '<option value="all">All Categories</option>';
  cats.forEach(c=>{
    const btn = document.createElement('button'); btn.className='category'; btn.textContent=c;
    btn.addEventListener('click',()=>{ document.querySelectorAll('.category').forEach(x=>x.classList.remove('active')); btn.classList.add('active'); el('#category-filter').value=c; onFilter(); });
    catList.appendChild(btn);
    const option = document.createElement('option'); option.value=c; option.textContent=c; sel.appendChild(option);
  });
}

// Utility
function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }
function debounce(fn, t){ let timer; return (...a)=>{ clearTimeout(timer); timer=setTimeout(()=>fn(...a), t); } }

document.addEventListener('DOMContentLoaded', init);
