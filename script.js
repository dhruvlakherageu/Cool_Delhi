// =========================================
//   COOL DELHI — script.js
//   Written in plain, beginner-friendly JS
// =========================================

// ---------- 1. OPTION BUTTON SELECTION ----------
// This makes clicking a button "select" it (highlight it in green)

// Grab ALL option buttons on the page
const optionBtns = document.querySelectorAll('.option-btn');

optionBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {

    // Find all buttons in the same group (area, house, or budget)
    const group = btn.getAttribute('data-group');
    const siblingBtns = document.querySelectorAll('[data-group="' + group + '"]');

    // Remove 'selected' class from all buttons in this group
    siblingBtns.forEach(function(sib) {
      sib.classList.remove('selected');
    });

    // Add 'selected' class to the clicked button
    btn.classList.add('selected');
  });
});


// ---------- 2. THE SOLUTIONS DATABASE ----------
// This object holds all possible suggestions based on area + house + budget

const solutionsData = {

  // FORMAT: solutionsData[area][house][budget] = { suggestions, tempReduction, electricitySaving }

  urban: {
    apartment: {
      low: {
        suggestions: [
          { icon: "🎨", title: "White Roof Paint", desc: "Paint your terrace or roof white to reflect sunlight. Reduces surface temp by up to 10°C. Cost: ₹500–₹1,500.", tag: "Instant Impact" },
          { icon: "🪟", title: "Reflective Curtains", desc: "Install silver-lined or light-coloured curtains on south & west-facing windows to block heat gain during peak hours.", tag: "Under ₹1,000" },
          { icon: "🌿", title: "Balcony Plants", desc: "Add money plant, aloe vera, or areca palm to your balcony. Creates a micro-green buffer and cools local air by 1–2°C.", tag: "Easy DIY" },
          { icon: "💨", title: "Cross-Ventilation Hack", desc: "Open windows on opposite sides of the room at night. This creates a cross-breeze that drops room temp by 3–4°C without electricity.", tag: "Zero Cost" },
          { icon: "🪣", title: "Wet Gunny Bags on Roof", desc: "Place wet jute bags or cloth on the terrace slab overnight. Evaporative cooling can reduce roof temperature significantly.", tag: "DIY" }
        ],
        tempReduction: "2–3°C",
        electricitySaving: "15–25%"
      },
      medium: {
        suggestions: [
          { icon: "🌱", title: "Rooftop Garden", desc: "Install a rooftop garden with lightweight containers and drought-resistant plants. Can reduce roof temperature by up to 15°C.", tag: "High Impact" },
          { icon: "🎨", title: "Cool Roof Coating", desc: "Apply professional heat-reflective elastomeric coating. Lasts 10+ years and reduces indoor AC load significantly.", tag: "Recommended" },
          { icon: "🌀", title: "Energy-Efficient Fans", desc: "Replace old fans with 5-star BLDC ceiling fans. Uses 65% less electricity while providing better airflow.", tag: "Long-term Save" },
          { icon: "🪟", title: "Double-Glazed Windows", desc: "Install double-pane glass on west and south-facing windows. Reduces heat gain by 50% compared to single glass.", tag: "Upgrade" },
          { icon: "💧", title: "Evaporative Cooler", desc: "A well-sized desert cooler uses 10× less energy than an AC and works well in dry Delhi summers. ₹6,000–₹12,000.", tag: "Efficient" }
        ],
        tempReduction: "3–5°C",
        electricitySaving: "30–40%"
      },
      high: {
        suggestions: [
          { icon: "⚡", title: "Rooftop Solar Panels", desc: "Install 2kW solar setup (₹1.2–1.5L). Offsets 80–100% of your AC electricity. Delhi gets 300+ sunny days/year — ideal ROI.", tag: "Best ROI" },
          { icon: "❄️", title: "Inverter AC with 5-Star", desc: "Upgrade to a 5-star inverter split AC. Uses 40–50% less electricity. Look for ISEER rating 5.0+.", tag: "Premium" },
          { icon: "🌊", title: "Phase Change Material Wall", desc: "Install PCM panels in walls — they absorb heat during day and release at night, acting as a thermal buffer.", tag: "Innovation" },
          { icon: "🌿", title: "Vertical Garden System", desc: "Install a hydroponic vertical garden on south-facing walls. Cools surrounding air and improves aesthetics dramatically.", tag: "Design + Cool" },
          { icon: "📱", title: "Smart Home Automation", desc: "Automate curtains, fans, and AC using sensors. Optimise temperature automatically without manual effort.", tag: "Smart" },
          { icon: "💧", title: "Rainwater Harvesting", desc: "Install a 500L terrace harvesting system to collect monsoon water for roof cooling and gardening.", tag: "Sustainable" }
        ],
        tempReduction: "5–7°C",
        electricitySaving: "50–70%"
      }
    },

    independent: {
      low: {
        suggestions: [
          { icon: "🎨", title: "Full Roof Whitewash", desc: "Whitewash the entire roof every summer. One of the highest-ROI cooling interventions known — and costs under ₹2,000.", tag: "Top Pick" },
          { icon: "🌳", title: "Plant Trees on South Side", desc: "Plant fast-growing trees (neem, peepal) on your home's south side. In 3 years, they provide significant afternoon shade.", tag: "Long-term" },
          { icon: "🪟", title: "Chick Blinds / Bamboo Screens", desc: "Hang traditional chick blinds (bamboo curtains) on windows and verandahs. Natural, cheap, and very effective.", tag: "Traditional" },
          { icon: "🌿", title: "Creeper Plant on Walls", desc: "Train money plant or ivy up south-facing walls. Reduces wall temperature by 5–8°C through shade and evapotranspiration.", tag: "DIY" },
          { icon: "💨", title: "Night Purging", desc: "Open all windows after 10 PM and close by 7 AM to flush out daytime heat and lock in cool air.", tag: "Zero Cost" }
        ],
        tempReduction: "3–4°C",
        electricitySaving: "20–30%"
      },
      medium: {
        suggestions: [
          { icon: "🌱", title: "Rooftop Kitchen Garden", desc: "Convert roof into a productive kitchen garden with shade net. Grow vegetables while cooling your home — win-win.", tag: "Productive" },
          { icon: "🌳", title: "Landscape with Grass & Shrubs", desc: "Replace bare soil/concrete in courtyard with grass + native shrubs. Reduces ground temperature by 10°C and cools breeze.", tag: "Landscape" },
          { icon: "💧", title: "Rainwater Harvesting + Ground Seepage", desc: "Install a basic RWH pit. Recharges groundwater and keeps surrounding land cooler during summer.", tag: "Community Benefit" },
          { icon: "🌀", title: "Whole-Home Ventilation Plan", desc: "Hire a professional to redesign window orientation and install vents for optimal cross-ventilation. One-time upgrade.", tag: "Smart Design" },
          { icon: "🪟", title: "External Sun Shades / Chajjas", desc: "Install permanent concrete or metal chajjas (horizontal shades) over south/west windows. Eliminates afternoon sun completely.", tag: "Permanent" }
        ],
        tempReduction: "4–6°C",
        electricitySaving: "35–45%"
      },
      high: {
        suggestions: [
          { icon: "⚡", title: "5kW Rooftop Solar", desc: "Power your entire home + export to grid. In Delhi, typical payback is 4–5 years. Post that, nearly free electricity.", tag: "Investment" },
          { icon: "🌊", title: "Green Roof (Intensive)", desc: "Install a full intensive green roof with trees, grass, and walking space. Reduces heat by up to 20°C on roof surface.", tag: "Premium" },
          { icon: "💧", title: "Greywater + Drip Irrigation", desc: "Recycle kitchen and bathroom water for garden irrigation. Keeps plants alive and surroundings cool even in peak summer.", tag: "Water Smart" },
          { icon: "🌀", title: "Earth Air Tunnel (Passive Cooling)", desc: "Underground tunnels that pre-cool incoming air using earth's stable temperature. Advanced but extremely effective in NCR soil.", tag: "Advanced" },
          { icon: "❄️", title: "District Cooling Integration", desc: "Explore connection to Delhi's expanding district cooling network. Bulk chilled water is far cheaper than individual ACs.", tag: "Future-ready" },
          { icon: "🌿", title: "Food Forest Design", desc: "Design your compound as a productive food forest — multi-canopy food trees + understorey plants that cool and feed.", tag: "Visionary" }
        ],
        tempReduction: "6–9°C",
        electricitySaving: "60–80%"
      }
    }
  },

  residential: {
    apartment: {
      low: {
        suggestions: [
          { icon: "🪟", title: "Window Films", desc: "Apply solar reflective films on windows yourself. Blocks 70% of heat and glare. Cost: ₹50–₹100 per sq ft.", tag: "Easy" },
          { icon: "🌿", title: "Indoor Plants", desc: "Snake plant, spider plant, and aloe vera improve indoor air quality and add natural cooling. No outdoor space needed.", tag: "Indoor" },
          { icon: "💨", title: "Fan Reversal in Summer", desc: "Run ceiling fans counter-clockwise in summer for a wind-chill effect. Most fans have a small switch for this.", tag: "Zero Cost" },
          { icon: "🎨", title: "Light Coloured Walls", desc: "Paint interior walls in light shades (white, cream, soft yellow). Light colours reflect heat rather than absorbing it.", tag: "DIY" }
        ],
        tempReduction: "1–2°C",
        electricitySaving: "10–20%"
      },
      medium: {
        suggestions: [
          { icon: "🌱", title: "Society Rooftop Garden", desc: "Convince your RWA to set up a collective rooftop garden. Shared cost, shared benefit — cool for all floors.", tag: "Community" },
          { icon: "🌀", title: "Energy-Efficient Appliances", desc: "Replace fridge, washing machine, and AC with 5-star rated ones. Reduces heat emission inside the flat significantly.", tag: "Upgrade" },
          { icon: "🎨", title: "Exterior Heat-Reflective Paint", desc: "Work with your society to paint the building exterior with heat-reflective paint. One coat lasts 8–10 years.", tag: "Society Level" },
          { icon: "🌿", title: "Vertical Balcony Garden", desc: "Install a modular vertical planter system on your balcony. Up to 40 plants in 2 sq ft space.", tag: "Space-Smart" },
          { icon: "💧", title: "Mist Fan for Balcony", desc: "Install a mist fan on your balcony for outdoor cooling. Reduces ambient temp by 5°C instantly.", tag: "Fun & Cool" }
        ],
        tempReduction: "2–4°C",
        electricitySaving: "25–35%"
      },
      high: {
        suggestions: [
          { icon: "⚡", title: "Solar + Battery Backup", desc: "Install rooftop solar (via society agreement) with battery backup. Survive power cuts AND cut bills.", tag: "Premium" },
          { icon: "❄️", title: "Centralised Smart AC", desc: "Upgrade to a centralised multi-zone inverter system with smart scheduling. 50% more efficient than room ACs.", tag: "Comfort" },
          { icon: "🌊", title: "Cool Roof Society Project", desc: "Fund and coordinate a society-wide cool roof initiative. Collective impact is 10× more than individual action.", tag: "Leadership" },
          { icon: "🌿", title: "Biophilic Interior Design", desc: "Design your flat interior with green walls, water features, and natural materials. Living indoors feels like a forest retreat.", tag: "Luxury" },
          { icon: "📱", title: "Smart Energy Monitor", desc: "Install a real-time energy dashboard. Understand exactly which appliances waste energy and optimise usage.", tag: "Data-Driven" }
        ],
        tempReduction: "4–6°C",
        electricitySaving: "40–55%"
      }
    },

    independent: {
      low: {
        suggestions: [
          { icon: "🌳", title: "Plant 5 Trees This Monsoon", desc: "During monsoon, plant 5 native trees (neem, jamun, peepal) around your house. Free if you get saplings from DDA nurseries.", tag: "Free" },
          { icon: "🎨", title: "Lime Wash Your Compound Wall", desc: "Apply white lime wash on compound walls to reflect heat. Costs under ₹500 and visibly cools the compound.", tag: "Traditional" },
          { icon: "🌿", title: "Herb Garden on Windowsill", desc: "Grow tulsi, mint, and coriander on windowsills. Adds greenery, provides fresh herbs, and cools window air.", tag: "Productive" },
          { icon: "💧", title: "Drip Irrigation for Existing Plants", desc: "Set up simple drip irrigation. Keeps plants healthy in summer without water waste. DIY kit: ₹800–₹1,500.", tag: "DIY" }
        ],
        tempReduction: "2–4°C",
        electricitySaving: "15–25%"
      },
      medium: {
        suggestions: [
          { icon: "🌱", title: "Shade Pergola", desc: "Build a bamboo or mild-steel pergola over your courtyard and train creepers on it. Creates a cool outdoor room.", tag: "Design" },
          { icon: "💧", title: "Rainwater Harvesting System", desc: "Install a complete RWH system. Use collected water for garden and roof cooling. Very effective in NCR.", tag: "Sustainable" },
          { icon: "🌀", title: "Attic Ventilation", desc: "Install ridge vents or attic fans. Trapped hot air in attic raises indoor temp by 3–4°C — ventilating it helps massively.", tag: "Smart" },
          { icon: "🌿", title: "Food Forest Compound", desc: "Design your compound as a multi-layer food forest. Dense planting creates its own microclimate.", tag: "Ecosystem" }
        ],
        tempReduction: "4–5°C",
        electricitySaving: "30–40%"
      },
      high: {
        suggestions: [
          { icon: "⚡", title: "Solar + EV Charging", desc: "Install 4–6kW solar, power your home AND charge an e-scooter. Future-proof your house completely.", tag: "Future" },
          { icon: "🌊", title: "Swimming Pool / Water Feature", desc: "A garden pool or decorative water body lowers surrounding temp by 4–6°C through evaporation.", tag: "Luxury" },
          { icon: "🌿", title: "Full Green Roof", desc: "Convert flat roof into a lush garden with irrigation. Premium but transforms your home into a cool oasis.", tag: "Premium" },
          { icon: "💧", title: "Greywater Recycling System", desc: "Install a complete greywater treatment and reuse system. Water bills drop to near zero for garden irrigation.", tag: "Zero Waste" },
          { icon: "🌀", title: "Passive House Design Retrofit", desc: "Hire a green architect to retrofit your home with passive cooling principles — insulation, thermal mass, shading.", tag: "Architecture" }
        ],
        tempReduction: "6–8°C",
        electricitySaving: "55–75%"
      }
    }
  },

  green: {
    apartment: {
      low: {
        suggestions: [
          { icon: "🌿", title: "Connect With Your Green Surroundings", desc: "Open windows toward parks and green areas early morning (5–8 AM) to draw in the coolest air of the day.", tag: "Free" },
          { icon: "🪟", title: "Mosquito Net + Open Windows", desc: "In green areas, you can safely sleep with open windows using good mosquito nets. Natural cooling at zero cost.", tag: "Easy" },
          { icon: "🌱", title: "Composting for Community Garden", desc: "Start composting kitchen waste. Share compost with the colony garden. Healthier plants = more cooling for everyone.", tag: "Community" },
          { icon: "💨", title: "Strategic Window Timing", desc: "Open east windows at sunrise for cool air, close before 10 AM and open again after sunset. A daily cooling ritual.", tag: "Habit" }
        ],
        tempReduction: "1–2°C",
        electricitySaving: "20–30%"
      },
      medium: {
        suggestions: [
          { icon: "🌳", title: "Sponsor a Street Tree", desc: "Donate to DDA or local NGOs to plant a tree in your neighbourhood. ₹2,000–₹5,000 plants + maintains one tree.", tag: "Contribution" },
          { icon: "🌱", title: "Community Composting Hub", desc: "Set up a building-wide composting station. Reduces landfill waste and creates free organic material for gardens.", tag: "Collective" },
          { icon: "🌀", title: "Natural Ventilation Mapping", desc: "Hire a ventilation consultant to map airflows in your flat. Redesign furniture placement and window usage for max breeze.", tag: "Smart" },
          { icon: "💧", title: "Rainwater Collection Barrel", desc: "Place large barrels under drainpipes to collect roof runoff. Use for watering plants and keeping roof cool.", tag: "Simple" }
        ],
        tempReduction: "2–3°C",
        electricitySaving: "25–35%"
      },
      high: {
        suggestions: [
          { icon: "⚡", title: "Solar + Community Battery", desc: "Lead a society-wide solar + shared battery project. Green area locations often have minimal shading — ideal for solar.", tag: "Vision" },
          { icon: "🌿", title: "Nature-Based Interior Design", desc: "Design your home as a biophilic sanctuary — living walls, natural stone, bamboo flooring, indoor water features.", tag: "Luxury" },
          { icon: "🌊", title: "Garden Pond + Fish", desc: "A garden pond with fish controls mosquitoes naturally and cools the immediate surroundings noticeably.", tag: "Ecosystem" },
          { icon: "📱", title: "Air Quality + Heat Monitor", desc: "Install sensors to track indoor AQI and temperature. Understand when to open/close windows for optimal conditions.", tag: "Data" }
        ],
        tempReduction: "3–5°C",
        electricitySaving: "40–60%"
      }
    },

    independent: {
      low: {
        suggestions: [
          { icon: "🌳", title: "Mulch Your Garden Soil", desc: "Cover garden soil with a 3-inch layer of dry leaves or straw mulch. Reduces soil temperature by 8°C and saves water.", tag: "Easy" },
          { icon: "🌿", title: "Shade Garden Design", desc: "Rearrange plants to create a layered shade canopy — tall trees → medium shrubs → ground cover. Natural AC effect.", tag: "Design" },
          { icon: "💧", title: "Evening Garden Sprinkling", desc: "Water your garden in the evening. Evaporation cools surrounding air as night falls. Use a simple hand sprinkler.", tag: "Zero Cost" },
          { icon: "🌱", title: "Native Plant Swap", desc: "Replace ornamental plants with native Delhi species (neem, amaltas, gulmohar). They survive summer without extra water.", tag: "Smart" }
        ],
        tempReduction: "3–5°C",
        electricitySaving: "20–35%"
      },
      medium: {
        suggestions: [
          { icon: "🌳", title: "Food Forest Design", desc: "Convert your garden into a productive multi-canopy food forest. Provides cooling, food, and biodiversity all in one.", tag: "Productive" },
          { icon: "💧", title: "Grey + Rainwater Recycling", desc: "Connect kitchen sink and bathroom grey water to garden drip irrigation. Near-zero water bills, always-green garden.", tag: "Efficient" },
          { icon: "🌊", title: "Water Harvesting Pond", desc: "Dig a small garden pond (6×4 ft) for rainwater collection. It fills during monsoon and cools the area all summer.", tag: "Natural" },
          { icon: "🌿", title: "Bamboo Shade Structure", desc: "Build a bamboo shade structure over your main outdoor space. Bamboo grows fast, looks beautiful, and cools amazingly.", tag: "Aesthetic" }
        ],
        tempReduction: "5–7°C",
        electricitySaving: "35–50%"
      },
      high: {
        suggestions: [
          { icon: "⚡", title: "Solar + Greenhouse", desc: "Install solar panels AND a small greenhouse for year-round growing. Use solar-powered drip irrigation.", tag: "Premium" },
          { icon: "🌊", title: "Natural Swimming Pond", desc: "A natural filtration swimming pond (no chemicals) uses plants to filter water — zero chemical use, maximum cool.", tag: "Visionary" },
          { icon: "🌿", title: "Certified Green Home", desc: "Pursue GRIHA (India's green building certification) for your home. Adds resale value and establishes best practices.", tag: "Certified" },
          { icon: "🌀", title: "Earth Sheltering", desc: "Partially bury or berth the back of your home in an earthen mound. Earth stays at 18–22°C year-round in NCR.", tag: "Advanced" },
          { icon: "💧", title: "Zero Water Waste System", desc: "Install complete water audit and closed-loop grey/black water recycling. Your home produces zero water waste.", tag: "Zero Waste" }
        ],
        tempReduction: "7–10°C",
        electricitySaving: "60–85%"
      }
    }
  }
};


