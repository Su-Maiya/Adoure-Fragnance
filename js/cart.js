(function () {
  "use strict";
  const key="adoure-cart";
  function read(){return JSON.parse(localStorage.getItem(key)||"[]");}
  function save(items){localStorage.setItem(key,JSON.stringify(items));window.Adoure.updateCounts();render();}
  function add(id,size,quantity){
    const product=window.Adoure.products.find(item=>item.id===id);
    if(!product||!product.stock){window.Adoure.toast("This fragrance is currently unavailable.");return;}
    const items=read();
    const existing=items.find(item=>item.id===id&&item.size===size);
    if(existing)existing.quantity=Math.min(10,existing.quantity+quantity);
    else items.push({id,size,quantity:Math.max(1,Math.min(10,quantity))});
    save(items);window.Adoure.toast(`${product.name} added to your bag.`);
  }
  function totals(items){
    const subtotal=items.reduce((sum,item)=>{const p=window.Adoure.products.find(product=>product.id===item.id);return sum+(p?p.price*item.quantity:0);},0);
    return {subtotal,shipping:subtotal===0||subtotal>=15000?0:250,total:subtotal+(subtotal===0?0:subtotal>=15000?0:250)};
  }
  function render(){
    const root=document.querySelector("#cart-items"),summary=document.querySelector("#cart-summary");
    if(!root||!summary)return;
    const items=read().filter(item=>window.Adoure.products.some(product=>product.id===item.id));
    if(!items.length){root.innerHTML=`<div class="empty-state"><h2>Your bag is taking a quiet moment.</h2><p>Explore the collection and find a scent that feels like you.</p><a class="btn" href="shop.html">Explore fragrances</a></div>`;summary.innerHTML="";return;}
    root.innerHTML=items.map(item=>{const p=window.Adoure.products.find(product=>product.id===item.id);return `<article class="cart-row"><a href="product.html?id=${encodeURIComponent(p.id)}"><img src="${window.Adoure.esc(p.image)}" alt="${window.Adoure.esc(p.name)} demo image" loading="lazy"></a><div><h3><a href="product.html?id=${encodeURIComponent(p.id)}">${window.Adoure.esc(p.name)}</a></h3><p>${window.Adoure.esc(item.size)} · ${window.Adoure.esc(p.category)} · Demo</p><div class="quantity-control"><button type="button" data-cart-step="-1" data-id="${p.id}" data-size="${item.size}" aria-label="Decrease ${window.Adoure.esc(p.name)} quantity">−</button><input value="${item.quantity}" type="number" min="1" max="10" aria-label="Quantity" data-cart-quantity data-id="${p.id}" data-size="${item.size}"><button type="button" data-cart-step="1" data-id="${p.id}" data-size="${item.size}" aria-label="Increase ${window.Adoure.esc(p.name)} quantity">+</button></div><button class="text-link" type="button" data-remove-cart="${p.id}" data-size="${item.size}">Remove</button></div><div class="cart-row-end"><strong>${window.Adoure.money(p.price*item.quantity)}</strong><small>${window.Adoure.money(p.price)} each</small></div></article>`;}).join("");
    const t=totals(items);
    summary.innerHTML=`<h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><strong>${window.Adoure.money(t.subtotal)}</strong></div><div class="summary-line"><span>Delivery</span><strong>${t.shipping?window.Adoure.money(t.shipping):"Complimentary"}</strong></div><div class="summary-line summary-total"><span>Total</span><strong>${window.Adoure.money(t.total)}</strong></div><p style="font-size:.72rem">Demo pricing · Free delivery over PKR 15,000.</p><a class="btn btn-gold" href="checkout.html">Continue to checkout</a><a class="btn btn-outline" href="shop.html">Keep exploring</a>`;
  }
  document.addEventListener("click",event=>{
    const addButton=event.target.closest("[data-add]");
    if(addButton){const size=document.querySelector("#product-size")?.value||"50ml";const quantity=Number(document.querySelector("#product-qty")?.value||1);add(addButton.dataset.add,size,quantity);}
    const step=event.target.closest("[data-cart-step]");
    if(step){const items=read();const item=items.find(entry=>entry.id===step.dataset.id&&entry.size===step.dataset.size);if(!item)return;item.quantity+=Number(step.dataset.cartStep);if(item.quantity<1)items.splice(items.indexOf(item),1);if(item.quantity>10)item.quantity=10;save(items);}
    const remove=event.target.closest("[data-remove-cart]");
    if(remove)save(read().filter(item=>!(item.id===remove.dataset.removeCart&&item.size===remove.dataset.size)));
  });
  document.addEventListener("change",event=>{
    if(!event.target.matches("[data-cart-quantity]"))return;
    const items=read(),item=items.find(entry=>entry.id===event.target.dataset.id&&entry.size===event.target.dataset.size);
    if(item){item.quantity=Math.max(1,Math.min(10,Number(event.target.value)||1));save(items);}
  });
  window.AdoureCart={read,save,add,totals,render};
  document.addEventListener("DOMContentLoaded",render);
})();
