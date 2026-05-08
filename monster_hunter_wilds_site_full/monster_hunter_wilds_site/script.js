const monsters = [
  {id:"chatacabra", name:"Chatacabra", image:"images/chatacabra.jpg", difficulty:"easy", type:"Amphibian", habitat:"Windward Plains", weaknesses:["Fire","Thunder"], attacks:["Tongue grab","Body slam","Sticky forelimb strikes"], tips:"Stay near its sides and avoid standing directly in front of it."},
  {id:"doshaguma", name:"Doshaguma", image:"images/doshaguma.jpg", difficulty:"medium", type:"Fanged Beast", habitat:"Windward Plains", weaknesses:["Ice","Thunder"], attacks:["Charging swipes","Ground pounds","Roars"], tips:"Watch its shoulders and dodge sideways."},
  {id:"balahara", name:"Balahara", image:"images/balahara.jpg", difficulty:"medium", type:"Leviathan", habitat:"Windward Plains", weaknesses:["Ice","Water"], attacks:["Sand traps","Burrowing attacks","Bite attacks"], tips:"Keep moving so you do not get trapped."},
  {id:"quematrice", name:"Quematrice", image:"images/quematrice.jpg", difficulty:"easy", type:"Brute Wyvern", habitat:"Windward Plains", weaknesses:["Water"], attacks:["Tail sparks","Pecking attacks","Fire bursts"], tips:"Punish it after fire attacks."},
  {id:"uth-duna", name:"Uth Duna", image:"images/uth-duna.jpg", difficulty:"hard", type:"Leviathan", habitat:"Scarlet Forest", weaknesses:["Thunder","Fire"], attacks:["Water waves","Body slides","Splash attacks"], tips:"Attack after large water moves."},
  {id:"rompopolo", name:"Rompopolo", image:"images/rompopolo.jpg", difficulty:"medium", type:"Brute Wyvern", habitat:"Oilwell Basin", weaknesses:["Water","Ice"], attacks:["Gas explosions","Tail hits","Poison attacks"], tips:"Avoid gas clouds before they explode."},
  {id:"rey-dau", name:"Rey Dau", image:"images/rey-dau.jpg", difficulty:"hard", type:"Flying Wyvern", habitat:"Windward Plains", weaknesses:["Water","Ice"], attacks:["Lightning rail attack","Dive attacks","Tail strikes"], tips:"Punish after lightning attacks."},
  {id:"nerscylla", name:"Nerscylla", image:"images/nerscylla.jpg", difficulty:"medium", type:"Temnoceran", habitat:"Iceshard Cliffs", weaknesses:["Fire","Thunder"], attacks:["Web traps","Poison stinger","Ceiling drops"], tips:"Avoid webs and use fire weapons."},
  {id:"hirabami", name:"Hirabami", image:"images/hirabami.jpg", difficulty:"medium", type:"Leviathan", habitat:"Iceshard Cliffs", weaknesses:["Fire","Thunder"], attacks:["Gliding attacks","Ice movement","Tail swings"], tips:"Wait for it to stop gliding."},
  {id:"ajarakan", name:"Ajarakan", image:"images/ajarakan.jpg", difficulty:"hard", type:"Fanged Beast", habitat:"Oilwell Basin", weaknesses:["Water","Ice"], attacks:["Explosive punches","Leaping slams","Heavy attacks"], tips:"Attack after large slam attacks."},
  {id:"nu-udra", name:"Nu Udra", image:"images/nu-udra.jpg", difficulty:"hard", type:"Cephalopod", habitat:"Oilwell Basin", weaknesses:["Water","Thunder"], attacks:["Tentacle strikes","Oil attacks","Wide slams"], tips:"Watch tentacle movement carefully."},
  {id:"jin-dahaad", name:"Jin Dahaad", image:"images/jin-dahaad.jpg", difficulty:"very hard", type:"Leviathan", habitat:"Iceshard Cliffs", weaknesses:["Fire","Thunder"], attacks:["Ice storms","Charges","Freezing breath"], tips:"Avoid overcommitting to attacks."},
  {id:"guardian-doshaguma", name:"Guardian Doshaguma", image:"images/guardian-doshaguma.jpg", difficulty:"hard", type:"Guardian", habitat:"Ruins", weaknesses:["Ice","Thunder"], attacks:["Heavy swipes","Guardian slams","Rush attacks"], tips:"Wait for heavy attacks to finish."},
  {id:"guardian-rathalos", name:"Guardian Rathalos", image:"images/guardian-rathalos.jpg", difficulty:"hard", type:"Guardian", habitat:"Ruins", weaknesses:["Dragon","Thunder"], attacks:["Fireballs","Flying claws","Tail attacks"], tips:"Attack when grounded."},
  {id:"guardian-arkveld", name:"Guardian Arkveld", image:"images/guardian-arkveld.jpg", difficulty:"very hard", type:"Guardian", habitat:"Ruins", weaknesses:["Dragon","Thunder"], attacks:["Chain strikes","Energy bursts","Long-range slams"], tips:"Stay mobile and punish recovery."},
  {id:"guardian-fulgur-anjanath", name:"Guardian Fulgur Anjanath", image:"images/guardian-fulgur-anjanath.jpg", difficulty:"hard", type:"Guardian", habitat:"Ruins", weaknesses:["Ice","Water"], attacks:["Electric bites","Thunder breath","Stomps"], tips:"Attack legs when safe."},
  {id:"zoh-shia", name:"Zoh Shia", image:"images/zoh-shia.jpg", difficulty:"very hard", type:"Guardian", habitat:"Story Arena", weaknesses:["Dragon","Thunder"], attacks:["Energy blasts","Crystal attacks","Arena attacks"], tips:"Focus on survival first."},
  {id:"arkveld", name:"Arkveld", image:"images/arkveld.jpg", difficulty:"very hard", type:"Flying Wyvern", habitat:"Story Areas", weaknesses:["Dragon","Thunder"], attacks:["Chain wings","Energy grabs","Aerial dives"], tips:"Punish missed grabs."},
  {id:"gore-magala", name:"Gore Magala", image:"images/gore-magala.jpg", difficulty:"very hard", type:"Unknown", habitat:"Wounded Hollow", weaknesses:["Fire","Dragon"], attacks:["Frenzy clouds","Wing slams","Dark projectiles"], tips:"Avoid frenzy clouds."},
  {id:"yian-kut-ku", name:"Yian Kut-Ku", image:"images/yian-kut-ku.jpg", difficulty:"easy", type:"Bird Wyvern", habitat:"Scarlet Forest", weaknesses:["Ice","Water"], attacks:["Pecks","Fireballs","Charges"], tips:"Attack after charge attacks."},
  {id:"gypceros", name:"Gypceros", image:"images/gypceros.jpg", difficulty:"medium", type:"Bird Wyvern", habitat:"Forest Areas", weaknesses:["Fire"], attacks:["Flash attack","Poison spit","Tail swings"], tips:"Bring antidotes."},
  {id:"rathian", name:"Rathian", image:"images/rathian.jpg", difficulty:"medium", type:"Flying Wyvern", habitat:"Forest / Plains", weaknesses:["Dragon","Thunder"], attacks:["Poison tail flip","Fireballs","Charges"], tips:"Watch out for poison tail attacks."},
  {id:"rathalos", name:"Rathalos", image:"images/rathalos.jpg", difficulty:"hard", type:"Flying Wyvern", habitat:"Forest / Plains", weaknesses:["Dragon","Thunder"], attacks:["Fireballs","Flying attacks","Tail swings"], tips:"Attack after landing."},
  {id:"blangonga", name:"Blangonga", image:"images/blangonga.jpg", difficulty:"medium", type:"Fanged Beast", habitat:"Iceshard Cliffs", weaknesses:["Fire"], attacks:["Snow throws","Punches","Pack attacks"], tips:"Avoid getting surrounded."},
  {id:"congalala", name:"Congalala", image:"images/congalala.jpg", difficulty:"medium", type:"Fanged Beast", habitat:"Scarlet Forest", weaknesses:["Fire","Ice"], attacks:["Gas attacks","Belly slams","Swipes"], tips:"Avoid standing behind it."},
  {id:"gravios", name:"Gravios", image:"images/gravios.jpg", difficulty:"hard", type:"Flying Wyvern", habitat:"Oilwell Basin", weaknesses:["Water","Dragon"], attacks:["Heat beam","Body roll","Gas attacks"], tips:"Aim for weak spots."},
  {id:"mizutsune", name:"Mizutsune", image:"images/mizutsune.jpg", difficulty:"hard", type:"Leviathan", habitat:"Scarlet Forest", weaknesses:["Thunder","Dragon"], attacks:["Bubble attacks","Water beams","Sliding attacks"], tips:"Watch your footing."},
  {id:"lagiacrus", name:"Lagiacrus", image:"images/lagiacrus.jpg", difficulty:"hard", type:"Leviathan", habitat:"Aquatic Areas", weaknesses:["Fire","Dragon"], attacks:["Electric charges","Slams","Bites"], tips:"Avoid charged attacks."},
  {id:"seregios", name:"Seregios", image:"images/seregios.jpg", difficulty:"hard", type:"Flying Wyvern", habitat:"Desert / Plains", weaknesses:["Thunder","Ice"], attacks:["Scale projectiles","Dive kicks","Bleeding attacks"], tips:"Heal bleeding quickly."},
  {id:"gogmazios", name:"Gogmazios", image:"images/gogmazios.jpg", difficulty:"very hard", type:"Elder Dragon", habitat:"Special Arena", weaknesses:["Dragon","Fire"], attacks:["Body slams","Oil attacks","Huge beams"], tips:"Focus on survival and positioning."}
];

