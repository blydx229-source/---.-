const items=[
{id:1,name:'Капучино',desc:'Эспрессо, молоко и мягкая пенка',price:260,cat:'coffee',tag:'Классика',img:'assets/images/products/product-01.jpg',recommended:true},
{id:2,name:'Латте',desc:'Нежный, сливочный, сбалансированный',price:290,cat:'coffee',tag:'Любимый',img:'assets/images/products/product-02.jpg',recommended:true},
{id:3,name:'Американо',desc:'Яркий вкус и чистый кофейный характер',price:210,cat:'coffee',tag:'Бодрый',img:'assets/images/products/product-03.jpg',recommended:false},
{id:4,name:'Айс-латте',desc:'Эспрессо, молоко и лёд — свежий глоток',price:310,cat:'cold',tag:'Холодный',img:'assets/images/products/product-04.jpg',recommended:true},
{id:5,name:'Эспрессо-тоник',desc:'Цитрусовая свежесть и кофейная искра',price:330,cat:'cold',tag:'Освежает',img:'assets/images/products/product-05.jpg',recommended:false},
{id:6,name:'Матча-латте',desc:'Зелёная матча и нежное молоко',price:340,cat:'cold',tag:'Матча',img:'assets/images/products/product-06.jpg',recommended:true},
{id:7,name:'Круассан',desc:'Слоёный, хрустящий, свежеиспечённый',price:190,cat:'sweet',tag:'К выпечке',img:'assets/images/products/product-07.jpg',recommended:true},
{id:8,name:'Чизкейк',desc:'Нежная текстура и сливочный вкус',price:320,cat:'sweet',tag:'Десерт',img:'assets/images/products/product-08.jpg',recommended:false},
{id:9,name:'Флэт уайт',desc:'Двойной эспрессо и бархатистое молоко',price:280,cat:'coffee',tag:'Крепкий',img:'assets/images/products/product-09.jpg',recommended:true},
{id:10,name:'Раф ванильный',desc:'Кофе, сливки и нежная ваниль',price:320,cat:'coffee',tag:'Сливочный',img:'assets/images/products/product-10.jpg',recommended:true},
{id:11,name:'Мокка',desc:'Эспрессо, шоколад и молочная пена',price:330,cat:'coffee',tag:'Шоколадный',img:'assets/images/products/product-11.jpg',recommended:false},
{id:12,name:'Какао',desc:'Густой какао с мягким молочным вкусом',price:240,cat:'tea',tag:'Без кофе',img:'assets/images/products/product-12.jpg',recommended:true},
{id:13,name:'Матча-тоник',desc:'Яркая матча и пузырьки тоника',price:350,cat:'cold',tag:'Свежий',img:'assets/images/products/product-13.jpg',recommended:false},
{id:14,name:'Лимонад цитрусовый',desc:'Лимон, апельсин и прохладная газировка',price:260,cat:'cold',tag:'Летний',img:'assets/images/products/product-14.jpg',recommended:true},
{id:15,name:'Брауни',desc:'Шоколадный десерт с насыщенным вкусом',price:260,cat:'sweet',tag:'Десерт',img:'assets/images/products/product-15.jpg',recommended:true},
{id:16,name:'Сэндвич с сыром',desc:'Тёплый сэндвич для небольшого перерыва',price:300,cat:'food',tag:'Перекус',img:'assets/images/products/product-16.jpg',recommended:false}

];
items.forEach(x=>x.price=Math.round((x.price/2)/5)*5);

