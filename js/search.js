(function () {
  "use strict";
  const page=document.body.dataset.page;
  const pageCategory={men:"Men",women:"Women",unisex:"Unisex",luxury:"Luxury"};
  const inputPrice=document.querySelector('[data-filter="price"]');
  const priceOutput=document.querySelector("#price-output");
  function render(){
    const grid=document.querySelector("#listing-grid");if(!grid)return;
    const params=new URLSearchParams(location.search);
    const query=(params.get("q")||"").trim().toLowerCase();
    const category=document.querySelector('[data-filter="category"]')?.value||pageCategory[page]||"";
    const family=document.querySelector('[data-filter="family"]')?.value||"";
    const maxPrice=Number(inputPrice?.value||45000);
    const inStock=Boolean(document.querySelector('[data-filter="stock"]')?.checked);
    const sort=document.querySelector("[data-sort]")?.value||"featured";
    let matches=window.Adoure.products.filter(p=>{
      const searchable=[p.name,p.category,p.family,p.description,...Object.values(p.notes).flat()].join(" ").toLowerCase();
      const pageMatch=page==="new-arrivals"?p.newArrival:page==="best-sellers"?p.bestseller:true;
      return pageMatch&&(!category||p.category===category)&&(!family||p.family===family)&&p.price<=maxPrice&&(!inStock||p.stock)&&(!query||searchable.includes(query));
    });
    const sorters={"price-low":(a,b)=>a.price-b.price,"price-high":(a,b)=>b.price-a.price,"newest":(a,b)=>Number(b.newArrival)-Number(a.newArrival),"bestselling":(a,b)=>Number(b.bestseller)-Number(a.bestseller),"rating":(a,b)=>b.rating-a.rating};
    if(sorters[sort])matches.sort(sorters[sort]);
    grid.innerHTML=matches.length?matches.map(window.Adoure.card).join(""):`<div class="no-results"><h2>No fragrances found</h2><p>Try a different search or clear a filter to explore more of the collection.</p></div>`;
    const result=document.querySelector("[data-result-count]");
    if(result)result.textContent=`${matches.length} demo fragrance${matches.length===1?"":"s"}${query?` matching “${params.get("q")}”`:""}`;
    if(priceOutput)priceOutput.textContent=window.Adoure.money(maxPrice);
    window.Adoure.updateCounts();
  }
  document.addEventListener("input",event=>{
    if(event.target.matches("[data-filter]"))render();
    if(event.target.matches('input[type="search"][name="q"]')&&document.querySelector("#listing-grid")){
      const url=new URL(location.href);if(event.target.value)url.searchParams.set("q",event.target.value);else url.searchParams.delete("q");history.replaceState(null,"",url);render();
    }
  });
  document.addEventListener("change",event=>{if(event.target.matches("[data-sort], [data-filter]"))render();});
  document.addEventListener("click",event=>{
    if(!event.target.closest("[data-clear-filters]"))return;
    document.querySelectorAll("[data-filter]").forEach(el=>{if(el.type==="checkbox")el.checked=false;else if(el.type==="range")el.value=45000;else el.value="";});
    const sort=document.querySelector("[data-sort]");if(sort)sort.value="featured";
    const search=document.querySelector('input[type="search"][name="q"]');if(search)search.value="";
    const url=new URL(location.href);url.searchParams.delete("q");history.replaceState(null,"",url);render();
  });
  document.addEventListener("DOMContentLoaded",()=>{
    const params=new URLSearchParams(location.search),query=params.get("q");
    document.querySelectorAll('input[type="search"][name="q"]').forEach(el=>{if(query)el.value=query;});
    const preset=pageCategory[page],category=document.querySelector('[data-filter="category"]');
    if(preset&&category)category.value=preset;
    render();
  });
})();
