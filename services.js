const cities = ["Hyderabad","Vishakapatnam","Vijayawada","Chennai","Bengaluru"];

const baseRoutes = [
  { from:"Hyderabad", to:"Vishakapatnam", operator:"Vikram Travels", type:"AC Sleeper", distance:620, durationHours:10, dep:"19:00", price:800, rating:4.1, offer:"8% OFF" },
  { from:"Hyderabad", to:"Vijayawada", operator:"Kaveri Travels", type:"NonAC Seater", distance:275, durationHours:4, dep:"06:00", price:480, rating:4.1, offer:"10% OFF" },
  { from:"Hyderabad", to:"Chennai", operator:"Zingbus Plus", type:"AC Sleeper", distance:630, durationHours:10, dep:"21:00", price:750, rating:4.5, offer:"10% OFF" },
  { from:"Hyderabad", to:"Bengaluru", operator:"IntrCity SmartBus", type:"AC Seater", distance:570, durationHours:9, dep:"22:00", price:750, rating:4.3, offer:"10% OFF" },

  { from:"Vishakapatnam", to:"Hyderabad", operator:"Vikram Travels", type:"NonAC Sleeper", distance:620, durationHours:9, dep:"19:30", price:700, rating:4.5, offer:"7% OFF" },
  { from:"Vishakapatnam", to:"Vijayawada", operator:"Orange Travels", type:"AC Seater", distance:350, durationHours:7, dep:"06:00", price:600, rating:4.3, offer:"8% OFF" },
  { from:"Vishakapatnam", to:"Chennai", operator:"Zingbus Plus", type:"AC Sleeper", distance:800, durationHours:12, dep:"18:00", price:1100, rating:4.5, offer:"10% OFF" },
  { from:"Vishakapatnam", to:"Bengaluru", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:1050, durationHours:15, dep:"17:00", price:1100, rating:4.3, offer:"10% OFF" },

  { from:"Vijayawada", to:"Hyderabad", operator:"Kaveri Travels", type:"AC Seater", distance:275, durationHours:5, dep:"06:30", price:420, rating:4.1, offer:"7% OFF" },
  { from:"Vijayawada", to:"Vishakapatnam", operator:"Orange Travels", type:"Non-AC Seater", distance:350, durationHours:7, dep:"08:00", price:490, rating:4.5, offer:"7% OFF" },
  { from:"Vijayawada", to:"Chennai", operator:"Zingbus Plus", type:"AC Sleeper", distance:440, durationHours:6, dep:"22:00", price:780, rating:4.3, offer:"10% OFF" },
  { from:"Vijayawada", to:"Bengaluru", operator:"IntrCity SmartBus", type:"NonAC Seater", distance:620, durationHours:7, dep:"21:00", price:700, rating:4.2, offer:"9% OFF" },

  { from:"Chennai", to:"Hyderabad", operator:"Vikram Travels", type:"AC Sleeper", distance:630, durationHours:10, dep:"20:00", price:800, rating:4.4, offer:"9% OFF" },
  { from:"Chennai", to:"Vishakapatnam", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:800, durationHours:12, dep:"17:30", price:1050, rating:4.6, offer:"7% OFF" },
  { from:"Chennai", to:"Vijayawada", operator:"Orange Travels", type:"AC Seater", distance:440, durationHours:8, dep:"21:00", price:700, rating:4.6, offer:"15% OFF" },
  { from:"Chennai", to:"Bengaluru", operator:"Zingbus Plus", type:"Non-AC Seater", distance:340, durationHours:6, dep:"07:00", price:600, rating:4.2, offer:"7% OFF" },

  { from:"Bengaluru", to:"Hyderabad", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:570, durationHours:10, dep:"22:00", price:850, rating:4.3, offer:"12% OFF" },
  { from:"Bengaluru", to:"Vishakapatnam", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:1050, durationHours:16, dep:"16:00", price:1050, rating:4.3, offer:"8% OFF" },
  { from:"Bengaluru", to:"Vijayawada", operator:"Kaveri Travels", type:"AC Seater", distance:620, durationHours:9, dep:"21:30", price:790, rating:4.4, offer:"5% OFF" },
  { from:"Bengaluru", to:"Chennai", operator:"Orange Travels", type:"Non-AC Seater", distance:340, durationHours:6, dep:"06:00", price:450, rating:4.1, offer:"6% OFF" }
];

const fromSelect = document.getElementById("fromCity");
const toSelect = document.getElementById("toCity");
const dateInput = document.getElementById("journeyDate");
const todayBtn = document.getElementById("todayBtn");
const tomorrowBtn = document.getElementById("tomorrowBtn");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");
const infoBar = document.getElementById("infoBar");

function pad(n){ return n<10 ? "0"+n : n; }
function formatDateISOToDDMM(dateIso){
  const d = new Date(dateIso);
  return pad(d.getDate()) + "-" + pad(d.getMonth()+1) + "-" + d.getFullYear();
}

function fillCityOptions(){
  fromSelect.innerHTML = '<option value="">Select city</option>';
  toSelect.innerHTML = '<option value="">Select city</option>';
  cities.forEach(c=>{
    const o1=document.createElement("option"); o1.value=c; o1.textContent=c; fromSelect.appendChild(o1);
    const o2=document.createElement("option"); o2.value=c; o2.textContent=c; toSelect.appendChild(o2);
  });
}

