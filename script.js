const toggle=document.querySelector('.nav-toggle');const nav=document.querySelector('.nav-links');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const menuData=[
 {category:"Pizzas",items:[
  ["Chicken Tikka","Small 520 · Medium 1050 · Large 1480"],["Chicken Fajita","Small 520 · Medium 1050 · Large 1480"],["Chicken Penne","Small 520 · Medium 1050 · Large 1480"],["Peri Peri","Small 520 · Medium 1050 · Large 1480"],
  ["Chicken Special","Small 540 · Medium 1080 · Large 1520"],["Chicken Supreme","Small 540 · Medium 1080 · Large 1520"],["Malai Boti","Small 600 · Medium 1160 · Large 1590"],["Bone Fire","Small 540 · Medium 1080 · Large 1520"],["Italian","Small 650 · Medium 1200 · Large 1600"],["Behari","Small 650 · Medium 1250 · Large 1720"],
  ["Cheese Stuffer","Small 720 · Medium 1360 · Large 1790"],["Kabab Stuffer","Small 720 · Medium 1360 · Large 1790"],["Lazania Stuffer","Small 720 · Medium 1360 · Large 1790"],["Crown Crust","Small 680 · Medium 1280 · Large 1680"],
  ["MDee's Special Pizza","Price to be confirmed"],["Cranberry Pizza","Price to be confirmed"]
 ]},
 {category:"Pasta",items:[["Creamy Pasta","Rs. 700"],["Flaming Pasta","Rs. 700"],["Malai Boti Pasta","Rs. 750"],["Italian Pasta","Rs. 750"]]},
 {category:"Burgers",items:[["Chicken Burger","Rs. 260"],["Zinger Burger","Rs. 420"],["Chapli Burger","Rs. 260"],["Pizzurger","Rs. 550"],["Tower Burger","Rs. 520"],["Grill Burger","Rs. 520"],["Albaik Burger","Rs. 350"]]},
 {category:"Shawarma",items:[["Zinger Shawarma","Rs. 320"],["Malai Boti Shawarma","Rs. 240"],["Chicken Shawarma","Rs. 220"],["Platter Shawarma","Rs. 420"]]},
 {category:"Sandwiches & Rolls",items:[["Spin Roll","Rs. 620"],["Chilli Milli Roll","Rs. 620"],["Behari Roll","Rs. 650"],["Pizza Sandwich","Rs. 620"],["Chicken Cheese Sticks","Rs. 620"],["Paratha Roll","Rs. 270"],["Zinger Paratha","Rs. 350"],["Behari Paratha Roll","Rs. 420"],["Malai Boti Paratha","Rs. 300"]]},
 {category:"Fried Chicken",items:[["Chicken Broast (3 pcs)","Rs. 700"],["Hot Wings (5 pcs)","Rs. 300"],["Hot Wings (10 pcs)","Rs. 530"],["Nuggets (5 pcs)","Rs. 250"],["Nuggets (10 pcs)","Rs. 430"]]},
 {category:"Oven Baked",items:[["Flaming Wings (10 pcs)","Rs. 530"],["Peri Peri Wings (10 pcs)","Rs. 530"],["BBQ Wings (10 pcs)","Rs. 530"]]},
 {category:"Fries",items:[["Potamatoes","Rs. 420"],["Cheesy Mayo Fries","Rs. 420"],["Simple Fries (Regular)","Rs. 360"],["Simple Fries (Small)","Rs. 230"],["Pizza Fries","Rs. 660"],["Loaded Fries","Rs. 660"]]},
 {category:"Cold Drinks",items:[["0.5 Ltr Drink","Rs. 120"],["1 Ltr Drink","Rs. 170"],["1.5 Ltr Drink","Rs. 220"],["0.5 Ltr Water","Rs. 50"],["1.5 Ltr Water","Rs. 100"]]}
];
const deals=[
 ["Hot Deal 1","1 × Zinger Burger + Half Fries + 0.5 Litre Cold Drink","Rs. 650"],
 ["Hot Deal 2","1 × Regular Pizza (S) + 1 × Chicken Burger + 5 × Hot Wings + 0.5 Litre Cold Drink","Rs. 1050"],
 ["Super Deal 1","1 × Regular Pizza (M) + 5 × Hot Wings + 0.5 Litre Drink","Rs. 1200"],
 ["Super Deal 2","1 × Regular Pizza (M) + 1 × Flaming Pasta + 1 × Potamatoes + 1.5 Litre Drink","Rs. 2150"],
 ["Family Deal 1","1 × Regular Pizza (L) + 2 × Zinger Burgers + 2 × Chicken Burgers + 1.5 Litre Drink","Rs. 2680"],
 ["Family Deal 2","2 × Regular Pizza (M) + 1 × Creamy Pasta + 4 × Zinger Burgers + 2 × 1.5 Litre Drinks","Rs. 4400"],
 ["2 × Small Pizza Deal","Two Small Pizzas","Rs. 970"],
 ["2 × Medium Pizza Deal","Two Medium Pizzas","Rs. 1950"],
 ["2 × Large Pizza Deal","Two Large Pizzas","Rs. 2750"]
];
const tabs=document.getElementById('menuTabs'),items=document.getElementById('menuItems'),title=document.getElementById('categoryTitle'),count=document.getElementById('menuCount');
function showCategory(cat){const group=menuData.find(x=>x.category===cat)||menuData[0];if(!items)return;title.textContent=group.category;count.textContent=group.items.length+' ITEMS';const photoMap={"Pizzas":"assets/md-special-pizza-photo.png","Pasta":"assets/creamy-pasta-photo.png","Burgers":"assets/double-crispy-burger-photo.png","Fried Chicken":"assets/nuggets-photo.png","Oven Baked":"assets/nuggets-photo.png"};const photo=photoMap[group.category];items.innerHTML=group.items.map(([n,p],i)=>`<article class="menu-item">${photo?`<span class="item-thumb"><img src="${photo}" alt=""></span>`:""}<div class="item-info"><div class="item-name">${n}</div></div><div class="item-price">${p}</div></article>`).join('');document.querySelectorAll('.menu-tab').forEach(b=>b.classList.toggle('active',b.textContent===cat));}
if(tabs){menuData.forEach((g,i)=>{const b=document.createElement('button');b.className='menu-tab'+(i===0?' active':'');b.textContent=g.category;b.addEventListener('click',()=>showCategory(g.category));tabs.appendChild(b);});showCategory(menuData[0].category);}
const dealList=document.getElementById('dealList');if(dealList)dealList.innerHTML=deals.map(([n,d,p])=>`<article class="deal-row"><div class="deal-name">${n}</div><div class="deal-desc">${d}</div><div class="deal-price">${p}</div></article>`).join('');

const revealEls=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}
 }),{threshold:.12});
 revealEls.forEach(el=>revealObserver.observe(el));
}else{revealEls.forEach(el=>el.classList.add('visible'));}
const heroVisual=document.getElementById('heroVisual');
if(heroVisual && window.matchMedia('(pointer:fine)').matches){
 heroVisual.addEventListener('pointermove',e=>{
  const r=heroVisual.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  const food=heroVisual.querySelector('.hero-food');
  if(food) food.style.transform=`translate(${x*12}px,${y*10}px) rotate(${-7+x*4}deg)`;
 });
 heroVisual.addEventListener('pointerleave',()=>{const food=heroVisual.querySelector('.hero-food');if(food)food.style.transform='';});
}
