(function () {
  "use strict";
  const products=window.Adoure.products;
  const root=document.querySelector("#chatbot-root");
  if(!root)return;
  root.innerHTML=`<button class="chat-launcher" type="button" aria-label="Open Adoure AI fragrance assistant" aria-expanded="false"><span class="chat-orbit">✧</span><span class="chat-launcher-label">Ask Adoure AI</span></button><section class="chat-panel" aria-label="Adoure AI chat" aria-hidden="true"><header class="chat-header"><span class="chat-avatar">A</span><div><strong>Adoure AI</strong><small>Fragrance guide · Demo</small></div><button class="chat-close" type="button" aria-label="Close chat">×</button></header><div class="chat-messages" role="log" aria-live="polite" aria-relevant="additions text"><div class="chat-message assistant">Welcome to the atelier. I can help you explore notes, prices, availability and sample delivery details. What are you looking for?</div><div class="chat-chips"><button type="button">Fresh everyday scents</button><button type="button">Gift ideas</button><button type="button">Delivery &amp; returns</button></div></div><form class="chat-form"><label class="sr-only" for="chat-input">Ask Adoure AI</label><input id="chat-input" name="message" autocomplete="off" placeholder="Ask about a fragrance…" required><button type="submit" aria-label="Send message">↑</button></form><p class="chat-disclaimer">Demo assistant · No external AI or backend</p></section>`;
  const launcher=root.querySelector(".chat-launcher"),panel=root.querySelector(".chat-panel"),messages=root.querySelector(".chat-messages"),form=root.querySelector(".chat-form"),input=root.querySelector("#chat-input");
  function setOpen(open){panel.classList.toggle("is-open",open);panel.setAttribute("aria-hidden",String(!open));launcher.setAttribute("aria-expanded",String(open));if(open)input.focus();}
  launcher.addEventListener("click",()=>setOpen(!panel.classList.contains("is-open")));
  root.querySelector(".chat-close").addEventListener("click",()=>setOpen(false));
  function productsMarkup(items){
    if(!items.length)return "";
    return `<div class="chat-product-list">${items.slice(0,3).map(p=>`<a class="chat-product" href="product.html?id=${encodeURIComponent(p.id)}"><img src="${window.Adoure.esc(p.image)}" alt="" loading="lazy"><span><strong>${window.Adoure.esc(p.name)}</strong><small>${window.Adoure.money(p.price)} · ${p.stock?"In stock":"Out of stock"}</small></span><b aria-hidden="true">→</b></a>`).join("")}</div>`;
  }
  function reply(query){
    const q=query.toLowerCase();
    const named=products.filter(p=>q.includes(p.name.toLowerCase())||p.name.toLowerCase().split(" ").some(word=>word.length>4&&q.includes(word)));
    if(/shipping|delivery|deliver/.test(q))return {text:"Sample delivery policy: PKR 250 for demo orders under PKR 15,000 and complimentary above that threshold. No orders are actually dispatched.",items:[]};
    if(/return|refund|exchange/.test(q))return {text:"This is a non-transactional demo, so there are no real purchases to return or refund. The sample policy is on our Returns page.",items:[]};
    if(/gift|present|birthday|anniversary|occasion|wedding/.test(q)){const picks=products.filter(p=>p.bestseller).slice(0,3);return {text:"For a thoughtful demo gift, you might explore these community-favourite concepts. They are individual fragrances, not physical gift sets; all stock and prices shown are sample catalogue data.",items:picks};}
    if(/price|cost|how much|stock|available|availability|in stock|notes|note|smell|scent/.test(q)){
      let found=named;
      if(!found.length){
        const words=q.split(/[^a-z]+/).filter(word=>word.length>3&&!["price","cost","stock","notes","note","scent","smell","available","availability","fragrance","perfume","much"].includes(word));
        found=products.filter(p=>[p.name,p.category,p.family,...Object.values(p.notes).flat()].join(" ").toLowerCase().includes(words.find(word=>[p.name,p.category,p.family,...Object.values(p.notes).flat()].join(" ").toLowerCase().includes(word))||"__none__"));
      }
      if(found.length){
        const details=found.slice(0,3).map(p=>`${p.name}: ${window.Adoure.money(p.price)}; ${p.stock?"in stock":"currently out of stock"}. Notes: ${Object.values(p.notes).flat().join(", ")}.`).join(" ");
        return {text:details,items:found};
      }
      if(/price|cost|how much/.test(q))return {text:"Every displayed price comes directly from the demo catalogue. Browse the collection to compare current sample prices.",items:products.slice().sort((a,b)=>a.price-b.price).slice(0,3)};
      return {text:"I couldn't match that to a specific fragrance in our demo catalogue. Try a product name, note, category, price or availability question.",items:[]};
    }
    if(/men|women|unisex|luxury|fresh|woody|floral|oud|amber|citrus/.test(q)){
      const terms=q.split(/[^a-z]+/).filter(word=>word.length>3);
      const found=products.filter(p=>terms.some(word=>[p.name,p.category,p.family,...Object.values(p.notes).flat()].join(" ").toLowerCase().includes(word)));
      return {text:found.length?"These demo compositions may be a good place to start. Their notes, prices and stock are shown from the catalogue.":"Tell me a note or fragrance family you enjoy and I'll look for a closer match.",items:found.slice(0,3)};
    }
    return {text:"I can help with actual demo catalogue names, prices, notes and stock, or explain sample delivery and returns. Tell me what you have in mind.",items:[]};
  }
  function addMessage(text,kind,items){
    const node=document.createElement("div");node.className=`chat-message ${kind}`;
    const copy=document.createElement("p");copy.textContent=text;node.appendChild(copy);
    if(items?.length){const cards=document.createElement("div");cards.innerHTML=productsMarkup(items);node.appendChild(cards.firstElementChild);}
    messages.appendChild(node);messages.scrollTop=messages.scrollHeight;
  }
  function send(text){
    const value=text.trim();if(!value)return;
    addMessage(value,"user");
    const typing=document.createElement("div");typing.className="chat-message assistant chat-typing";typing.setAttribute("aria-label","Adoure AI is typing");typing.innerHTML="<i></i><i></i><i></i>";messages.appendChild(typing);messages.scrollTop=messages.scrollHeight;
    setTimeout(()=>{typing.remove();const answer=reply(value);addMessage(answer.text,"assistant",answer.items);},520);
  }
  form.addEventListener("submit",event=>{event.preventDefault();send(input.value);input.value="";});
  messages.addEventListener("click",event=>{const chip=event.target.closest(".chat-chips button");if(chip)send(chip.textContent);});
})();