function fallbackProductImage(img,id){
 const x=byId(id);if(!x)return;const category=x.cat;
 const bg=category==='sweet'?'#f3e2d5':category==='food'?'#e7e8d9':category==='cold'?'#dcebe5':'#e7e3d7';
 const accent=category==='sweet'?'#b76e47':category==='food'?'#6f8b69':category==='cold'?'#5d9b8c':'#1b4638';
 const art=category==='sweet'?`<path d="M115 176 Q120 120 178 118 Q236 120 241 176 Z" fill="#d7a26c" stroke="#fff5e8" stroke-width="8"/><path d="M126 147 Q177 115 229 147" fill="none" stroke="#f7e5c9" stroke-width="9"/><circle cx="154" cy="150" r="7" fill="#5d3526"/><circle cx="192" cy="143" r="7" fill="#5d3526"/>`:
 category==='food'?`<rect x="92" y="110" width="176" height="90" rx="22" fill="#e2bd82" stroke="#fff0ce" stroke-width="8"/><path d="M110 139 L250 139 L250 169 L110 169 Z" fill="#72965e"/><path d="M118 118 L238 118 L238 133 L118 133 Z" fill="#f5e3ad"/>`:
 category==='cold'?`<path d="M127 82 L233 82 L219 224 Q180 242 141 224 Z" fill="#ffffff" opacity=".88"/><path d="M137 132 L223 132 L214 215 Q180 230 147 215 Z" fill="${accent}" opacity=".8"/><path d="M160 103 L205 103 L194 149 L149 149 Z" fill="#ffffff" opacity=".6"/><path d="M190 58 L203 58 L190 128" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>`:
 `<path d="M110 125 Q110 95 142 95 L218 95 Q250 95 250 125 L238 204 Q180 225 122 204 Z" fill="#fffdf7" stroke="#d5d7ce" stroke-width="7"/><path d="M126 143 Q180 165 234 143 L229 198 Q180 215 131 198 Z" fill="${accent}"/><path d="M139 91 Q180 65 221 91" fill="none" stroke="#b88a5d" stroke-width="10" stroke-linecap="round"/>`;
 const title=x.name.replace(/[<&>]/g,'');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300"><rect width="360" height="300" rx="24" fill="${bg}"/><circle cx="180" cy="145" r="112" fill="#fff" opacity=".28"/>${art}<text x="180" y="263" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="${accent}">${title}</text></svg>`;
 img.onerror=null;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);img.classList.add('fallback-image');
}

