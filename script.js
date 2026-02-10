
// Sidebar toggle
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");
if(toggleBtn){
  toggleBtn.onclick = () => {
    sidebar.classList.toggle("show");
  };
}

// Theme
const themeBtn = document.getElementById("themeBtn");
const saved = localStorage.getItem("theme");
if(saved==="dark") document.body.classList.add("dark");
if(themeBtn){
  themeBtn.onclick = ()=>{
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  };
}

// KPI randomizer
function randomizeKPI(){
  const r = document.getElementById("kpiRevenue");
  const o = document.getElementById("kpiOrders");
  const u = document.getElementById("kpiUsers");
  const c = document.getElementById("kpiConv");
  if(r){
    r.textContent = Math.floor(Math.random()*1000000);
    o.textContent = Math.floor(Math.random()*5000);
    u.textContent = Math.floor(Math.random()*10000);
    c.textContent = (Math.random()*10).toFixed(2);
  }
}
randomizeKPI();
setInterval(randomizeKPI, 5000);

// Chart
const canvas = document.getElementById("chart");
if(canvas){
  const ctx = canvas.getContext("2d");
  function drawChart(){
    const data = Array.from({length:8}, ()=>Math.random()*100);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const w = canvas.width / data.length;
    data.forEach((v,i)=>{
      ctx.fillStyle = "#6d28d9";
      ctx.fillRect(i*w, canvas.height - v*2, w-10, v*2);
    });
  }
  drawChart();
}

// Search filter (tables)
const searchInput = document.getElementById("searchInput");
if(searchInput){
  searchInput.addEventListener("input", ()=>{
    const term = searchInput.value.toLowerCase();
    document.querySelectorAll("tbody tr").forEach(row=>{
      row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
    });
  });
}

// Sort by amount column if exists
let asc = true;
const sortAmount = document.getElementById("sortAmount");
if(sortAmount){
  sortAmount.onclick = ()=>{
    const tbody = document.querySelector("tbody");
    const rows = Array.from(tbody.querySelectorAll("tr"));
    rows.sort((a,b)=>{
      const av = parseFloat(a.children[2].textContent);
      const bv = parseFloat(b.children[2].textContent);
      return asc ? av-bv : bv-av;
    });
    asc = !asc;
    rows.forEach(r=>tbody.appendChild(r));
  };
}
