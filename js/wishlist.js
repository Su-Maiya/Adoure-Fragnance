(function () {
  "use strict";
  const key="adoure-wishlist";
  function read(){return JSON.parse(localStorage.getItem(key)||"[]");}
  function save(ids){localStorage.setItem(key,JSON.stringify(ids));window.Adoure.updateCounts();render();}
  function render(){
    const grid=document.querySelector("#wishlist-grid");if(!grid)return;
    const items=read().map(id=>window.Adoure.products.find(product=>product.id===id)).filter(Boolean);
    grid.innerHTML=items.length?items.map(p=>`<div>${window.Adoure.card(p)}<button class="btn btn-outline btn-small" style="width:100%;margin-top:8px" type="button" data-move-wishlist="${p.id}" ${p.stock?"":"disabled"}>Move to bag</button></div>`).join(""):`<div class="empty-state" style="grid-column:1/-1"><h2>Nothing saved just yet.</h2><p>When a fragrance speaks to you, keep it here.</p><a class="btn" href="shop.html">Explore fragrances</a></div>`;
  }
  document.addEventListener("click",event=>{
    const button=event.target.closest("[data-wishlist]");
    if(button){const id=button.dataset.wishlist,ids=read();const exists=ids.includes(id);save(exists?ids.filter(item=>item!==id):[...ids,id]);window.Adoure.toast(exists?"Removed from your wishlist.":"Saved to your wishlist.");}
    const move=event.target.closest("[data-move-wishlist]");
    if(move){window.AdoureCart.add(move.dataset.moveWishlist,"50ml",1);save(read().filter(id=>id!==move.dataset.moveWishlist));}
    const remove=event.target.closest("[data-remove-wishlist]");
    if(remove)save(read().filter(id=>id!==remove.dataset.removeWishlist));
  });
  window.AdoureWishlist={read,save,render};
  document.addEventListener("DOMContentLoaded",render);
})();