const money=n=>n.toLocaleString('ru-RU')+' ₽';
const getSaved=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch(e){return fallback}};
let cart=getSaved('itMoscowCoffeeCart',[]);
if(!Array.isArray(cart))cart=[];
let favorites=getSaved('itMoscowCoffeeFavorites',[]);
let recent=getSaved('itMoscowCoffeeRecent',[]);
let category='all',view='menu',activeProduct=null;
const products=document.getElementById('products');
const byId=id=>items.find(x=>x.id===Number(id));
const save=()=>{localStorage.setItem('itMoscowCoffeeCart',JSON.stringify(cart));localStorage.setItem('itMoscowCoffeeFavorites',JSON.stringify(favorites));localStorage.setItem('itMoscowCoffeeRecent',JSON.stringify(recent))};
function showToast(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),1700)}
function visibleItems(){let list=items.filter(x=>category==='all'||x.cat===category);if(view==='recommended')list=list.filter(x=>x.recommended);if(view==='recent')list=list.filter(x=>recent.includes(x.id)).sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));if(view==='favorites')list=list.filter(x=>favorites.includes(x.id));return list}
function render(){if(!products)return;const shown=visibleItems();products.innerHTML=shown.length?shown.map(x=>`<article class="product" data-product="${x.id}" tabindex="0" role="button" aria-label="Подробнее: ${x.name}"><button class="favorite-btn ${favorites.includes(x.id)?'active':''}" data-fav="${x.id}" aria-label="Добавить в избранное">${favorites.includes(x.id)?'♥':'♡'}</button><div class="product-img"><img src="${x.img}" alt="${x.name}" loading="lazy" onerror="fallbackProductImage(this,${x.id})"><span class="tag">${x.tag}</span></div><div class="product-info"><h3>${x.name}</h3><p>${x.desc}</p><div class="product-bottom"><span class="price">${money(x.price)}</span><button class="add" data-add="${x.id}" aria-label="Настроить ${x.name}">+</button></div></div></article>`).join(''):'<div class="cart-empty">Здесь пока пусто. Отметь напитки сердечком или открой меню.</div>';
products.querySelectorAll('[data-product]').forEach(card=>{card.addEventListener('click',()=>openProduct(Number(card.dataset.product)));card.addEventListener('keydown',e=>{if(e.key==='Enter')openProduct(Number(card.dataset.product))})});
products.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openProduct(Number(b.dataset.add))}));
products.querySelectorAll('[data-fav]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();toggleFavorite(Number(b.dataset.fav))}))}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[id,...favorites];save();render()}
function setView(next){view=next;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));render()}
const standardRecipe=()=>({flavor:'',syrup:'',ice:'none',milk:'0:Обычное',cream:'0',tea:'',topping:'',sweet:'',personalCup:false,size:'0:Обычный'});
let recipe=standardRecipe();
function applyRecipeToForm(){const map={optFlavor:'flavor',optSyrup:'syrup',optMilk:'milk',optCream:'cream',optTea:'tea',optTopping:'topping',optSweet:'sweet',optSize:'size'};Object.entries(map).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.value=recipe[key]});document.querySelectorAll('[data-ice]').forEach(b=>b.classList.toggle('active',b.dataset.ice===recipe.ice));const cup=document.getElementById('optPersonalCup');if(cup)cup.checked=recipe.personalCup;updateDetailPrice();updateRecipeSummary()}
const isDrink=x=>['coffee','cold','tea'].includes(x.cat);
function openProduct(id,savedRecipe=null){const x=byId(id);if(!x)return;activeProduct=id;const drink=isDrink(x);recipe=drink&&savedRecipe?{...standardRecipe(),...savedRecipe}:standardRecipe();recent=[id,...recent.filter(n=>n!==id)].slice(0,8);save();document.getElementById('detailName').textContent=x.name;document.getElementById('detailDesc').textContent=x.desc;document.getElementById('detailTag').textContent=x.tag;const detailImg=document.getElementById('detailImg');detailImg.src=x.img;detailImg.alt=x.name;detailImg.onerror=()=>fallbackProductImage(detailImg,x.id);document.getElementById('configTitle').textContent='Настрой рецепт '+x.name.toLowerCase();document.getElementById('openCustomize').hidden=!drink;document.getElementById('detailAdd').textContent='Добавить в корзину';document.getElementById('recipeSummary').textContent=drink?'Стандартный рецепт':'Без дополнительных настроек';applyRecipeToForm();refreshRecipe();document.getElementById('productOverlay').classList.add('open')}
function readOptions(){let extra=0,parts=[];const priceName=(value)=>{if(!value)return null;const [price,...name]=value.split(':');return{price:Number(price)||0,name:name.join(':')}};for(const [key,label] of [['flavor','Вкус'],['syrup','Сироп'],['milk','Молоко'],['tea','Чай'],['topping','Добавка'],['sweet','Подсластитель'],['size','Размер']]){const v=recipe[key],parsed=priceName(v);if(parsed){extra+=parsed.price;if(parsed.name&&!['Обычное','Обычный','Без молока'].includes(parsed.name))parts.push(label+': '+parsed.name)}}const cream=Number(recipe.cream)||0;if(cream){extra+=cream;parts.push('Сливки')}if(recipe.ice==='regular')parts.push('Лёд');if(recipe.ice==='extra')parts.push('Больше льда');if(recipe.personalCup)parts.push('Персональная чашка');return{extra,parts,recipe:{...recipe}}}
function updateRecipeSummary(){const summary=document.getElementById('recipeSummary');if(!summary)return;const o=readOptions();summary.textContent=o.parts.length?o.parts.join(' · '):'Стандартный рецепт'}
function updateDetailPrice(){if(activeProduct===null)return;const x=byId(activeProduct),o=readOptions();document.getElementById('detailPrice').textContent=money(x.price+o.extra)}
function refreshRecipe(){updateDetailPrice();updateRecipeSummary()}
function setRecipeValue(id,key){const el=document.getElementById(id);if(el)el.addEventListener('change',()=>{recipe[key]=el.type==='checkbox'?el.checked:el.value;refreshRecipe()})}
function addToCart(id,options={extra:0,parts:[]}){const x=byId(id);if(!x)return;const signature=id+'|'+JSON.stringify(options.recipe||{});let line=cart.find(i=>i.signature===signature);if(line)line.qty++;else cart.push({signature,id,qty:1,extra:options.extra,parts:options.parts,recipe:options.recipe||{}});save();updateCart();showToast('Добавлено в корзину')}
function updateCart(){const count=cart.reduce((a,b)=>a+b.qty,0);document.getElementById('cartCount').textContent=count;const lines=document.getElementById('cartLines');if(!cart.length){lines.innerHTML='<div class="cart-empty">Корзина пока пустая.<br>Выбери что-нибудь вкусное в меню ☕</div>'}else{lines.innerHTML=cart.map((line,index)=>{const x=byId(line.id);const unit=x.price+line.extra;return `<div class="cart-line"><img class="cart-thumb" src="${x.img}" alt="${x.name}" onerror="fallbackProductImage(this,${x.id})"><div class="cart-line-info"><button class="cart-open" data-cart-open="${index}" type="button"><span class="cart-line-title">${x.name}</span><span class="cart-open-hint">Описание и рецепт ↗</span></button><div class="cart-line-sub">${money(unit)} × ${line.qty} = ${money(unit*line.qty)}</div>${line.parts.length?`<div class="cart-config">${line.parts.join(' · ')}</div>`:''}</div><div class="qty"><button data-qty="${index}" data-delta="-1" aria-label="Уменьшить">−</button><span>${line.qty}</span><button data-qty="${index}" data-delta="1" aria-label="Увеличить">+</button><button class="cart-remove" data-remove="${index}" aria-label="Удалить">×</button></div></div>`}).join('')}
const total=cart.reduce((sum,line)=>sum+(byId(line.id).price+line.extra)*line.qty,0);document.getElementById('cartTotal').textContent=money(total);
lines.querySelectorAll('.cart-thumb').forEach((img,index)=>img.onclick=()=>{const line=cart[index];if(line){document.getElementById('cartOverlay').classList.remove('open');openProduct(line.id,line.recipe||null)}});
lines.querySelectorAll('[data-cart-open]').forEach(b=>b.onclick=()=>{const line=cart[Number(b.dataset.cartOpen)];if(line){document.getElementById('cartOverlay').classList.remove('open');openProduct(line.id,line.recipe||null)}});
lines.querySelectorAll('[data-qty]').forEach(b=>b.onclick=()=>{const line=cart[Number(b.dataset.qty)];line.qty+=Number(b.dataset.delta);if(line.qty<=0)cart.splice(Number(b.dataset.qty),1);save();updateCart()});
lines.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.remove),1);save();updateCart()})}
document.getElementById('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;category=b.dataset.cat;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));render()});
document.getElementById('menuSwitch').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)setView(b.dataset.view)});
['optFlavor','optSyrup','optMilk','optCream','optTea','optTopping','optSweet','optSize'].forEach((id,i)=>setRecipeValue(id,['flavor','syrup','milk','cream','tea','topping','sweet','size'][i]));
document.querySelectorAll('[data-ice]').forEach(b=>b.onclick=()=>{recipe.ice=b.dataset.ice;document.querySelectorAll('[data-ice]').forEach(x=>x.classList.toggle('active',x===b));refreshRecipe()});
setRecipeValue('optPersonalCup','personalCup');
document.getElementById('openCustomize').onclick=()=>{applyRecipeToForm();document.getElementById('configOverlay').classList.add('open')};
document.getElementById('configBack').onclick=()=>document.getElementById('configOverlay').classList.remove('open');
document.getElementById('configDone').onclick=()=>{refreshRecipe();document.getElementById('configOverlay').classList.remove('open')};
document.getElementById('resetRecipe').onclick=()=>{recipe=standardRecipe();applyRecipeToForm();showToast('Стандартный рецепт восстановлен')};
document.getElementById('detailAdd').onclick=()=>{if(activeProduct!==null){const x=byId(activeProduct);addToCart(activeProduct,isDrink(x)?readOptions():{extra:0,parts:[],recipe:{}})}document.getElementById('productOverlay').classList.remove('open')};
document.getElementById('bag').onclick=()=>{updateCart();document.getElementById('cartOverlay').classList.add('open')};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.overlay').classList.remove('open'));
document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.overlay.open').forEach(o=>o.classList.remove('open'))});
document.getElementById('checkout').onclick=()=>{if(!cart.length){showToast('Корзина пока пустая');return}document.getElementById('checkoutTotal').textContent=document.getElementById('cartTotal').textContent;document.getElementById('orderName').value=getSaved('itMoscowCoffeeProfile',{}).name||'';document.getElementById('cartOverlay').classList.remove('open');document.getElementById('checkoutOverlay').classList.add('open')};

