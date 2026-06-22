/**
 * ==========================================
 * 1. ข้อมูลระบบ (DATA)
 * ==========================================
 */
// คุณสามารถแก้ไข URL รูปภาพให้ตรงกับที่ฝากไฟล์รูปไว้ได้เลย (เช่น ./images/thanatos.png)
const PRODUCTS = [
  {id:1, name:"Thanatos Card",          image:"https://placehold.co/300x300/1a1a2e/FFD700?text=Thanatos+Card", cat:"card",  brand:"Card",        price:850,  oldPrice:1200, rating:5, sales:342, badge:"hot",  isNew:false, desc:"ATK +3 ต่อ Refine, HP -2% ต่อการโจมตี", server:"Renewal"},
  {id:2, name:"Deviling Card",          image:"https://placehold.co/300x300/3a005c/FFF?text=Deviling+Card", cat:"card",  brand:"Card",        price:650,  oldPrice:900,  rating:5, sales:280, badge:"hot",  isNew:false, desc:"Neutral DMG -50%, เพิ่ม Ghost resist 5%", server:"Classic"},
  {id:3, name:"GTB Card",               image:"https://placehold.co/300x300/C8960C/FFF?text=GTB+Card", cat:"card",  brand:"Card",        price:1200, oldPrice:null, rating:5, sales:195, badge:"rare", isNew:false, desc:"ป้องกัน Magic ทุกชนิด 100%", server:"Renewal"},
  {id:4, name:"Angeling Card",          image:"https://placehold.co/300x300/f1c40f/FFF?text=Angeling", cat:"card",  brand:"Card",        price:450,  oldPrice:600,  rating:4, sales:220, badge:"sale", isNew:false, desc:"เปลี่ยน Element เกราะเป็น Holy", server:"Classic"},
  {id:5, name:"Thief Bug Queen Card",   image:"https://placehold.co/300x300/2ecc71/FFF?text=Thief+Bug+Q", cat:"card",  brand:"Card",        price:380,  oldPrice:null, rating:4, sales:180, badge:"new",  isNew:true,  desc:"AGI +3 เพิ่มความเร็วหลีกเลี่ยง", server:"Renewal"},
  {id:6, name:"Moonlight Flower Card",  image:"https://placehold.co/300x300/e67e22/FFF?text=Moonlight", cat:"card",  brand:"Card",        price:520,  oldPrice:700,  rating:4, sales:165, badge:"sale", isNew:false, desc:"ASPD +3, DEF -15 เหมาะสาย DPS", server:"Renewal"},
  {id:7, name:"Executioner Mitten",     image:"https://placehold.co/300x300/34495e/FFF?text=Exec+Mitten", cat:"item",  brand:"Equipment",   price:320,  oldPrice:450,  rating:4, sales:156, badge:"sale", isNew:false, desc:"ATK +20, Critical +5, Weight 50"},
  {id:8, name:"Valkyrie Helm",          image:"https://placehold.co/300x300/bdc3c7/000?text=Valkyrie+Helm", cat:"item",  brand:"Equipment",   price:550,  oldPrice:null, rating:5, sales:201, badge:"new",  isNew:true,  desc:"DEF +5, All Stats +1, Unbreakable"},
  {id:9, name:"Diabolus Robe",          image:"https://placehold.co/300x300/000/FFF?text=Diabolus", cat:"item",  brand:"Equipment",   price:480,  oldPrice:650,  rating:4, sales:142, badge:"sale", isNew:false, desc:"SP +100, MDEF +5, Max HP +300"},
  {id:10, name:"Battle Manual x1",      image:"https://placehold.co/300x300/c0392b/FFF?text=Battle+Manual", cat:"item",  brand:"Equipment",   price:45,   oldPrice:null, rating:4, sales:320, badge:"new",  isNew:true,  desc:"EXP +50% เป็นเวลา 30 นาที"},
  {id:11, name:"Zeny Pack 1M",          image:"https://placehold.co/300x300/f39c12/FFF?text=Zeny+1M", cat:"zeny",  brand:"Zeny",        price:59,   oldPrice:null, rating:5, sales:510, badge:"hot",  isNew:false, desc:"เพิ่ม 1,000,000 Zeny ในบัญชีตัวละคร", server:"ทุก Server"},
  {id:12, name:"Zeny Pack 5M",          image:"https://placehold.co/300x300/f39c12/FFF?text=Zeny+5M", cat:"zeny",  brand:"Zeny",        price:249,  oldPrice:290,  rating:5, sales:389, badge:"hot",  isNew:false, desc:"5,000,000 Zeny + Bonus 300K ฟรี!", server:"ทุก Server"},
  {id:13, name:"Zeny Pack 10M",         image:"https://placehold.co/300x300/f39c12/FFF?text=Zeny+10M", cat:"zeny",  brand:"Zeny",        price:450,  oldPrice:500,  rating:5, sales:298, badge:"sale", isNew:false, desc:"10,000,000 Zeny + Bonus 1.5M ฟรี!", server:"ทุก Server"},
  {id:14, name:"Zeny Pack 50M",         image:"https://placehold.co/300x300/f39c12/FFF?text=Zeny+50M", cat:"zeny",  brand:"Zeny",        price:1999, oldPrice:2200, rating:5, sales:88,  badge:"rare", isNew:false, desc:"50,000,000 Zeny + Bonus 10M ฟรี!", server:"ทุก Server"},
  {id:15, name:"Poring Costume Set",    image:"https://placehold.co/300x300/ff9ff3/FFF?text=Poring+Set", cat:"skin",  brand:"Skin/Costume",price:199,  oldPrice:280,  rating:5, sales:430, badge:"hot",  isNew:false, desc:"ชุดแต่งตัว Poring น่ารัก 3 ชิ้น"},
  {id:16, name:"Dark Lord Costume",     image:"https://placehold.co/300x300/1e272e/FFF?text=Dark+Lord", cat:"skin",  brand:"Skin/Costume",price:350,  oldPrice:null, rating:4, sales:175, badge:"new",  isNew:true,  desc:"ชุด Dark Lord Exclusive ใหม่ล่าสุด"},
  {id:17, name:"Wedding Costume Pack",  image:"https://placehold.co/300x300/ecf0f1/000?text=Wedding+Pack", cat:"skin",  brand:"Skin/Costume",price:280,  oldPrice:380,  rating:5, sales:260, badge:"sale", isNew:false, desc:"ชุดแต่งงาน ชาย + หญิง คู่กัน"},
  {id:18, name:"Kafra Points 500 KP",   image:"https://placehold.co/300x300/2980b9/FFF?text=500+KP", cat:"code",  brand:"รหัสเกม",    price:169,  oldPrice:null, rating:5, sales:615, badge:"hot",  isNew:false, desc:"500 Kafra Points สำหรับซื้อไอเทม"},
  {id:19, name:"Kafra Points 1000 KP",  image:"https://placehold.co/300x300/2980b9/FFF?text=1000+KP", cat:"code",  brand:"รหัสเกม",    price:320,  oldPrice:350,  rating:5, sales:540, badge:"hot",  isNew:false, desc:"1000 KP + Bonus 100 KP ฟรี!"},
  {id:20, name:"Mora Coin x10",         image:"https://placehold.co/300x300/7f8c8d/FFF?text=Mora+Coin", cat:"code",  brand:"รหัสเกม",    price:89,   oldPrice:120,  rating:4, sales:198, badge:"sale", isNew:false, desc:"10 Mora Coins แลกไอเทม Mora Village"},
];