const weapons = [
  {id:"great-sword", name:"Great Sword", image:"images/great-sword.jpg", playstyle:"Slow but extremely powerful.", strengths:["Very high damage","Great charged attacks","Good for hit-and-run openings"], weaknesses:["Slow movement","Requires timing","Missed attacks are costly"], tips:"Wait for openings and use charged attacks carefully."},
  {id:"long-sword", name:"Long Sword", image:"images/long-sword.jpg", playstyle:"Fast, stylish, and focused on counters.", strengths:["Good reach","Strong combos","Rewarding counter attacks"], weaknesses:["Needs good timing","Can be risky","Requires gauge management"], tips:"Build your spirit meter and use counters when you know monster patterns."},
  {id:"sword-shield", name:"Sword and Shield", image:"images/sword-shield.jpg", playstyle:"Balanced weapon that is beginner friendly.", strengths:["Easy to use","Can block","Good mobility","Can use items quickly"], weaknesses:["Lower range","Lower burst damage","Needs constant pressure"], tips:"Use it to safely learn monster patterns while still staying aggressive."},
  {id:"dual-blades", name:"Dual Blades", image:"images/dual-blades.jpg", playstyle:"Very fast weapon with aggressive close-range attacks.", strengths:["Fast attacks","Great mobility","High elemental damage potential"], weaknesses:["Short range","Uses stamina quickly","Can be unsafe if greedy"], tips:"Use demon mode carefully and do not waste all your stamina."},
  {id:"hammer", name:"Hammer", image:"images/hammer.jpg", playstyle:"Heavy blunt weapon focused on stunning monsters.", strengths:["Can stun monsters","High impact damage","Simple goal: hit the head"], weaknesses:["Short range","No cutting damage","Needs good positioning"], tips:"Aim for the monster's head when safe."},
  {id:"hunting-horn", name:"Hunting Horn", image:"images/hunting-horn.jpg", playstyle:"Blunt weapon that attacks while giving buffs.", strengths:["Team support","Can stun monsters","Useful buffs"], weaknesses:["Takes practice","Slower than light weapons","Song management"], tips:"Keep your buffs active while attacking the monster's head."},
  {id:"lance", name:"Lance", image:"images/lance.jpg", playstyle:"Defensive weapon with strong guarding and precise pokes.", strengths:["Excellent guard","Safe positioning","Consistent damage"], weaknesses:["Lower mobility","Can feel slow","Needs patience"], tips:"Block dangerous attacks and stay close with steady pokes."},
  {id:"gunlance", name:"Gunlance", image:"images/gunlance.jpg", playstyle:"Defensive lance mixed with explosive shelling.", strengths:["Strong guard","Explosive damage","Good burst attacks"], weaknesses:["Slow movement","Sharpness management","Reload timing"], tips:"Use shelling and guard together. Do not forget to reload."},
  {id:"switch-axe", name:"Switch Axe", image:"images/switch-axe.jpg", playstyle:"Transforming weapon that swaps between axe and sword modes.", strengths:["High damage","Long reach","Strong transformation attacks"], weaknesses:["Limited defense","Needs meter management","Can overcommit"], tips:"Use axe mode for reach and sword mode when you have a good opening."},
  {id:"charge-blade", name:"Charge Blade", image:"images/charge-blade.jpg", playstyle:"Complex weapon that switches between sword/shield and axe.", strengths:["Strong defense","Huge burst damage","Very flexible"], weaknesses:["Complicated","Requires phial management","Punishes mistakes"], tips:"Charge phials safely, then use axe attacks during big openings."},
  {id:"insect-glaive", name:"Insect Glaive", image:"images/insect-glaive.jpg", playstyle:"Mobile weapon with aerial movement and kinsect buffs.", strengths:["Great mobility","Aerial attacks","Self-buff system"], weaknesses:["Needs extract management","Lower damage without buffs","Can be technical"], tips:"Collect extracts before fully committing to attacks."},
  {id:"light-bowgun", name:"Light Bowgun", image:"images/light-bowgun.jpg", playstyle:"Mobile ranged weapon that uses different ammo types.", strengths:["Good mobility","Status ammo options","Safe distance"], weaknesses:["Needs ammo management","Lower defense","Positioning matters"], tips:"Stay mobile and use the right ammo for the monster."},
  {id:"heavy-bowgun", name:"Heavy Bowgun", image:"images/heavy-bowgun.jpg", playstyle:"Powerful ranged weapon with heavy firepower.", strengths:["High ranged damage","Strong special ammo","Can use shields depending on build"], weaknesses:["Slow movement","Ammo management","Unsafe if caught"], tips:"Set up at safe angles and avoid standing too close."},
  {id:"bow", name:"Bow", image:"images/bow.jpg", playstyle:"Fast ranged weapon focused on stamina and positioning.", strengths:["Good mobility","Elemental damage","Can attack from distance"], weaknesses:["Needs stamina control","Lower defense","Requires aiming"], tips:"Keep distance, aim carefully, and watch stamina."}
];