// Replace native selects with attractive, fully clickable choice chips.
function enhanceSelect(select){
 if(!select||select.dataset.enhanced)return;select.dataset.enhanced='1';
 const holder=document.createElement('div');holder.className='select-chips';holder.setAttribute('role','group');holder.setAttribute('aria-label',select.closest('.custom-row')?.querySelector('span')?.textContent||'Выбор');
 Array.from(select.options).forEach(option=>{
  const btn=document.createElement('button');btn.type='button';btn.className='choice-pill';btn.textContent=option.textContent;btn.dataset.value=option.value;
  btn.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));holder.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn))});
  holder.appendChild(btn);
 });
 select.classList.add('native-select-hidden');select.insertAdjacentElement('afterend',holder);
 const sync=()=>holder.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.value===select.value));
 select.addEventListener('change',sync);sync();
}
document.querySelectorAll('.config-dialog select').forEach(enhanceSelect);
function syncAllChoiceChips(){document.querySelectorAll('.config-dialog select').forEach(sel=>{const h=sel.nextElementSibling;if(h?.classList.contains('select-chips'))h.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.value===sel.value))})}
const oldApply=applyRecipeToForm;
applyRecipeToForm=function(){oldApply();syncAllChoiceChips()};
document.querySelectorAll('.payment-option input').forEach(input=>input.addEventListener('change',()=>document.querySelectorAll('.payment-option').forEach(label=>label.classList.toggle('active',label.querySelector('input').checked))));
const profileKey='itMoscowCoffeeProfile',ordersKey='itMoscowCoffeeOrders';
function showProfile(){const data=getSaved(profileKey,{});['Name','Email','Phone'].forEach(suffix=>{const el=document.getElementById('profile'+suffix);if(el)el.value=data[suffix.toLowerCase()]||''});renderOrderHistory();document.getElementById('profileOverlay').classList.add('open')}
function renderOrderHistory(){const list=document.getElementById('orderHistory');if(!list)return;const orders=getSaved(ordersKey,[]);list.innerHTML=orders.length?orders.slice().reverse().map(o=>`<div class="history-item"><b>${o.id}</b><span>${o.date}</span><p>${o.items}</p><strong>${money(o.total)}</strong><small>Оплата: ${o.payment}</small></div>`).join(''):'<p class="cart-empty">Пока заказов нет.</p>'}
document.getElementById('profileOpen').onclick=showProfile;
document.getElementById('profileClose').onclick=()=>document.getElementById('profileOverlay').classList.remove('open');
document.getElementById('saveProfile').onclick=()=>{const data={name:document.getElementById('profileName').value.trim(),email:document.getElementById('profileEmail').value.trim(),phone:document.getElementById('profilePhone').value.trim()};localStorage.setItem(profileKey,JSON.stringify(data));showToast('Профиль сохранён')};
document.getElementById('confirmOrder').onclick=()=>{if(!cart.length)return;const payment=document.querySelector('input[name="payment"]:checked')?.value||'Картой на кассе';const name=document.getElementById('orderName').value.trim();const total=cart.reduce((sum,line)=>sum+(byId(line.id).price+line.extra)*line.qty,0);const orders=getSaved(ordersKey,[]);orders.push({id:'Заказ №'+String(orders.length+1).padStart(3,'0'),date:new Date().toLocaleString('ru-RU'),items:cart.map(line=>`${byId(line.id).name} × ${line.qty}`).join(', '),total,payment,name});localStorage.setItem(ordersKey,JSON.stringify(orders));cart=[];save();updateCart();document.getElementById('checkoutOverlay').classList.remove('open');showToast('Заказ оформлен в демо-режиме')};

updateCart();render();
