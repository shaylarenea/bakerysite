const products = [
 {id:1,name:"Strawberry Dream Cake",category:"cakes",price:38,tag:"Bestseller",description:"Vanilla layers, strawberry buttercream, and a little sparkle.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"},
 {id:2,name:"Midnight Chocolate Cake",category:"cakes",price:42,tag:"Rich & lovely",description:"Deep chocolate cake with silky cocoa frosting.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"},
 {id:3,name:"Confetti Celebration Cake",category:"cakes",price:40,tag:"Party favorite",description:"Fluffy vanilla cake with colorful sprinkles inside and out.",image:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80"},
 {id:4,name:"Brown Butter Cookies",category:"cookies",price:14,tag:"Fresh batch",description:"Golden edges, soft centers, and pools of chocolate.",image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80"},
 {id:5,name:"Pink Velvet Cookies",category:"cookies",price:16,tag:"Sweet pick",description:"Soft-baked cookies with white chocolate pieces.",image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80"},
 {id:6,name:"Vanilla Cloud Cupcakes",category:"cupcakes",price:24,tag:"Box of 6",description:"Tender vanilla cupcakes topped with dreamy buttercream.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80"},
 {id:7,name:"Berry Swirl Cupcakes",category:"cupcakes",price:26,tag:"Box of 6",description:"Berry-kissed frosting with a soft vanilla crumb.",image:"https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80"},
 {id:8,name:"Butter Croissant Box",category:"pastries",price:18,tag:"Morning mood",description:"Flaky, buttery pastries made for slow mornings.",image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"}
];
const slides = [
 {title:"Made for the big moments",description:"A cake worth gathering around.",image:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1500&q=85",alt:"Beautiful celebration cake"},
 {title:"Cookie o'clock, always",description:"Golden, chewy, and gone before you know it.",image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1500&q=85",alt:"Freshly baked cookies"},
 {title:"A little joy at the table",description:"The sweetest moments are better together.",image:"https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1500&q=85",alt:"Friends sharing food around a table"},
 {title:"Frosting makes everything better",description:"Colorful little treats made to brighten your day.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1500&q=85",alt:"Colorful decorated cupcakes"},
 {title:"One more bite?",description:"Good company and something sweet. That's the recipe.",image:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1500&q=85",alt:"People enjoying a meal together"}
];
let cart = [];
let activeSlide = 0;
let slideTimer;
const money = value => `$${value.toFixed(2)}`;
const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function renderProducts(filter="all"){
 const shown = filter==="all" ? products : products.filter(p=>p.category===filter);
 productGrid.innerHTML = shown.map(p=>`<article class="product-card">
  <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
  <div class="product-info"><div class="product-title-row"><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div>
  <p>${p.description}</p><button class="add-button" data-add="${p.id}">＋ Add to bag</button></div></article>`).join("");
}
document.querySelectorAll(".category-tab").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".category-tab").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);
}));
productGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(btn)addToCart(Number(btn.dataset.add));});
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();showToast(`${products.find(p=>p.id===id).name} added to your bag!`);}
function renderCart(){
 const count=cart.reduce((sum,x)=>sum+x.qty,0);const subtotal=cart.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById("bagCount").textContent=count;document.getElementById("cartSubtotal").textContent=money(subtotal);document.getElementById("checkoutTotal").textContent=money(subtotal);
 const host=document.getElementById("cartItems");
 if(!cart.length){host.innerHTML='<div class="empty-cart"><div class="empty-icon">🧁</div><h3>Your bag is waiting</h3><p>Add a little sweetness to your day.</p></div>';document.getElementById("checkoutButton").disabled=true;document.getElementById("checkoutButton").style.opacity=".5";return;}
 document.getElementById("checkoutButton").disabled=false;document.getElementById("checkoutButton").style.opacity="1";
 host.innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)} each</small><div class="qty-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><div><strong>${money(p.price*x.qty)}</strong><br><button class="remove-button" data-remove="${p.id}">Remove</button></div></div>`}).join("");
}
document.getElementById("cartItems").addEventListener("click",e=>{
 const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");
 if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);renderCart();}
 if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));renderCart();}
});
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");}
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{if(!cart.length)return;closeCart();document.getElementById("checkoutModal").classList.add("open");});
document.getElementById("closeCheckout").addEventListener("click",()=>document.getElementById("checkoutModal").classList.remove("open"));
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("open");});
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2400);}
function showSlide(index){activeSlide=(index+slides.length)%slides.length;const s=slides[activeSlide];const img=document.getElementById("galleryImage");img.style.opacity="0";setTimeout(()=>{img.src=s.image;img.alt=s.alt;img.style.opacity="1";},160);document.getElementById("galleryTitle").textContent=s.title;document.getElementById("galleryDescription").textContent=s.description;document.querySelectorAll(".gallery-dot").forEach((d,i)=>d.classList.toggle("active",i===activeSlide));}
function restartSlideshow(){clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(activeSlide+1),5500);}
slides.forEach((s,i)=>{const dot=document.createElement("button");dot.className="gallery-dot"+(i===0?" active":"");dot.setAttribute("aria-label",`Show slide ${i+1}`);dot.addEventListener("click",()=>{showSlide(i);restartSlideshow();});document.getElementById("galleryDots").appendChild(dot);});
document.getElementById("prevSlide").addEventListener("click",()=>{showSlide(activeSlide-1);restartSlideshow();});
document.getElementById("nextSlide").addEventListener("click",()=>{showSlide(activeSlide+1);restartSlideshow();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;
 const data=new FormData(e.currentTarget);const orderNumber="DB-"+Math.floor(100000+Math.random()*900000);
 document.getElementById("checkoutContent").innerHTML=`<div class="success-state"><div class="success-icon">🎉</div><span class="eyebrow" style="justify-content:center">Order received</span><h2>You're the sweetest!</h2><p>Thanks, ${String(data.get("name")).replace(/[<>&"]/g,"")}! Your sample order <strong>${orderNumber}</strong> is ready for its imaginary bakery adventure.</p><p><strong>Pickup:</strong> ${data.get("date")} at ${data.get("time")}<br><strong>Order total:</strong> ${money(cart.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0))}</p><p style="font-size:.75rem">This is a portfolio demonstration. No real order was transmitted and no payment was collected.</p><button class="button" id="finishOrder">Back to the bakery</button></div>`;
 cart=[];renderCart();document.getElementById("finishOrder").addEventListener("click",()=>{document.getElementById("checkoutModal").classList.remove("open");location.reload();});
});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();e.currentTarget.reset();showToast("You're on the sweet list! (Demo only)");});
const dateInput=document.getElementById("pickupDate");const today=new Date();dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().split("T")[0];
renderProducts();renderCart();restartSlideshow();