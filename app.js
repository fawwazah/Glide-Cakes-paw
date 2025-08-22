// Glide Cakes minimal JS
const $ = (q,ctx=document)=>ctx.querySelector(q);
const $$ = (q,ctx=document)=>Array.from(ctx.querySelectorAll(q));

const state = {
  cart: JSON.parse(localStorage.getItem('glide_cart')||'[]')
};

function saveCart(){ localStorage.setItem('glide_cart', JSON.stringify(state.cart)); renderCart(); }

function addToCart(name, price){
  const item = state.cart.find(i=>i.name===name);
  if(item) item.qty++; else state.cart.push({name, price, qty:1});
  saveCart();
}

function renderCart(){
  $('#cartCount').textContent = state.cart.reduce((a,b)=>a+b.qty,0);
  const panel = $('#cartPanel');
  if(!panel) return;
  if(state.cart.length===0){ panel.innerHTML='<p>Keranjang kosong.</p>'; return; }
  panel.innerHTML = state.cart.map(i=>`
    <div class="cart-item">
      <span>${i.name} × ${i.qty}</span>
      <strong>Rp ${ (i.price*i.qty).toLocaleString('id-ID') }</strong>
    </div>`).join('')
    + `<div class="total"><span>Total</span><span>Rp ${ total().toLocaleString('id-ID') }</span></div>`;
}

function total(){ return state.cart.reduce((a,i)=>a+i.price*i.qty,0); }

// Slider
(function(){
  const slider = $('#slider');
  const track = $('.track', slider);
  $('.prev', slider).addEventListener('click', ()=> track.scrollBy({left:-track.clientWidth, behavior:'smooth'}));
  $('.next', slider).addEventListener('click', ()=> track.scrollBy({left: track.clientWidth, behavior:'smooth'}));
})();

// Add to cart buttons
$$('.add').forEach(btn=>btn.addEventListener('click',()=>{
  addToCart(btn.dataset.name, Number(btn.dataset.price));
  btn.textContent = '✅ Ditambahkan';
  setTimeout(()=>btn.textContent='Tambah ke Keranjang', 1200);
}));

// Cart panel
$('#cartBtn').addEventListener('click', ()=> $('#cartPanel').classList.toggle('open'));

// Checkout
$('#checkoutBtn').addEventListener('click', ()=>{
  alert('Total belanja: Rp ' + total().toLocaleString('id-ID') + '\n(Contoh) Arahkan ke halaman pembayaran / WhatsApp.');
});

// Contact form (demo only)
$('#formKritik').addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  localStorage.setItem('glide_feedback', JSON.stringify({time:Date.now(), ...data}));
  $('#formMsg').textContent = 'Terima kasih! Pesan kamu sudah kami terima.';
  e.target.reset();
});

// Year
$('#year').textContent = new Date().getFullYear();

// Init
renderCart();
