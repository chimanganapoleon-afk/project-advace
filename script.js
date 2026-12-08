const products=[
{id:1,name:"Classic T-shirt",price:12,category:"Clothing",tag:"BESTSELLER",description:"Soft everyday essential",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85"},
{id:2,name:"Summer Shorts",price:15,category:"Clothing",tag:"EASY STYLE",description:"Light and comfortable",image:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=85"},
{id:3,name:"Summer Dress",price:25,category:"Clothing",tag:"FAVORITE",description:"A look for warm days",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85"},
{id:4,name:"Beach Sandals",price:18,category:"Shoes",tag:"SUMMER PICK",description:"Ready for every getaway",image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=85"},
{id:5,name:"Sunglasses",price:10,category:"Accessories",tag:"SUNNY DAYS",description:"A cool finishing touch",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85"},
{id:6,name:"Summer Hat",price:8,category:"Accessories",tag:"GREAT PRICE",description:"Shade with a little style",image:"https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=85"},
{id:7,name:"Bathing Suit",price:10,category:"Clothing",tag:"BEACH READY",description:"Made for water days",image:"https://images.unsplash.com/photo-1570976447640-ac859083963f?auto=format&fit=crop&w=800&q=85"}
];
let cart=[],filter="All",search="";
const grid=document.getElementById("productGrid"),drawer=document.getElementById("drawer"),overlay=document.getElementById("overlay"),toast=document.getElementById("toast");
function renderProducts(){
 const list=products.filter(p=>(filter==="All"||p.category===filter)&&(p.name.toLowerCase().includes(search)||p.category.toLowerCase().includes(search)));
 document.getElementById("productCount").textContent=String(list.length).padStart(2,"0")+" PRODUCTS";
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name}">+</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">$${p.price.toFixed(2)}</span><span class="product-description">${p.description}</span></div></div></article>`).join(""):'<div class="no-results">No products found. Try another search.</div>';
}
function renderCart(){
 const qty=cart.reduce((s,p)=>s+p.quantity,0),total=cart.reduce((s,p)=>s+p.price*p.quantity,0);
 document.getElementById("cartCount").textContent=qty;document.getElementById("cartTotal").textContent="$"+total.toFixed(2);
 const el=document.getElementById("cartItems");
 el.innerHTML=cart.length?cart.map(p=>`<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><small>$${p.price.toFixed(2)} each</small><div class="qty"><button data-minus="${p.id}">−</button><span>${p.quantity}</span><button data-plus="${p.id}">+</button></div></div><b class="cart-price">$${(p.price*p.quantity).toFixed(2)}</b></div>`).join(""):'<div class="empty"><span>✳</span><p>Your bag is empty.<br>Let’s find something good.</p><a href="#shop" id="startShopping">EXPLORE THE SHOP ↗</a></div>';
}
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(notify.t);notify.t=setTimeout(()=>toast.classList.remove("show"),1900)}
function add(id){let p=cart.find(x=>x.id===id);if(p)p.quantity++;else cart.push({...products.find(x=>x.id===id),quantity:1});renderCart();notify("ADDED TO YOUR BAG ✓")}
function showDrawer(open){drawer.classList.toggle("open",open);overlay.classList.toggle("open",open);drawer.setAttribute("aria-hidden",String(!open))}
function closeModal(){document.getElementById("modalBackdrop").classList.remove("open")}
grid.addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add))});
document.getElementById("filters").addEventListener("click",e=>{let b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchBox").classList.toggle("search-active");document.getElementById("searchInput").focus()});
document.getElementById("searchInput").addEventListener("input",e=>{search=e.target.value.toLowerCase().trim();renderProducts()});
document.getElementById("clearSearch").addEventListener("click",()=>{document.getElementById("searchInput").value="";search="";renderProducts()});
document.getElementById("openCart").addEventListener("click",()=>showDrawer(true));
document.getElementById("closeCart").addEventListener("click",()=>showDrawer(false));
overlay.addEventListener("click",()=>showDrawer(false));
document.getElementById("cartItems").addEventListener("click",e=>{let plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){cart.find(p=>p.id===Number(plus.dataset.plus)).quantity++}if(minus){let id=Number(minus.dataset.minus),p=cart.find(x=>x.id===id);p.quantity--;if(p.quantity<1)cart=cart.filter(x=>x.id!==id)}renderCart()});
document.getElementById("checkout").addEventListener("click",()=>{if(!cart.length){notify("YOUR BAG IS EMPTY");return}cart=[];renderCart();showDrawer(false);document.getElementById("modalBackdrop").classList.add("open")});
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("doneModal").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("cartItems").addEventListener("click",e=>{if(e.target.id==="startShopping")showDrawer(false)});
renderProducts();renderCart();