const CATEGORIES = [
  {id:"",     label:"🗂️ ทั้งหมด",   color:"#1a1a2e"},
  {id:"card", label:"🃏 Card หายาก", color:"#8B1A1A"},
  {id:"item", label:"⚔️ Equipment",  color:"#1A3A6B"},
  {id:"zeny", label:"💰 Zeny Pack",  color:"#5B6E00"},
  {id:"skin", label:"🎨 Costume",    color:"#5B2D8E"},
  {id:"code", label:"🔑 รหัสเกม",   color:"#006B4B"},
];

/**
 * ==========================================
 * 2. สถานะการทำงาน (STATE)
 * ==========================================
 */
let cart = [];
let activeCategory = "";
let selectedPayment = "transfer";
let orders = [
  {
    id:"ORD-240601", date:"1 มิ.ย. 2568", status:"delivered",
    charName:"KnightOfLight | Server: Odin",
    payment:"พร้อมเพย์",
    items:[
      {name:"GTB Card", image:"https://placehold.co/300x300/C8960C/FFF?text=GTB+Card", qty:1, price:1200},
      {name:"Zeny Pack 5M", image:"https://placehold.co/300x300/f39c12/FFF?text=Zeny+5M", qty:2, price:249}
    ],
    total:1698
  }
];