function loadMonsters() {
  const grid = document.getElementById("monsterGrid");
  const search = document.getElementById("monsterSearch");
  const filter = document.getElementById("monsterFilter");
  if (!grid) return;

  function showMonsters() {
    const searchText = search.value.toLowerCase();
    const difficulty = filter.value;
    const filtered = monsters.filter(function(monster) {
      const matchesSearch = monster.name.toLowerCase().includes(searchText) || monster.type.toLowerCase().includes(searchText) || monster.habitat.toLowerCase().includes(searchText);
      const matchesDifficulty = difficulty === "all" || monster.difficulty === difficulty;
      return matchesSearch && matchesDifficulty;
    });
    grid.innerHTML = filtered.length ? filtered.map(function(monster) {
      return `<article class="card"><img class="card-img" src="${monster.image}" alt="${monster.name}"><h3>${monster.name}</h3><p><strong>Type:</strong> 
      ${monster.type}</p><p><strong>Habitat:</strong> ${monster.habitat}</p><p><strong>Difficulty:</strong> ${monster.difficulty}
      </p><a href="monster-detail.html?id=${monster.id}">View Details</a></article>`;
    }).join("") : `<p>No monsters found. Try another search.</p>`;
  }

  search.addEventListener("input", showMonsters);
  filter.addEventListener("change", showMonsters);
  showMonsters();
}

