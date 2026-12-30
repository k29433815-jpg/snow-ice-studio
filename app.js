const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'NT$ '+n.toLocaleString('zh-TW');
const toppings={'珍珠':0,'芋圓':15,'椰果':10};
const milkOptions={'不淋':0,'淋煉乳':10};
const categories=['全部','芒果雪花冰','紅豆雪花冰','加點配料'];
const statuses=['待確認','製作中','可取餐','已完成'];
const backgrounds=['#f8e7b9','#e8efd7','#f5dfd5','#ebdcd5','#dbe8cf','#e7dcef','#ecdfce','#e8dff0','#dbece1'];
let category='全部',selection=null,cart=[];
try{
  const saved=JSON.parse(localStorage.getItem('snowice-cart')||'[]');
  if(Array.isArray(saved))cart=saved.filter(i=>menuData.some(m=>m.id===i.id)&&Object.hasOwn(toppings,i.topping)&&Object.hasOwn(milkOptions,i.milk)&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=20);
}catch{}
function unit(i){return menuData.find(m=>m.id===i.id).price+toppings[i.topping]+milkOptions[i.milk]}
function persist(){localStorage.setItem('snowice-cart',JSON.stringify(cart));$('#cartCount').textContent=cart.reduce((n,i)=>n+i.qty,0)}
let toastTimer;
function toast(msg){$('#toast').textContent=msg;$('#toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').style.display='none',2200)}
function artPanel(m){return `<div class="art-panel" style="--art-bg:${backgrounds[m.id-1]}"><span class="art-tag">${m.category}</span>${iceArt(m.style)}</div>`}
function renderMenu(){
  $('#tabs').innerHTML=categories.map(c=>`<button class="tab ${category===c?'active':''}" data-category="${c}" aria-pressed="${category===c}">${c}<span>${c==='全部'?menuData.length:menuData.filter(m=>m.category===c).length}</span></button>`).join('');
  $('#menuGrid').innerHTML=menuData.filter(m=>category==='全部'||m.category===category).map(m=>`
    <article class="food-card" data-product="${m.id}">${artPanel(m)}
      <div class="card-body"><h3>${m.name}</h3><p>${m.desc}</p>
      <div class="card-bottom"><span class="price">${money(m.price)}</span><button class="add-button" data-open="${m.id}" aria-label="客製 ${m.name}">＋ 客製</button></div></div>
    </article>`).join('');
}
function quantity(q,kind,index=''){
  return `<div class="quantity"><button type="button" data-qty="${kind}" data-index="${index}" data-delta="-1" aria-label="減少數量">−</button><span>${q}</span><button type="button" data-qty="${kind}" data-index="${index}" data-delta="1" aria-label="增加數量">＋</button></div>`;
}
function choices(label,key,options){
  return `<fieldset class="option-group"><legend>${label}</legend><div class="choices">${Object.entries(options).map(([v,fee])=>`<button type="button" class="choice ${selection[key]===v?'selected':''}" data-option="${key}" data-value="${v}" aria-pressed="${selection[key]===v}">${v}${fee?' +'+fee:''}</button>`).join('')}</div></fieldset>`;
}
function renderProduct(){
  const m=menuData.find(x=>x.id===selection.id);
  $('#productContent').innerHTML=`<button class="close modal-close" data-close="productDialog" aria-label="關閉">×</button>
    ${artPanel(m)}<div class="modal-body"><h2>${m.name}</h2><p class="muted">${m.desc}</p>
    ${choices('配料三選一','topping',toppings)}${choices('是否淋煉乳','milk',milkOptions)}
    <fieldset class="option-group"><legend>數量</legend>${quantity(selection.qty,'product')}</fieldset>
    <div class="modal-action"><button class="primary" id="addToCart">加入購物車 · ${money(unit(selection)*selection.qty)}</button></div></div>`;
}
function openProduct(id){
  if(!menuData.some(m=>m.id===id))return;
  selection={id,topping:'珍珠',milk:'不淋',qty:1};renderProduct();$('#productDialog').showModal();
}
function addCart(){
  const found=cart.find(i=>i.id===selection.id&&i.topping===selection.topping&&i.milk===selection.milk);
  if(found&&found.qty+selection.qty>20){toast('同一品項最多 20 份');return}
  if(found)found.qty+=selection.qty;else cart.push({...selection});
  persist();$('#productDialog').close();toast('已加入購物車');
}
function localDate(d){const pad=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`}
function renderCart(){
  $('#cartItems').innerHTML=cart.length?cart.map((i,index)=>{
    const m=menuData.find(x=>x.id===i.id);
    return `<div class="cart-item"><h3>${m.name}</h3><p>配料：${i.topping} · 煉乳：${i.milk}</p><p>單價 ${money(unit(i))}</p>
      <div class="card-bottom">${quantity(i.qty,'cart',index)}<strong class="price">${money(unit(i)*i.qty)}</strong><button class="remove" data-remove="${index}">刪除</button></div></div>`;
  }).join(''):'<p class="empty">購物車還沒有餐點，先挑一碗吧。</p>';
  $('#cartTotal').textContent=money(cart.reduce((n,i)=>n+unit(i)*i.qty,0));$('#checkoutForm').hidden=!cart.length;
}
function openCart(){
  $('#orderSuccess').hidden=true;$('#checkoutError').textContent='';renderCart();
  const input=$('#checkoutForm [name=pickup]');input.min=localDate(new Date(Date.now()+60000));
  if(!input.value)input.value=localDate(new Date(Date.now()+30*60000));
  $('#cartDialog').showModal();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(b?.dataset.close){$('#'+b.dataset.close).close();return}
  if(b?.dataset.category){category=b.dataset.category;renderMenu();return}
  if(b?.dataset.open){openProduct(Number(b.dataset.open));return}
  if(b?.dataset.option){selection[b.dataset.option]=b.dataset.value;renderProduct();return}
  if(b?.dataset.qty){
    const d=Number(b.dataset.delta);
    if(b.dataset.qty==='product'){selection.qty=Math.max(1,Math.min(20,selection.qty+d));renderProduct()}
    else{const i=cart[Number(b.dataset.index)];if(i)i.qty=Math.max(1,Math.min(20,i.qty+d));persist();renderCart()}
    return;
  }
  if(b?.dataset.remove!==undefined){cart.splice(Number(b.dataset.remove),1);persist();renderCart();return}
  if(b?.id==='addToCart'){addCart();return}
  const card=e.target.closest('[data-product]');if(card)openProduct(Number(card.dataset.product));
});
$('#cartButton').addEventListener('click',openCart);
$('#checkoutForm').addEventListener('submit',e=>{
  e.preventDefault();if(!cart.length)return;
  const form=e.currentTarget,data=Object.fromEntries(new FormData(form));
  $('#checkoutError').textContent='';
  if(!data.name.trim()||!/^09[0-9]{8}$/.test(data.phone)||!Number.isFinite(new Date(data.pickup).getTime())||new Date(data.pickup).getTime()<Date.now()){
    $('#checkoutError').textContent='請填寫姓名、正確的 10 碼手機與未來取餐時間。';return;
  }
  try{
    const items=cart.map(i=>({...i,name:menuData.find(m=>m.id===i.id).name,unit:unit(i)}));
    const total=items.reduce((s,i)=>s+i.unit*i.qty,0);
    const id='SI'+Date.now().toString(36).toUpperCase();
    const order={id,name:data.name.trim(),phone:data.phone,pickup:data.pickup,items,total,status:'待確認',created:new Date().toISOString()};
    saveLocalOrders([order,...readLocalOrders()]);cart=[];persist();renderCart();$('#cartItems').innerHTML='';form.hidden=true;
    $('#orderSuccess').innerHTML=`<div class="panel"><h2>訂單已送出</h2><p>訂單編號 ${esc(id)}</p><p>合計 ${money(total)}，到店付款。</p><button class="primary modal-action" data-close="cartDialog">繼續逛菜單</button></div>`;
    $('#orderSuccess').hidden=false;form.reset();
  }catch(err){$('#checkoutError').textContent='無法儲存訂單，請確認瀏覽器允許本機儲存。'}
});
function showLogin(){$('#loginPanel').hidden=false;$('#ordersPanel').hidden=true}
function renderOrders(){
  const orders=readLocalOrders();
  $('#loginPanel').hidden=true;$('#ordersPanel').hidden=false;
  $('#orderSummary').textContent=`共 ${orders.length} 筆訂單 · 營業額 ${money(orders.reduce((s,o)=>s+o.total,0))}`;
  $('#orderList').innerHTML=orders.length?orders.map(o=>`<article class="order-card">
    <div class="order-meta"><div><h3>訂單 ${esc(o.id)}</h3><p>下單時間 ${esc(new Date(o.created).toLocaleString('zh-TW'))}</p><p>${esc(o.name)} · ${esc(o.phone)}</p><p>取餐時間 ${esc(o.pickup.replace('T',' '))}</p></div>
    <label>製作狀態<select data-status-id="${esc(o.id)}">${statuses.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></label></div>
    <div class="order-lines">${o.items.map(i=>`<p>${esc(i.name)} × ${i.qty} · 配料 ${esc(i.topping)} · 煉乳 ${esc(i.milk)} · ${money(i.unit*i.qty)}</p>`).join('')}</div>
    <strong class="price">${money(o.total)}</strong> <span class="muted">· 到店付款</span></article>`).join(''):'<div class="panel empty">目前尚無訂單。</div>';
}
function loadOrders(){if(sessionStorage.getItem('snowice-login')==='yes')renderOrders();else showLogin()}
$('#loginForm').addEventListener('submit',e=>{
  e.preventDefault();const form=e.currentTarget,data=Object.fromEntries(new FormData(form));
  if(data.username!==demoAccount.username||data.password!==demoAccount.password){$('#loginError').textContent='帳號或密碼錯誤。';return}
  sessionStorage.setItem('snowice-login','yes');$('#loginError').textContent='';form.reset();loadOrders();
});
$('#refreshOrders').addEventListener('click',loadOrders);
$('#logout').addEventListener('click',()=>{sessionStorage.removeItem('snowice-login');showLogin();toast('已登出')});
$('#orderList').addEventListener('change',e=>{
  if(!e.target.dataset.statusId||sessionStorage.getItem('snowice-login')!=='yes')return;
  const orders=readLocalOrders(),o=orders.find(x=>x.id===e.target.dataset.statusId);
  if(o&&statuses.includes(e.target.value)){o.status=e.target.value;saveLocalOrders(orders);toast('狀態已更新');renderOrders()}
});
function route(){
  const admin=location.hash==='#admin';
  $('#shopView').hidden=admin;$('#adminView').hidden=!admin;$('#cartButton').hidden=admin;
  $('#shopLink').classList.toggle('active',!admin);$('#adminLink').classList.toggle('active',admin);
  if(admin)loadOrders();else if(location.hash==='#menu')requestAnimationFrame(()=>$('#menu').scrollIntoView());else window.scrollTo(0,0);
}
$('#logo').innerHTML=logoArt;$('#heroArt').innerHTML=iceArt('mango',true);
renderMenu();persist();window.addEventListener('hashchange',route);window.addEventListener('storage',()=>{if(location.hash==='#admin')loadOrders()});route();