/**
 * ==========================================
 * 3. ฟังก์ชันหน้าหลักและการแสดงผลสินค้า
 * ==========================================
 */
function createProductCard(p) {
  const badgeMap = {hot:"🔥 ขายดี", new:"✨ ใหม่", sale:"🏷️ Sale", rare:"💫 Rare"};
  return `
    <div class="product-card">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${badgeMap[p.badge]}</span>` : ''}
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-meta">${p.desc}</div>
        <div class="stars">${'⭐'.repeat(p.rating)} <span style="color:#aaa;font-size:11px">(${p.sales})</span></div>
        <div class="product-price">
          <span class="price-main">${p.price.toLocaleString()}฿</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString()}฿</span>` : ''}
        </div>
        <button class="add-cart-btn" onclick="addToCart(${p.id}, event)">🛒 หยิบใส่ตะกร้า</button>
      </div>
    </div>`;
}

function renderGrid(containerId, items) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = items.map(createProductCard).join('');
}

function initHome() {
  const bestsellers = [...PRODUCTS].sort((a, b) => b.sales - a.sales).slice(0, 6);
  renderGrid('bestsellerGrid', bestsellers);

  const newItems = PRODUCTS.filter(p => p.isNew).slice(0, 4);
  renderGrid('newArrivalsGrid', newItems);

  const catGrid = document.getElementById('homeCatGrid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.filter(c => c.id !== '').map(c => `
      <div onclick="filterAndGo('${c.id}')" style="
        background:${c.color};color:#FFD700;border-radius:12px;padding:22px 16px;
        text-align:center;cursor:pointer;font-weight:700;font-size:14px;
        transition:transform .2s,box-shadow .2s;border:1px solid rgba(200,150,12,.3)
      " onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 24px rgba(0,0,0,.2)'"
         onmouseout="this.style.transform='';this.style.boxShadow=''">
        <div style="font-size:28px;margin-bottom:8px">${c.label.split(' ')[0]}</div>
        <div>${c.label.split(' ').slice(1).join(' ')}</div>
      </div>`).join('');
  }
}


/**
 * ==========================================
 * 4. หน้าร้านค้าและระบบตัวกรอง
 * ==========================================
 */
function initShop() {
  renderShopCats();
  applyFilters();
}

function renderShopCats() {
  const el = document.getElementById('shopCats');
  if (!el) return;
  el.innerHTML = CATEGORIES.map(c => `
    <button class="cat-pill ${c.id === activeCategory ? 'active' : ''}" onclick="filterByCategory('${c.id}')">
      ${c.label}
    </button>`).join('');
}

function filterByCategory(id) {
  activeCategory = id;
  renderShopCats();
  applyFilters();
}

function filterAndGo(catId) {
  activeCategory = catId;
  showPage('shop');
}

function applyFilters() {
  const min = parseInt(document.getElementById('minPrice').value) || 0;
  const max = parseInt(document.getElementById('maxPrice').value) || 999999;
  const brand = document.getElementById('brandFilter').value;
  const sort = document.getElementById('sortFilter').value;

  let items = PRODUCTS.filter(p => {
    if (activeCategory && p.cat !== activeCategory) return false;
    if (brand && p.cat !== brand) return false;
    if (p.price < min || p.price > max) return false;
    return true;
  });

  if (sort === 'popular') items.sort((a, b) => b.sales - a.sales);
  else if (sort === 'new') items.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id);
  else if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);

  renderGrid('shopGrid', items);

  const rc = document.getElementById('resultCount');
  if (rc) rc.textContent = `แสดงสินค้า ${items.length} รายการ`;

  updateActiveFilterTags();
}

function updateActiveFilterTags() {
  const el = document.getElementById('activeFilters');
  if (!el) return;
  const tags = [];
  if (activeCategory) {
    const cat = CATEGORIES.find(c => c.id === activeCategory);
    if (cat) tags.push(cat.label);
  }
  el.innerHTML = tags.map(t => `<span class="filter-tag">${t} ✕</span>`).join('');
}


/**
 * ==========================================
 * 5. ระบบตะกร้าสินค้า
 * ==========================================
 */
function addToCart(id, event) {
  const p = PRODUCTS.find(x => x.id === id);
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({...p, qty: 1});
  
  updateCartUI();

  if (event && event.target) {
    const btn = event.target;
    const orig = btn.textContent;
    btn.textContent = '✅ เพิ่มแล้ว!';
    btn.style.background = 'linear-gradient(135deg,#27ae60,#2ecc71)';
    btn.style.color = '#fff';
    btn.style.borderColor = '#27ae60';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = '';
    }, 1200);
  }
}

function updateCartUI() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = totalQty;

  const itemsDiv = document.getElementById('cartItems');
  const footerDiv = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsDiv.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:8px;color:#333">ตะกร้าว่างเปล่า</div>
        <div style="font-size:13px">เพิ่มสินค้าที่ต้องการก่อนนะ</div>
      </div>`;
    footerDiv.innerHTML = '';
    return;
  }

  itemsDiv.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${i.image}" alt="${i.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name}</div>
        <div class="cart-item-price">${(i.price * i.qty).toLocaleString()}฿</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${i.id}, -1)">−</button>
          <span class="qty-num">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeItem(${i.id})" title="ลบ">
            <i class="ti ti-trash"></i>
          </button>
        </div>
      </div>
    </div>`).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  footerDiv.innerHTML = `
    <div style="margin-bottom:12px">
      <div class="summary-row"><span>ยอดรวม</span><span>${subtotal.toLocaleString()}฿</span></div>
      <div class="summary-row"><span>ค่าดำเนินการ</span><span style="color:#27ae60">ฟรี</span></div>
      <div class="summary-row total"><span>ยอดสุทธิ</span><span>${subtotal.toLocaleString()}฿</span></div>
    </div>
    <button class="checkout-btn" onclick="goCheckout()">💳 ไปชำระเงิน →</button>`;
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  }
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}


/**
 * ==========================================
 * 6. ระบบชำระเงิน (Checkout)
 * ==========================================
 */
function goCheckout() {
  if (cart.length === 0) { alert('กรุณาเพิ่มสินค้าในตะกร้าก่อน'); return; }
  toggleCart();
  showPage('checkout');
  renderCheckout();
}

function renderCheckout() {
  const itemsDiv = document.getElementById('checkoutItems');
  const summaryDiv = document.getElementById('checkoutSummary');

  itemsDiv.innerHTML = cart.map(i => `
    <div class="order-item-mini">
      <div class="order-item-emoji"><img src="${i.image}" alt="${i.name}"></div>
      <div style="flex:1">
        <div class="order-item-name">${i.name}</div>
        <div class="order-item-qty">x${i.qty}</div>
      </div>
      <div class="order-item-price">${(i.price * i.qty).toLocaleString()}฿</div>
    </div>`).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  summaryDiv.innerHTML = `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #f0f0f0">
      <div style="display:flex;justify-content:space-between;font-size:13px;color:#888;margin-bottom:6px">
        <span>ยอดรวม</span><span>${total.toLocaleString()}฿</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:13px;color:#888;margin-bottom:6px">
        <span>ค่าดำเนินการ</span><span style="color:#27ae60">ฟรี</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:800;color:#C8960C;
                  padding-top:10px;border-top:1px solid #f0f0f0;margin-top:4px">
        <span>ยอดสุทธิ</span><span>${total.toLocaleString()}฿</span>
      </div>
    </div>`;
}

function selectPayment(el, type) {
  document.querySelectorAll('.payment-opt').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayment = type;
  const qr = document.getElementById('qrBox');
  qr.style.display = (type === 'qr' || type === 'promptpay') ? 'block' : 'none';
}

function placeOrder() {
  const fname = document.getElementById('firstName').value.trim();
  const email = document.getElementById('email').value.trim();
  const charName = document.getElementById('charName').value.trim();

  if (!fname) { alert('กรุณากรอกชื่อ'); return; }
  if (!email) { alert('กรุณากรอกอีเมล'); return; }
  if (!charName) { alert('กรุณากรอกชื่อ Character และ Server'); return; }
  if (cart.length === 0) { alert('ตะกร้าว่างเปล่า'); return; }

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const orderId = 'ORD-' + Date.now().toString().slice(-6);
  const payNames = {transfer:'โอนเงินธนาคาร', qr:'QR Code', promptpay:'พร้อมเพย์'};

  orders.unshift({
    id: orderId,
    date: new Date().toLocaleDateString('th-TH', {day:'numeric', month:'short', year:'numeric'}),
    status: 'processing',
    items: cart.map(i => ({name:i.name, image:i.image, qty:i.qty, price:i.price})),
    total,
    payment: payNames[selectedPayment],
    charName
  });

  const detailsEl = document.getElementById('successDetails');
  detailsEl.innerHTML = [
    ['หมายเลขคำสั่งซื้อ', `<span style="color:#C8960C;font-weight:800">${orderId}</span>`],
    ['ชื่อ Character', charName],
    ['อีเมลรับรหัส', email],
    ['วิธีชำระเงิน', payNames[selectedPayment]],
    ['ยอดสุทธิ', `<span style="color:#C8960C;font-weight:800">${total.toLocaleString()}฿</span>`],
  ].map(([k,v]) => `
    <div class="success-detail-row">
      <span class="success-detail-label">${k}</span>
      <span class="success-detail-val">${v}</span>
    </div>`).join('');

  cart = [];
  updateCartUI();
  showPage('success');
}


/**
 * ==========================================
 * 7. หน้าประวัติคำสั่งซื้อ
 * ==========================================
 */
function renderOrders() {
  const div = document.getElementById('ordersContainer');
  if (!div) return;

  if (orders.length === 0) {
    div.innerHTML = `
      <div style="text-align:center;padding:70px 24px;color:#aaa">
        <div style="font-size:52px;margin-bottom:14px">📦</div>
        <div style="font-size:17px;font-weight:700;color:#555">ยังไม่มีคำสั่งซื้อ</div>
        <div style="font-size:13px;margin-top:6px">สั่งซื้อสินค้าแรกของคุณได้เลย!</div>
        <button class="btn-primary" style="margin-top:20px" onclick="showPage('shop')">🛒 ไปเลือกซื้อ</button>
      </div>`;
    return;
  }

  const statusLabel = {delivered:'✅ จัดส่งแล้ว', processing:'⏳ กำลังดำเนินการ', pending:'🕐 รอยืนยัน'};
  div.innerHTML = orders.map(o => `
    <div class="order-card">
      <div class="order-card-header">
        <div>
          <div class="order-id">${o.id}</div>
          <div class="order-date">${o.date} · ${o.payment}</div>
          <div class="order-char">🎮 ${o.charName}</div>
        </div>
        <span class="order-status status-${o.status}">${statusLabel[o.status]}</span>
      </div>
      <div class="order-items-list">
        ${o.items.map(i => `
          <div class="order-item-row">
            <div class="order-emoji"><img src="${i.image}" alt="${i.name}"></div>
            <div class="order-item-detail">
              <div class="order-item-pname">${i.name}</div>
              <div class="order-item-pqty">จำนวน ${i.qty} ชิ้น</div>
            </div>
            <div class="order-item-pprice">${(i.price * i.qty).toLocaleString()}฿</div>
          </div>`).join('')}
      </div>
      <div class="order-total-row">
        <span>ยอดรวมทั้งหมด</span>
        <span>${o.total.toLocaleString()}฿</span>
      </div>
    </div>`).join('');
}


/**
 * ==========================================
 * 8. การเปลี่ยนหน้า (Routing / Utilities)
 * ==========================================
 */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const navMap = {home: 0, shop: 1, orders: 2};
  if (navMap[id] !== undefined) {
    document.querySelectorAll('.nav-btn')[navMap[id]].classList.add('active');
  }

  if (id === 'shop') initShop();
  if (id === 'orders') renderOrders();
  window.scrollTo(0, 0);
}

function scrollToPromo() {
  const el = document.getElementById('promoSection');
  if (el) el.scrollIntoView({behavior:'smooth'});
}

/**
 * ==========================================
 * 9. INITIALIZATION (เริ่มการทำงาน)
 * ==========================================
 */
document.addEventListener("DOMContentLoaded", () => {
  initHome();
  updateCartUI();
});