function loadWeapons() {
  const grid = document.getElementById("weaponGrid");
  if (!grid) return;
  grid.innerHTML = weapons.map(function(weapon) {
    return `<article class="card"><img class="card-img" src="${weapon.image}" alt="${weapon.name}"><h3>${weapon.name}</h3>
    <p>${weapon.playstyle}</p><a href="weapon-detail.html?id=${weapon.id}">View Details</a></article>`;
  }).join("");
}

function getIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function loadMonsterDetail() {
  const container = document.getElementById("monsterDetail");
  if (!container) return;

  const monster = monsters.find(function(item) {
    return item.id === getIdFromUrl();
  }) || monsters[0];

  container.innerHTML = `
    <div class="detail-card">
      <img class="detail-img" src="${monster.image}" alt="${monster.name}">

      <h1>${monster.name}</h1>

      <p><strong>Difficulty:</strong> ${monster.difficulty}</p>
      <p><strong>Type:</strong> ${monster.type}</p>
      <p><strong>Habitat:</strong> ${monster.habitat}</p>

      <div class="detail-section">
        <h2>Weaknesses</h2>
        ${monster.weaknesses.map(function(item) {
          return `<span class="badge">${item}</span>`;
        }).join("")}
      </div>

      <div class="detail-section">
        <h2>Attack Patterns</h2>
        <ul>
          ${monster.attacks.map(function(item) {
            return `<li>${item}</li>`;
          }).join("")}
        </ul>
      </div>

      <div class="detail-section">
        <h2>Strategy / Tips</h2>
        <p>${monster.tips}</p>
      </div>

      <a class="btn" href="monsters.html">Back to Monsters</a>
    </div>
  `;
}

function loadWeaponDetail() {
  const container = document.getElementById("weaponDetail");
  if (!container) return;

  const weapon = weapons.find(function(item) {
    return item.id === getIdFromUrl();
  }) || weapons[0];

  container.innerHTML = `
    <div class="detail-card">
      <img class="detail-img" src="${weapon.image}" alt="${weapon.name}">

      <h1>${weapon.name}</h1>

      <p><strong>Playstyle:</strong> ${weapon.playstyle}</p>

      <div class="detail-section">
        <h2>Strengths</h2>
        <ul>
          ${weapon.strengths.map(function(item) {
            return `<li>${item}</li>`;
          }).join("")}
        </ul>
      </div>

      <div class="detail-section">
        <h2>Weaknesses</h2>
        <ul>
          ${weapon.weaknesses.map(function(item) {
            return `<li>${item}</li>`;
          }).join("")}
        </ul>
      </div>

      <div class="detail-section">
        <h2>Combos / Tips</h2>
        <p>${weapon.tips}</p>
      </div>

      <a class="btn" href="weapons.html">Back to Weapons</a>
    </div>
  `;
}

loadMonsters();
loadWeapons();
loadMonsterDetail();
loadWeaponDetail();
