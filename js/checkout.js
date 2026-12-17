(function () {
  "use strict";
  const draftKey="adoure-checkout-draft";
  function summary(){
    const root=document.querySelector("#checkout-summary");if(!root)return;
    const items=window.AdoureCart.read(),t=window.AdoureCart.totals(items);
    root.innerHTML=`<h2>Your selection</h2>${items.map(item=>{const p=window.Adoure.products.find(product=>product.id===item.id);return p?`<div class="summary-line"><span>${window.Adoure.esc(p.name)} · ${item.size} × ${item.quantity}</span><strong>${window.Adoure.money(p.price*item.quantity)}</strong></div>`:"";}).join("")}<div class="summary-line"><span>Subtotal</span><strong>${window.Adoure.money(t.subtotal)}</strong></div><div class="summary-line"><span>Delivery</span><strong>${t.shipping?window.Adoure.money(t.shipping):"Complimentary"}</strong></div><div class="summary-line summary-total"><span>Total</span><strong>${window.Adoure.money(t.total)}</strong></div><p style="font-size:.72rem">Demo summary only. Nothing will be charged or dispatched.</p>`;
    const submit=document.querySelector("#checkout-form button[type=submit]");
    if(submit)submit.disabled=!items.length;
    if(!items.length)root.insertAdjacentHTML("beforeend",'<a class="btn btn-outline" href="shop.html">Explore fragrances</a>');
  }
  document.addEventListener("input",event=>{if(event.target.form?.id==="checkout-form"){const data=Object.fromEntries(new FormData(event.target.form));localStorage.setItem(draftKey,JSON.stringify(data));}});
  document.addEventListener("DOMContentLoaded",()=>{
    const form=document.querySelector("#checkout-form");summary();
    if(form){
      const saved=JSON.parse(localStorage.getItem(draftKey)||"{}");
      Object.entries(saved).forEach(([name,value])=>{const control=form.elements.namedItem(name);if(control&&control.type!=="radio")control.value=value;});
      if(saved.payment){const radio=form.querySelector(`[name="payment"][value="${CSS.escape(saved.payment)}"]`);if(radio)radio.checked=true;}
    }
  });
  document.addEventListener("click",event=>{if(event.target.closest("[data-add], [data-cart-step], [data-remove-cart]"))summary();});
  document.addEventListener("submit",event=>{
    if(event.target.id!=="checkout-form")return;
    event.preventDefault();
    if(!event.target.reportValidity())return;
    const items=window.AdoureCart.read();
    if(!items.length){window.Adoure.toast("Your bag is empty.");return;}
    const t=window.AdoureCart.totals(items);
    const order={reference:`AD-${Date.now().toString().slice(-7)}`,createdAt:new Date().toISOString(),items,total:t.total,payment:new FormData(event.target).get("payment")};
    localStorage.setItem("adoure-last-demo-order",JSON.stringify(order));
    window.AdoureCart.save([]);
    localStorage.removeItem(draftKey);
    document.querySelector("#page-content").innerHTML=`<section class="wrap order-confirmation"><span class="eyebrow">Demo order confirmed</span><h1>Thank you for exploring Adoure.</h1><p>Your sample reference is <strong>${window.Adoure.esc(order.reference)}</strong>. This is a local demonstration only: no order was sent, payment was taken or parcel arranged.</p><p>Total shown: <strong>${window.Adoure.money(order.total)}</strong></p><a class="btn" href="shop.html">Continue exploring</a></section>`;
    window.scrollTo({top:0,behavior:"smooth"});
  });
})();