function addMinutesToTime(timeStr, mins){
  const parts=timeStr.split(":"); let h=parseInt(parts[0],10), m=parseInt(parts[1],10);
  const total = h*60+m+mins;
  const nh = Math.floor((total/60)%24); const nm = total%60;
  return pad(nh)+":"+pad(nm);
}

function generateVariants(base, count){
  const ops = ["Kaveri Travels","Orange Tours","IntrCity SmartBus","Mayuri Travels","Vikram Travels"];
  const variants=[];
  for(let i=0;i<count;i++){
    const op = ops[(ops.indexOf(base.operator)+i)%ops.length] || ops[i%ops.length];
    const mixType = i%2===0 ? base.type : (base.type.includes("AC") ? base.type.replace("AC","Non-AC") : "AC Seater");
    const seaterOrSleeper = (i%3===0) ? "Sleeper" : "Seater";
    const type = mixType.includes("Sleeper") || seaterOrSleeper==="Sleeper" ? mixType.replace("Seater","Sleeper") : mixType.replace("Sleeper","Seater");
    const timeShift = i*30;
    const dep = addMinutesToTime(base.dep, timeShift);
    const durationMin = Math.round(base.durationHours*60 + (i*15 - 10)); 
    const arr = addMinutesToTime(dep, durationMin);
    const price = Math.max(250, Math.round(base.price * (1 + (i-1)*0.08)));
    const rating = (Math.round((base.rating - 0.3 + (i*0.1))*10)/10).toFixed(1);
    const offer = (i%2===0) ? base.offer : (i===1 ? "13% OFF" : "No offer");
    variants.push({
      from: base.from, to: base.to, name: op, type: type, distance: base.distance + (i*5),
      duration: Math.floor(durationMin/60) + "h " + (durationMin%60) + "m",
      dep: dep, arr: arr, price: "₹"+price, rating: rating, offer: offer, seatsLeft: 5 + (i*4)
    });
  }
  return variants;
}

function findBaseRoute(from, to){
  return baseRoutes.find(r => r.from===from && r.to===to);
}

function showResults(routeKey, dateStr, list){
  resultsDiv.innerHTML = "";
  infoBar.style.display = "block";
  infoBar.textContent = `Showing ${list.length} buses from ${routeKey.replace(" - ", " to ")} on ${dateStr}.`;
  list.forEach(b=>{
    const card=document.createElement("div"); card.className="bus-card";
    card.innerHTML = `
      <div class="bus-left">
        <div class="bus-title">${b.name}</div>
        <div class="small-muted">${b.type} &nbsp; • &nbsp; Departure: <strong>${b.dep}</strong> &nbsp; | &nbsp; Arrival: <strong>${b.arr}</strong></div>
        <div style="margin-top:10px;">
          <span class="small-muted">Distance: ${b.distance} km | Duration: ${b.duration}</span>
        </div>
        <div style="margin-top:12px;">
          <span style="font-weight:600">Rating:</span> ${b.rating} ★ &nbsp; | &nbsp; <span style="font-weight:600">Seats left:</span> ${b.seatsLeft} &nbsp; | &nbsp; <span class="small-muted">${b.offer}</span>
        </div>
      </div>
      <div class="bus-right">
        <div style="font-size:20px; font-weight:700; color:#0b3b66">${b.price}</div>
        <div class="small-muted">Per seat</div>
        <div style="margin-top:12px;">
          <button class="btn-book" onclick="alert('Proceed to booking: ${b.name}');">Book Now</button>
          <button class="btn btn-outline-secondary btn-outline" style="margin-left:8px;">View Seats</button>
        </div>
      </div>
    `;
    resultsDiv.appendChild(card);
  });
}

function searchHandler(){
  const from = fromSelect.value;
  const to = toSelect.value;
  if(!from || !to || from===to){ infoBar.style.display="block"; infoBar.textContent="Please select two different cities."; resultsDiv.innerHTML=""; return; }
  const d = dateInput.value;
  const dateStr = d ? formatDateISOToDDMM(d) : "date not selected";
  const base = findBaseRoute(from,to);
  let list = [];
  if(base){
    list = generateVariants(base,5);
  } else {
    const reverse = findBaseRoute(to,from);
    if(reverse){
      list = generateVariants(reverse,5).map(x=>{
        const tmp = Object.assign({},x);
        const tFrom = tmp.from; tmp.from = tmp.to; tmp.to = tFrom;
        return tmp;
      });
    } else {
      resultsDiv.innerHTML = "<p style='text-align:center'>No buses found for this route.</p>";
      infoBar.style.display = "none";
      return;
    }
  }
  showResults(`${from} - ${to}`, dateStr, list);
}

todayBtn.addEventListener("click", ()=>{
  const t = new Date(); dateInput.value = t.toISOString().slice(0,10);
});
tomorrowBtn.addEventListener("click", ()=>{
  const t = new Date(); t.setDate(t.getDate()+1); dateInput.value = t.toISOString().slice(0,10);
});
searchBtn.addEventListener("click", searchHandler);

fillCityOptions();