// ---------- 3. GENERATE SOLUTIONS FUNCTION ----------
// This is called when user clicks the "Generate My Solutions" button

function generateSolutions() {

  // Step A: Find which option the user selected in each group
  const selectedArea   = document.querySelector('[data-group="area"].selected');
  const selectedHouse  = document.querySelector('[data-group="house"].selected');
  const selectedBudget = document.querySelector('[data-group="budget"].selected');

  // Step B: Get the VALUES from the selected buttons
  const area   = selectedArea   ? selectedArea.getAttribute('data-value')   : null;
  const house  = selectedHouse  ? selectedHouse.getAttribute('data-value')  : null;
  const budget = selectedBudget ? selectedBudget.getAttribute('data-value') : null;

  // Step C: Show error if anything is missing
  const resultsInner = document.getElementById('results-inner');

  if (!area || !house || !budget) {
    resultsInner.innerHTML = `
      <div class="error-msg">
        ⚠️ Please select one option for each question (Area Type, House Type, and Budget) before generating solutions.
      </div>
    `;
    resultsInner.classList.add('visible');
    resultsInner.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return; // Stop the function here
  }

  // Step D: Look up the matching solutions from our data object
  const data = solutionsData[area][house][budget];

  // Step E: Create the display names for meta chips
  const areaNames   = { urban: "🏙️ Urban", residential: "🏘️ Residential", green: "🌳 Green Area" };
  const houseNames  = { apartment: "🏢 Apartment", independent: "🏡 Independent House" };
  const budgetNames = { low: "🪙 Low (< ₹5k)", medium: "💵 Medium (₹5k–₹50k)", high: "💎 High (₹50k+)" };

  // Step F: Build the solution cards HTML
  let solutionCardsHTML = '';
  data.suggestions.forEach(function(sol) {
    solutionCardsHTML += `
      <div class="sol-card">
        <div class="sol-card-icon">${sol.icon}</div>
        <h4>${sol.title}</h4>
        <p>${sol.desc}</p>
        <span class="sol-tag">${sol.tag}</span>
      </div>
    `;
  });

  // Step G: Assemble the full results HTML block
  resultsInner.innerHTML = `
    <div class="results-header">
      <div class="section-label">Your Action Plan</div>
      <h2 class="section-title">Your Personalized Cooling Solutions</h2>
      <p class="section-sub">Based on your inputs, here are the best cooling strategies for your home.</p>
    </div>

    <div class="results-meta">
      <div class="meta-chip">
        <span class="chip-label">Area</span>
        <span class="chip-val">${areaNames[area]}</span>
      </div>
      <div class="meta-chip">
        <span class="chip-label">Home</span>
        <span class="chip-val">${houseNames[house]}</span>
      </div>
      <div class="meta-chip">
        <span class="chip-label">Budget</span>
        <span class="chip-val">${budgetNames[budget]}</span>
      </div>
    </div>

    <div class="impact-row">
      <div class="impact-card">
        <div class="impact-icon">🌡️</div>
        <div>
          <div class="impact-val">${data.tempReduction}</div>
          <div class="impact-desc">Estimated indoor temperature reduction</div>
        </div>
      </div>
      <div class="impact-card">
        <div class="impact-icon">⚡</div>
        <div>
          <div class="impact-val">${data.electricitySaving}</div>
          <div class="impact-desc">Estimated electricity savings</div>
        </div>
      </div>
    </div>

    <div class="solutions-title">✅ ${data.suggestions.length} Recommended Actions</div>
    <div class="solutions-grid">
      ${solutionCardsHTML}
    </div>
  `;

  // Step H: Show the results section with animation
  resultsInner.classList.add('visible');

  // Step I: Smoothly scroll to the results
  setTimeout(function() {
    resultsInner.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}


// ---------- 4. STATS COUNTER ANIMATION ----------
// Makes the numbers count up when they scroll into view

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');

  counters.forEach(function(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 1800; // 1.8 seconds
    const step = target / (duration / 16); // ~60fps
    let current = 0;

    const timer = setInterval(function() {
      current += step;
      if (current >= target) {
        counter.textContent = target.toLocaleString('en-IN'); // Indian number format
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString('en-IN');
      }
    }, 16);
  });
}

// Use IntersectionObserver to trigger counter only when section is visible
const statsSection = document.querySelector('.stats-section');
let countersAnimated = false;

if (statsSection) {
  const observer = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting && !countersAnimated) {
      countersAnimated = true;
      animateCounters();
    }
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}


// ---------- 5. NAVBAR SHADOW ON SCROLL ----------
// Adds a more visible shadow when user scrolls down

window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});