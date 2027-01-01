
/* Portfolio sub-menu, in order: photo booth templates first (the main
   collection), category by category — then the other design work.
   "slug" is the shareable address: #/portfolio/<slug>. */
var BOOTH_CATS = [
  {id:"all",        label:"All Photo Booth Templates", slug:"photo-booth-templates"},
  {id:"quince",     label:"Quinceañera",               slug:"quinceanera"},
  {id:"wedding",    label:"Wedding",                   slug:"wedding"},
  {id:"sweet16",    label:"Sweet 16",                  slug:"sweet-16"},
  {id:"birthday",   label:"Birthday",                  slug:"birthday"},
  {id:"babyshower", label:"Baby Shower",               slug:"baby-shower"},
  {id:"corporate",  label:"Corporate",                 slug:"corporate"},
  {id:"christmas",  label:"Christmas & Holiday",       slug:"christmas-holiday"},
  {id:"galentines", label:"Galentine's",               slug:"galentines"},
  {id:"invite",     label:"Invitation-Matched Sets",   slug:"invitation-matched-sets"}
];
var OTHER_CATS = [
  {id:"aplus",        label:"A+ Content & Book Design", slug:"amazon-a-plus-content-book-design"},
  {id:"social",       label:"Social Media",          slug:"social-media"},
  {id:"logo",         label:"Logo & Branding",       slug:"logo-branding"},
  {id:"print",        label:"Brochure & Flyer Design", slug:"print-brochure-flyer"},
  {id:"menu",         label:"Menu Design",           slug:"menu-design"},
  {id:"ebook",        label:"Ebook & Book Cover",    slug:"ebook-book-cover"},
  {id:"presentation", label:"Presentation",          slug:"presentation"},
  {id:"invitation",   label:"Invitation",            slug:"invitation"},
  {id:"retouching",   label:"Photo Retouching",      slug:"photo-retouching"},
  {id:"aiads",        label:"AI Product Ads",        slug:"ai-product-ads"}
];
var CATS = BOOTH_CATS.concat(OTHER_CATS);
var CAT_BY_ID = {}, CAT_BY_SLUG = {}, BOOTH_IDS = {};
CATS.forEach(function(c){ CAT_BY_ID[c.id] = c; CAT_BY_SLUG[c.slug] = c; });
BOOTH_CATS.forEach(function(c){ if (c.id !== "all") BOOTH_IDS[c.id] = true; });
var CAT_LABEL = {};
CATS.forEach(function(c){ CAT_LABEL[c.id] = c.label; });
CAT_LABEL.invite = "Invitation-Matched Set";

/* file, title, category — every image is a real Designlens design.
   Invitation-matched sets: add entries with category "invite" here when
   the mockups arrive (e.g. ["INV1","Blush Wedding — Invitation Matched","invite"]);
   the filter and collection will pick them up automatically. */
var WORKS = [
  ["B20","Red & Purple Floral Wedding","wedding"],
  ["B11","Pink Floral Quinceañera","quince"],
  ["B14","Boho Floral Wedding","wedding"],
  ["B9","Royal Blue Quinceañera","quince"],
  ["B17","Pink Floral Sweet 16","sweet16"],
  ["B2","Red, Black & Gold Quinceañera","quince"],
  ["B28","18th Birthday — Black & Gold","birthday"],
  ["B5","Blue & Gold Quinceañera","quince"],
  ["B4","Merry Christmas","christmas"],
  ["B8","Green Floral Sweet 16","sweet16"],
  ["B13","Blue Butterfly Quinceañera","quince"],
  ["B22","Corporate Winter Party","corporate"],
  ["B1","Silver Floral Quinceañera","quince"],
  ["B29","Sunflower Wedding","wedding"],
  ["B15","Pink Floral XV","quince"],
  ["B3","1st Birthday","birthday"],
  ["B10","Blue Floral Quinceañera","quince"],
  ["B19","Blush Pink Quinceañera","quince"],
  ["B26","Galentine's Day","galentines"],
  ["B6","Silver Crown Quinceañera","quince"],
  ["B25","Blush Wedding","wedding"],
  ["B18","Black & Gold Quinceañera","quince"],
  ["B31","Kids Cartoon Birthday","birthday"],
  ["B12","Blush Pink Floral Quinceañera","quince"],
  ["B21","Sage Green XV","quince"],
  ["B7","Red & Gold Quinceañera","quince"],
  ["B23","Ice Blue XV","quince"],
  ["B16","Pink & White Quinceañera","quince"],
  ["B32","Red Dress Quinceañera","quince"],
  ["B24","Soft Pink Quinceañera","quince"],
  ["B27","Lavender Floral Quinceañera","quince"],
  ["B30","Rose Floral Quinceañera","quince"],
  ["B33","Pink Blossom Quinceañera","quince"],
  ["B34","Blue Star Quinceañera","quince"],
  /* More design work — new pieces join their category here as they arrive
     (social / logo / print / menu / ebook / presentation / invitation /
     retouching / aiads), and the sub-menu counts update on their own. */
  ["social-media","Gym Promo — Social Media Post","social"],
  ["logo-branding","PixOnr — Logo & Branding","logo"],
  ["book-cover","The Beauty of Nature — Book Cover","ebook"],
  /* A+ Content & Book Design — Amazon KDP listing panels, each with its
     own keyword title, alt text and description for search. */
  ["amazon-a-plus-content-kids-activity-book","Amazon A+ Content Design for Kids Activity Book","aplus",
   "Amazon A+ content design for the Awesome Adventures kids activity book, showing mazes, word puzzles and coloring pages for ages 6 to 10, designed by Designlens",
   "A+ content panels for Awesome Adventures, a 100+ activity book for kids aged 6–10 — mazes, connect the dots, color by numbers, word puzzles and spot-the-difference coloring, with the solutions and screen-free benefits sold in bright, parent-friendly panels."],
  ["amazon-a-plus-content-coloring-book","Cute Coloring Book A+ Content Design","aplus",
   "Amazon A+ content design for the Italian Sweetness Corner super cute coloring book, with kawaii bunny and fox cover art and sample coloring pages, designed by Designlens",
   "A+ content for Italian Sweetness Corner, a super cute kawaii coloring book — cover showcase, clear thick-outline sample pages, the 8.5 inch square format and 50+ unique pages, all wrapped in a rainbow-and-clouds Italian theme."],
  ["childrens-picture-book-a-plus-content-design","Children's Picture Book Cover & A+ Content Design","aplus",
   "Children's picture book cover and Amazon A+ content design for Mama Says It's Okay To Be Curious, with Leo the lion cub and storybook interior pages, designed by Designlens",
   "Book cover and A+ content for Mama Says It's Okay To Be Curious, a children's storybook about curiosity and respecting boundaries — front and back cover mockup, interior story spread and character panels in a soft pastel rainbow style."],
  ["kids-logic-puzzle-book-a-plus-content","Kids Logic Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for Detective Pets, a 50 logic puzzles book for kids aged 8 to 14 with cartoon dog and cat detectives, designed by Designlens",
   "A+ content for Detective Pets: 50 Logic Puzzles for Kids — a bold orange detective-squad theme selling critical thinking and deductive reasoning for ages 8–14, with logic grid previews and a rainy-day activity panel."],
  ["dog-food-cookbook-a-plus-content-design","Dog Food Cookbook A+ Content Design","aplus",
   "Amazon A+ content design for the Gourmet Dog Dishes homemade dog food cookbook, showing recipe bowls, healthy dogs and kitchen scenes, designed by Designlens",
   "A+ content for Gourmet Dog Dishes, a homemade dog food cookbook with 115+ recipes — fresh vegetable borders, recipes for every life stage from puppies to seniors, and benefit panels for a shiny coat, energy and digestion."],
  ["travel-trivia-book-a-plus-content-design","Travel Trivia Book A+ Content Design","aplus",
   "Amazon A+ content design for a travel trivia book, with boarding passes, a vintage world map, compass and travel photo pinboard panels, designed by Designlens",
   "A+ content for a fascinating travel trivia book — scrapbook-style panels with boarding passes, a vintage map and compass, hidden airport secrets and a photo pinboard of reader discoveries from 30+ countries."],
  ["blank-comic-book-a-plus-content-design","Blank Comic Book A+ Content Design for Kids","aplus",
   "Amazon A+ content design for a blank comic book for kids, with pop-art panels, empty comic strip templates and drawing hands, designed by Designlens",
   "A+ content for a blank comic book in loud pop-art style — WOW and BOOM speech bubbles, empty panel templates to draw in, 110 pages at 8.5 x 11 inches and a free prompt-ideas download panel."],
  ["parenting-book-a-plus-content-design","Parenting Book A+ Content Design","aplus",
   "Amazon A+ content design for the Stop Yelling, Start Connecting With Your Child peaceful parenting book, with framework cards and interior chapter pages, designed by Designlens",
   "A+ content for Stop Yelling, Start Connecting With Your Child, a peaceful parenting guide — an emotional hook panel, the Decode, Disarm and Respond framework in three cards, a real chapter spread and a calm-connection closing panel."],
  ["kids-journal-book-a-plus-content-design","Kids Journal Book A+ Content Design","aplus",
   "Amazon A+ content design for the 365 Days of Self-Empowerment Journal for kids, with rainbow cover art and daily prompt pages, designed by Designlens",
   "A+ content for the 365 Days of Self-Empowerment Journal, a daily journal for kids aged 8–12 — rainbow cover showcase, circled daily prompt pages and confidence-building panels that sell a full year of positive activities."],
  ["mystery-at-the-zoo-logic-puzzle-book-a-plus-content","Animal Logic Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for Mystery at the Zoo, 50 animal logic puzzles for kids, with jungle detective cover art and puzzle tracker pages, designed by Designlens",
   "A+ content for Mystery at the Zoo: 50 Animal Logic Puzzles for Kids — a jungle-green detective theme with logic grid explanations, a puzzle-solving tracker spread and solutions-and-badges panels for young sleuths."],
  ["school-sleuths-logic-puzzle-book-a-plus-content","School Logic Grid Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for School Sleuths logic grid puzzles for kids aged 8 to 12, with school detective cover art and tips pages, designed by Designlens",
   "A+ content for School Sleuths, 50 logic grid puzzles set in one school for kids aged 8–12 — moody plum detective styling, why-logic-puzzles-matter panels, a tips and tricks spread and a sleuth badge tracker."],
  ["animal-rescue-logic-puzzle-book-a-plus-content","Animal Rescue Logic Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for Animal Rescue Mission, 50 detective logic puzzles for kids with wildlife conservation facts, designed by Designlens",
   "A+ content for Animal Rescue Mission, 50 detective logic puzzles for ages 8–14 — jungle adventure panels pairing logic grids with wildlife conservation facts, step-by-step solutions and screen-free learning benefits."],
  ["true-crime-logic-puzzle-book-a-plus-content","True Crime Logic Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for International Intrigue, a true crime logic grid puzzle book for adults with espionage and cyber crime chapters, designed by Designlens",
   "A+ content for International Intrigue, 100 true crime logic puzzles for adults — a blue surveillance-grid theme covering espionage, art theft and cyber warfare chapters, with 5-category grids and QR code solutions."],
  ["forensic-science-puzzle-book-a-plus-content","Forensic Science Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for Forensic Science Mysteries logic grid puzzles, with DNA, fingerprint and crime lab themed panels, designed by Designlens",
   "A+ content for Forensic Science Mysteries, 100 logic grid puzzles across DNA, ballistics, toxicology and digital forensics — a dark crime-lab theme with a detective notebook spread and grid-layout explainer pages."],
  ["criminal-masterminds-true-crime-puzzle-book-a-plus-content","Criminal Masterminds True Crime Puzzle Book A+ Content Design","aplus",
   "Amazon A+ content design for Criminal Masterminds logic grid puzzles, with noir heist cover art and white-collar conspiracy panels, designed by Designlens",
   "A+ content for Criminal Masterminds, 100 true crime logic grid puzzles — noir heist styling with white-collar conspiracy, psychological manipulation and elaborate heist panels, plus worked grid examples."],
  /* Restaurant menu & food social media design — keyword title, alt text
     and description on every piece for search. */
  ["restaurant-menu-design","Restaurant Menu Design","menu",
   "Elegant restaurant menu design with appetizers, main dishes and drinks on a dark textured background with overhead food photography, designed by Designlens",
   "A fine-dining restaurant menu design — script headline, appetizers, main dishes and drinks with prices, set against dark slate and overhead bowls of Asian dishes. Clean, readable and ready for the table or social sharing."],
  ["coffee-shop-menu-design","Coffee Shop Menu Design","menu",
   "Black and gold coffee shop menu design listing hot and cold beverages, bites and hot foods with prices, designed by Designlens",
   "A coffee shop menu design in black and gold — hot and cold beverages, bites and hot foods in two neat columns with dotted price leaders, coffee-bean details and a classic framed border."],
  ["pizza-social-media-post-design","Pizza Social Media Post Design","social",
   "Delicious pizza social media post design with a pepperoni pizza, flames and an order now button on a dark background, designed by Designlens",
   "A pizza social media post design built to stop the scroll — a loaded pepperoni pizza with a cheese pull, flame and spark details, fresh tomatoes and a clear Order Now call to action for restaurants and pizzerias."],
  ["pizza-offer-social-media-design","Pizza Offer Social Media Design","social",
   "Super delicious pizza offer social media design with up to 50 percent discount badge and delivery order details, designed by Designlens",
   "A pizza offer post for social media — a whole wood-fired pizza with basil, an up-to-50%-off badge and delivery contact details, designed for Facebook and Instagram food promotions."],
  ["pizza-discount-social-media-post-design","Pizza Discount Social Media Post Design","social",
   "Bright pizza discount social media post design with a fresh tomato and arugula pizza on a white wooden background, designed by Designlens",
   "A fresh, bright pizza discount post — tomato and arugula pizza on white wood with lettuce and tomatoes, a bold discount badge and order details. A clean alternative to dark food promo designs."],
  ["chicken-wings-food-promo-design","Chicken Wings Food Promo Design","social",
   "Chicken wings food promo design with a plated wings special, 30 percent discount badge and order now button, designed by Designlens",
   "A chicken wings promo design for restaurants — a plated wings special with dips and salad, bold headline type, a 30%-off badge and an Order Now button, ready for Facebook and Instagram."],
  ["kebab-food-promo-social-media-design","Kebab Food Promo Social Media Design","social",
   "Grilled kebab skewers food promo social media design with green chutney on a fiery red background, designed by Designlens",
   "A fiery kebab promo post — grilled skewers with peppers, onion and green chutney on a deep red background, a bold taste-bud headline and a clear price callout for BBQ and grill restaurants."],
  ["restaurant-open-social-media-post-design","Restaurant Open Social Media Post Design","social",
   "Yes we are open restaurant social media post design with a grilled chicken plate, opening hours and reserve now button, designed by Designlens",
   "A restaurant opening-hours post — a sesame grilled chicken plate over a torn-paper black panel with opening times and a Reserve Now button, designed for Facebook and Instagram announcements."],
  /* Brochure, social media and KDP book design — keyword title, alt text
     and description on every piece for search. */
  ["commercial-brochure-design-building-products","Commercial Brochure Design for Building Products Company","print",
   "Commercial brochure design for a building products company, open spread with capability snapshot and specification support pages, designed by Designlens",
   "A commercial brochure spread pairing a capability snapshot for architects and specifiers with a specification support page — building photography, icon-led feature blocks and a clean navy-and-white layout that keeps technical detail easy to scan."],
  ["product-catalogue-brochure-design","Product Catalogue Brochure Design — Performance and Systems Pages","print",
   "Product catalogue brochure design with key performance areas and product systems pages, icon feature blocks and building photography, designed by Designlens",
   "Product catalogue brochure pages covering key performance areas and product systems — thermal, acoustic and durability benefits set out with icons beside product details, in a navy, white and gold corporate style."],
  ["corporate-brochure-design-project-applications","Corporate Brochure Design — Project Applications Pages","print",
   "Corporate brochure design with why-specify and project applications pages, sector icon grid and technical advice panel, designed by Designlens",
   "Corporate brochure pages explaining why to specify the system and where it is used — a grid of project application sectors from healthcare and education to hospitality, with a clear technical-advice contact panel."],
  ["fitness-instagram-post-design-gym-promotion","Fitness Instagram Post Design Set for Gym Promotion","social",
   "Fitness Instagram post design set for gym promotion with athlete photography and bold motivational headlines, designed by Designlens",
   "A set of fitness Instagram post designs for gym promotion — bold athlete photography with discipline, strength and train-hard headlines, shown as a feed set and on a phone mockup."],
  ["real-estate-social-media-post-design-property-listing","Real Estate Social Media Post Design for Property Listing","social",
   "Real estate social media post design for a property listing with house photography, listing details and perks panels, designed by Designlens",
   "A real estate social media post design for a property listing — home photography with beds, baths and floor area up front, plus perks and details panels for the carousel swipe."],
  ["kdp-book-interior-formatting-chapter-page-design","KDP Book Interior Formatting — Chapter Page Design","aplus",
   "KDP book interior formatting design comparing a plain chapter page with a formatted chapter opening with drop cap, designed by Designlens",
   "KDP book interior formatting showing a plain chapter page beside the formatted version — a styled chapter heading, drop cap and balanced margins that give the opening page a published-book feel."],
  ["kdp-book-layout-design-table-of-contents","KDP Book Layout Design — Table of Contents Pages","aplus",
   "KDP book layout design with copyright page and table of contents spread in an open book, designed by Designlens",
   "KDP book layout design for the front matter — copyright page and a clean table of contents with chapter titles and page numbers, shown as an open-book spread."]
];

var gallery = document.getElementById("gallery");
var featuredGrid = document.getElementById("featuredGrid");
var filtersEl = document.getElementById("filters");
var filtersOtherEl = document.getElementById("filtersOther");
var noteEl = document.getElementById("galleryNote");
var BOOTH_WORKS = WORKS.filter(function(w){ return !!BOOTH_IDS[w[2]]; });
var visible = BOOTH_WORKS.slice(); /* list the lightbox is browsing */
var filtered = BOOTH_WORKS.slice(); /* list currently shown on the portfolio page */
var currentCat = "all";
var lbIndex = 0;

function catCount(id){
  if (id === "all") return BOOTH_WORKS.length;
  return WORKS.filter(function(w){ return w[2] === id; }).length;
}
function isBooth(w){ return !!BOOTH_IDS[w[2]]; }

function makeCard(w, onClick){
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "card";
  btn.dataset.cat = w[2];
  var kind = isBooth(w) ? " photo booth template" : " design";
  btn.setAttribute("aria-label", "View " + w[1] + kind + " larger");
  var alt = w[3] || (w[1] + kind + " design by Designlens");
  btn.innerHTML =
    '<img src="assets/work/' + w[0] + '.jpg" alt="' + alt + '" title="' + w[1] + '" loading="lazy" />' +
    '<span class="cap"><h3>' + w[1] + '</h3><span class="cat">' + CAT_LABEL[w[2]] + '</span>' +
    (w[4] ? '<span class="card-desc">' + w[4] + '</span>' : '') + '</span>';
  btn.addEventListener("click", onClick);
  return btn;
}

WORKS.forEach(function(w){
  gallery.appendChild(makeCard(w, function(){
    visible = filtered;
    openLb(filtered.indexOf(w));
  }));
});

/* Home page: six featured photo booth designs, lightbox browses the
   full photo booth collection */
[0, 1, 2, 3, 4, 6].forEach(function(i){
  var w = BOOTH_WORKS[i];
  featuredGrid.appendChild(makeCard(w, function(){
    visible = BOOTH_WORKS.slice();
    openLb(i);
  }));
});

/* Show one category: a photo booth category, or one of the other design
   categories. Empty categories say so honestly and offer the service —
   examples join the category as they are added to WORKS above. */
function selectCategory(id){
  if (!CAT_BY_ID[id]) id = "all";
  currentCat = id;
  var c = CAT_BY_ID[id];
  filtered = id === "all" ? BOOTH_WORKS.slice()
    : WORKS.filter(function(w){ return w[2] === id; });
  document.querySelectorAll(".portfolio-menu .chip").forEach(function(chip){
    var on = chip.dataset.cat === id;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("#portfolioSubmenu a").forEach(function(a){
    a.classList.toggle("current", a.dataset.cat === id);
  });
  gallery.querySelectorAll(".card").forEach(function(card){
    var show = id === "all" ? !!BOOTH_IDS[card.dataset.cat] : card.dataset.cat === id;
    card.classList.toggle("hidden", !show);
  });
  var invitePanel = document.getElementById("invitePanel");
  var emptyPanel = document.getElementById("emptyPanel");
  var showInvite = id === "invite" && filtered.length === 0;
  var showEmpty = !showInvite && filtered.length === 0;
  if (invitePanel) invitePanel.classList.toggle("hidden", !showInvite);
  if (emptyPanel) emptyPanel.classList.toggle("hidden", !showEmpty);
  gallery.classList.toggle("hidden", showInvite || showEmpty);
  if (showEmpty){
    document.getElementById("emptyTitle").textContent =
      c.label + (BOOTH_IDS[id] ? " templates" : " designs") + " are being added";
    document.getElementById("emptyText").textContent =
      "Examples for this category are being prepared and will appear here as they're ready — " +
      "only real Designlens work goes in the portfolio, so there are no placeholder samples. " +
      "The service itself is available now: tell me what you need and it will be designed for you.";
    document.getElementById("emptyMail").href =
      "mailto:designlensbd@gmail.com?subject=" +
      encodeURIComponent(c.label + " design enquiry") +
      "&body=" + encodeURIComponent("Hi Designlens,\n\nI would like a " + c.label +
        " design.\n\nWhat I need:\nTheme / colours:\nDeadline:\n");
    document.getElementById("emptyWhats").href =
      "https://wa.me/8801724700699?text=" +
      encodeURIComponent("Hi Designlens, I would like a " + c.label + " design.");
  }
  noteEl.textContent = showInvite
    ? "Invitation-matched examples are on their way — the service is available now."
    : showEmpty
      ? c.label + " examples are on their way — the service is available now."
      : id === "all"
        ? "Showing all " + BOOTH_WORKS.length + " photo booth template designs. " +
          "Like one? It can be customized for you — or email your requirements for a design from scratch."
        : "Showing " + filtered.length + (filtered.length === 1 ? " design" : " designs") +
          " in " + c.label + ". Like one? It can be customized for you — or email your requirements for a design from scratch.";
}

/* A category tap must show its result: the gallery sits below both
   category groups (over two phone screens down), so without this scroll
   the tap looks like it did nothing. */
function scrollToResults(instant){
  var target = document.getElementById("galleryNote");
  ["invitePanel","emptyPanel"].forEach(function(id){
    var el = document.getElementById(id);
    if (el && !el.classList.contains("hidden")) target = el;
  });
  if (!target) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({behavior: (instant || reduce) ? "auto" : "smooth", block: "start"});
}

function makeChip(c, container){
  var chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.dataset.cat = c.id;
  var n = catCount(c.id);
  chip.innerHTML = c.label + '<span class="chip-count">' + (n > 0 ? n : "Soon") + "</span>";
  chip.setAttribute("aria-label", c.label + (n > 0 ? " — " + n + " designs" : " — examples coming soon"));
  chip.addEventListener("click", function(){
    selectCategory(c.id);
    scrollToResults();
    var href = "#/portfolio/" + c.slug;
    if (location.hash !== href){
      try { history.pushState(null, "", href); }
      catch (err) { /* category already shown */ }
    }
  });
  container.appendChild(chip);
}
BOOTH_CATS.forEach(function(c){ makeChip(c, filtersEl); });
OTHER_CATS.forEach(function(c){ makeChip(c, filtersOtherEl); });

/* The same sub-menu under Portfolio in the top navigation */
(function buildSubmenu(){
  var box = document.getElementById("portfolioSubmenu");
  if (!box) return;
  function group(title, note, cats){
    var div = document.createElement("span");
    var h = document.createElement("h3"); h.textContent = title; div.appendChild(h);
    var p = document.createElement("p"); p.className = "sub-note"; p.textContent = note; div.appendChild(p);
    cats.forEach(function(c){
      var a = document.createElement("a");
      a.href = "#/portfolio/" + c.slug;
      a.dataset.cat = c.id;
      a.setAttribute("role", "menuitem");
      var n = catCount(c.id);
      a.innerHTML = "<span>" + c.label + '</span><span class="sub-count">' +
        (n > 0 ? n : "Soon") + "</span>";
      div.appendChild(a);
    });
    return div;
  }
  box.appendChild(group("Photo Booth Templates", "The main collection, by celebration", BOOTH_CATS));
  box.appendChild(group("More Design Work", "Amazon A+ content, branding, social media & more", OTHER_CATS));

  var item = document.getElementById("portfolioNavItem");
  var toggle = document.getElementById("portfolioSubToggle");
  function setOpen(open){
    item.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close portfolio categories" : "Open portfolio categories");
  }
  toggle.addEventListener("click", function(e){
    e.stopPropagation();
    var opening = !item.classList.contains("open");
    /* On desktop the panel also opens on :hover, so a close tap needs the
       suppress class or the menu stays open and the button looks broken. */
    item.classList.toggle("suppress", !opening);
    setOpen(opening);
  });
  item.addEventListener("mouseleave", function(){
    item.classList.remove("suppress");
    setOpen(false);
  });
  document.addEventListener("click", function(e){
    if (!item.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") setOpen(false);
  });
  box.addEventListener("click", function(){
    setOpen(false);
    item.classList.add("suppress");
  });
  window.__closePortfolioSubmenu = function(){ setOpen(false); };
})();

selectCategory("all");

document.querySelectorAll("[data-hero]").forEach(function(btn){
  btn.addEventListener("click", function(){
    visible = BOOTH_WORKS.slice();
    openLb(parseInt(btn.dataset.hero, 10) || 0);
  });
});

/* Marquee */
var words = ["Weddings","Quinceañeras","Sweet 16","Birthdays","Corporate Events","Christmas","Custom Themes","Print-Ready PSD + PNG","Websites for Booth Businesses"];
var track = document.getElementById("marquee");
var seq = words.concat(words);
track.innerHTML = seq.map(function(w){ return "<span>" + w + "</span>"; }).join("");

/* Lightbox */
var lb = document.getElementById("lightbox");
var lbImg = document.getElementById("lbImg");
var lbTitle = document.getElementById("lbTitle");
var lbSub = document.getElementById("lbSub");
var lbDesc = document.getElementById("lbDesc");
var lbOrder = document.getElementById("lbOrder");
var lbWhats = document.getElementById("lbWhats");

function showLb(){
  var w = visible[lbIndex];
  if (!w) return;
  var booth = isBooth(w);
  lbImg.src = "assets/work/" + w[0] + ".jpg";
  lbImg.alt = w[3] || (w[1] + (booth ? " photo booth template design" : " design by Designlens"));
  lbImg.title = w[1];
  lb.classList.toggle("tall", w[2] === "aplus");
  if (lbDesc){ lbDesc.textContent = w[4] || ""; lbDesc.style.display = w[4] ? "" : "none"; }
  lbTitle.textContent = w[1];
  lbSub.textContent = CAT_LABEL[w[2]] + (booth ? " photo booth template" : " design") +
    " · " + (lbIndex + 1) + " of " + visible.length +
    (booth ? " · colours, names and date can be customised" : " · colours and wording can be customised");
  lbOrder.href = "mailto:designlensbd@gmail.com?subject=" +
    encodeURIComponent((booth ? "Custom template like: " : "Custom design like: ") + w[1]) +
    "&body=" + encodeURIComponent(booth
      ? "Hi Designlens,\n\nI saw the \"" + w[1] + "\" design in your portfolio and would like a custom template.\n\nEvent type:\nTheme / colours:\nNames & date:\nBooth software & strip size:\n"
      : "Hi Designlens,\n\nI saw the \"" + w[1] + "\" design in your portfolio and would like a design like it.\n\nWhat I need:\nTheme / colours:\nDeadline:\n");
  if (lbWhats) lbWhats.href = "https://wa.me/8801724700699?text=" +
    encodeURIComponent("Hi Designlens, I saw the \"" + w[1] + "\" design in your portfolio and would like a design like it.");
}
function openLb(i){
  lbIndex = i < 0 ? 0 : i;
  showLb();
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}
function closeLb(){
  lb.classList.remove("open");
  document.body.style.overflow = "";
}
function stepLb(d){
  lbIndex = (lbIndex + d + visible.length) % visible.length;
  showLb();
}
document.getElementById("lbClose").addEventListener("click", closeLb);
document.getElementById("lbPrev").addEventListener("click", function(){ stepLb(-1); });
document.getElementById("lbNext").addEventListener("click", function(){ stepLb(1); });
lb.addEventListener("click", function(e){ if (e.target === lb) closeLb(); });
document.addEventListener("keydown", function(e){
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

/* ---------- Separate pages ----------
   Each menu item opens its own page (#/home, #/portfolio, #/services,
   #/about, #/blog, #/contact, plus one page per blog article), with its
   own browser title and description. Old section links (#work, #about…)
   still land on the right page. */
var ROUTES = {
  "home": {
    page: "home", nav: "home",
    title: "Custom Photo Booth Template Designer | Designlens — Wedding, Quinceañera & Sweet 16 Templates",
    desc: "Designlens is a custom photo booth template designer for weddings, quinceañeras, Sweet 16s, birthdays and corporate events. Custom from your requirements or customized from the portfolio, including invitation-card matching — print-ready PNG + editable source file. Custom templates from $15 — serving booth owners in the USA, UK, Canada and Australia."
  },
  "portfolio": {
    page: "portfolio", nav: "portfolio",
    title: "Photo Booth Template Portfolio | Designlens — Wedding, Quinceañera & Sweet 16 Designs",
    desc: "Browse the Designlens portfolio by category: 34 custom photo booth templates first — quinceañera, wedding, Sweet 16, birthday, baby shower, corporate, Christmas and Galentine's — then 17 Amazon A+ content and book designs for KDP authors — kids activity, coloring, logic puzzle, parenting, cookbook, travel and journal books, plus KDP interior formatting — and commercial brochure, fitness and real estate social media, logo & branding, menu, book cover, presentation, invitation, photo retouching and AI product ad design."
  },
  "services": {
    page: "services", nav: "services",
    title: "Design Services | Designlens — Custom Photo Booth Templates from $15",
    desc: "Designlens services: custom photo booth templates from $15, photo booth business website design with live demos, logo and brand identity, social media design and book covers. Print-ready files matched to your theme, colours and booth software."
  },
  "websites": {
    page: "websites", nav: "websites",
    title: "Photo Booth Business Website Design | Designlens — Live Website Demo",
    desc: "Photo booth business website design by Designlens: hybrid landing and multi-page websites with booths, packages, gallery, booking enquiry form and city pages. Browse the live concept demo and open a full preview before you order — Basic landing page from $199, Premium hybrid multi-page from $399."
  },
  "about": {
    page: "about", nav: "about",
    title: "About Rahamat Ali | Designlens Photo Booth Template Designer",
    desc: "Rahamat Ali is the freelance graphic designer behind Designlens, designing custom photo booth templates for booth owners in the USA, UK, Canada and Australia."
  },
  "blog": {
    page: "blog", nav: "blog",
    title: "Blog | Designlens — Photo Booth Template Design Notes",
    desc: "Design notes for photo booth owners and event planners: what makes a strip guests keep, matching quinceañera colours, and what to send when ordering a custom template."
  },
  "blog/what-makes-a-photo-booth-strip-guests-keep": {
    page: "article-keep", nav: "blog",
    title: "What Makes a Photo Booth Strip Guests Actually Keep | Designlens Blog",
    desc: "Three layout decisions decide whether your photo booth strip ends up on the fridge: room for the photos, names where eyes land, and colours matched to the event."
  },
  "blog/matching-quinceanera-template-to-dress-flowers-hall": {
    page: "article-quince", nav: "blog",
    title: "Matching a Quinceañera Template to the Dress, Flowers and Hall | Designlens Blog",
    desc: "How a quinceañera photo booth template is built around the dress colour, the real flowers and the hall — with contrast checks for blush and royal frames."
  },
  "blog/before-you-order-custom-template-sizes-software-files": {
    page: "article-ordering", nav: "blog",
    title: "Before You Order a Custom Template: Sizes, Software and Files | Designlens Blog",
    desc: "Four details to send when ordering a custom photo booth template — event and theme, names and date, booth software and strip size — and the PSD + PNG files you receive."
  },

  "blog/how-to-start-a-photo-booth-business": {
    page: "article-start-business", nav: "blog",
    title: "How to Start a Photo Booth Business: A Beginner's Guide | Designlens Blog",
    desc: "A realistic beginner's guide to starting a photo booth business: choosing your booth type, the essential kit, pricing your first packages, and getting your first bookings."
  },
  "blog/how-to-choose-photo-booth-software": {
    page: "article-software", nav: "blog",
    title: "How to Choose Photo Booth Software: What to Compare Before You Pay | Designlens Blog",
    desc: "Photo booth software compared by what matters: event types, template and overlay support, sharing, printing, offline reliability and total subscription cost."
  },
  "blog/photo-booth-printer-and-paper-guide": {
    page: "article-printer", nav: "blog",
    title: "Photo Booth Printer & Paper Guide: Dye-Sub vs Inkjet, Speed and Cost per Print | Designlens Blog",
    desc: "Choosing a photo booth printer: dye-sublimation vs inkjet, print speed, 2x6 and 4x6 media, cost per print, and what to stock for an event night."
  },
  "blog/photo-booth-backdrops-props-lighting-checklist": {
    page: "article-backdrops", nav: "blog",
    title: "Photo Booth Backdrops, Props & Lighting: The Kit Checklist | Designlens Blog",
    desc: "The photo booth kit checklist: backdrop size and material, props guests actually use, lighting that flatters, and the small essentials that save event nights."
  },
  "blog/photo-booth-template-sizes-explained": {
    page: "article-sizes", nav: "blog",
    title: "Photo Booth Template Sizes Explained: 2x6 Strips, 4x6 Postcards & Overlays | Designlens Blog",
    desc: "2x6 strips, 4x6 postcards and digital overlays explained: dimensions, safe areas, resolution, and which layout suits weddings, parties and 360 booths."
  },
  "blog/how-much-to-charge-photo-booth-rental": {
    page: "article-pricing", nav: "blog",
    title: "How Much to Charge for Photo Booth Rental: A Pricing Guide | Designlens Blog",
    desc: "Price photo booth packages from your real costs: travel, attendant, print media, software and kit replacement — with a package structure clients understand."
  },
  "blog/ai-photo-booth-templates-booth-owners-guide": {
    page: "article-ai-templates", nav: "blog",
    title: "AI Photo Booth Templates: What Booth Owners Should Know Before Adding AI to a Package | Designlens Blog",
    desc: "AI photo booth templates explained for booth owners — how AI backgrounds and overlays work with DSLR Booth, Snappic, Darkroom and LumaBooth, and when a custom template still wins."
  },
  "blog/corporate-photo-booth-branding-template-design": {
    page: "article-corporate-branding", nav: "blog",
    title: "Corporate Photo Booth Branding: Template Design Clients Approve the First Time | Designlens Blog",
    desc: "Corporate photo booth branding done right — logo placement, brand colours, readable text and clean template design that gets approved without endless revisions."
  },
  "blog/wedding-photo-booth-templates-match-invitation-card": {
    page: "article-wedding-invitation", nav: "blog",
    title: "Wedding Photo Booth Templates That Match the Invitation Card | Designlens Blog",
    desc: "Wedding photo booth templates matched to the invitation card — colours, flowers and lettering carried from card to print, sized for DSLR Booth, Snappic, Darkroom and LumaBooth."
  },
  "resources": {
    page: "resources", nav: "resources",
    title: "Tools & Resources for Photo Booth Owners | Designlens",
    desc: "Photo booth software, printers and paper, backdrops, props and lighting, templates and business guides — what to compare before you buy, with honest affiliate disclosure."
  },
  "privacy-policy": {
    page: "privacy", nav: "",
    title: "Privacy Policy | Designlens",
    desc: "How Designlens handles your information: enquiries, cookies, advertising, affiliate links, analytics and your choices."
  },
  "affiliate-disclosure": {
    page: "disclosure", nav: "",
    title: "Affiliate Disclosure | Designlens",
    desc: "How Designlens earns money from recommendations and advertising — and how that does not change what we recommend."
  },
  "contact": {
    page: "contact", nav: "contact",
    title: "Contact | Designlens — Order a Custom Photo Booth Template",
    desc: "Contact Designlens to order a custom photo booth template from $15. Email designlensbd@gmail.com with your event, theme, colours, names, date and booth software."
  }
};
var LEGACY = {
  "": "home", "top": "home", "featured": "home",
  "work": "portfolio", "faq": "contact", "process": "services"
};
var metaDesc = document.querySelector('meta[name="description"]');
var firstRoute = true;

/* Portfolio category addresses: #/portfolio/<category-slug> opens the
   portfolio page with that sub-menu category already selected. */
function portfolioCatFromHash(hash){
  var m = /^#\/portfolio\/([a-z0-9-]+)$/.exec(hash || "");
  if (!m) return null;
  var c = CAT_BY_SLUG[m[1]];
  return c ? c.id : null;
}
function routeKeyFromHash(hash){
  var h = (hash || "").replace(/^#/, "");
  if (h.charAt(0) === "/") h = h.slice(1);
  if (ROUTES[h]) return h;
  if (portfolioCatFromHash(hash)) return "portfolio";
  if (LEGACY.hasOwnProperty(h)) return LEGACY[h];
  return null;
}
function currentRoute(){
  return routeKeyFromHash(location.hash) || "home";
}

/* Pages that aren't open sit at display:none, and phone WebViews don't
   reliably start a lazy image when its page is revealed by the hash
   router — the About portrait could stay blank that way. The moment a
   page becomes active, flip its images to eager so they load at once. */
function loadActiveImages(){
  document.querySelectorAll(".page.active img[loading='lazy']").forEach(function(img){
    img.loading = "eager";
  });
}
/* One quiet retry if an image fetch drops on a weak connection, with a
   fresh URL so a cached failure can't stick. */
document.addEventListener("error", function(e){
  var img = e.target;
  if (!img || img.tagName !== "IMG" || img.dataset.retried) return;
  if ((img.getAttribute("src") || "").indexOf("data:") === 0) return;
  img.dataset.retried = "1";
  setTimeout(function(){
    var src = img.getAttribute("src");
    if (src) img.src = src + (src.indexOf("?") === -1 ? "?retry=1" : "&retry=1");
  }, 800);
}, true);

function showPage(key, catId){
  if (!key || !ROUTES[key]) key = currentRoute();
  var route = ROUTES[key];
  if (key === "portfolio"){
    /* catId undefined = read it from the address; null = plain Portfolio,
       back to the main photo booth collection. */
    var cat = catId === undefined ? portfolioCatFromHash(location.hash) : catId;
    selectCategory(cat || "all");
    if (cat && cat !== "all"){
      var c = CAT_BY_ID[cat];
      route = {
        page: route.page, nav: route.nav,
        title: c.label + (BOOTH_IDS[cat] ? " Photo Booth Templates" : " Designs") + " | Designlens Portfolio",
        desc: "Browse " + c.label + (BOOTH_IDS[cat] ? " photo booth template" : "") +
          " designs by Designlens. Like one? It can be customized for you, or designed from your requirements — email designlensbd@gmail.com."
      };
    }
  }
  document.querySelectorAll(".page").forEach(function(p){
    p.classList.toggle("active", p.dataset.page === route.page);
  });
  loadActiveImages();
  document.querySelectorAll("#navLinks a").forEach(function(a){
    var on = a.dataset.nav === route.nav;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.title = route.title;
  if (metaDesc) metaDesc.setAttribute("content", route.desc);
  closeLb();
  /* Jump straight to the top of the new page — with the smooth-scroll
     stylesheet this would otherwise glide up through the new page and
     look like the menu tap did nothing. */
  try { window.scrollTo({top: 0, left: 0, behavior: "instant"}); }
  catch (e) { window.scrollTo(0, 0); }
  if (!firstRoute){
    var head = document.querySelector("#page-" + route.page + " h1");
    if (head){
      head.setAttribute("tabindex", "-1");
      head.focus({preventScroll: true});
    }
  }
  firstRoute = false;
}
function showPageFromAddress(){
  showPage();
  if (portfolioCatFromHash(location.hash)) scrollToResults();
}
window.addEventListener("hashchange", showPageFromAddress);
window.addEventListener("popstate", showPageFromAddress);

/* Menu taps switch the page directly, without waiting for the browser
   to change the hash: inside some in-app WebViews (and embedded frames)
   a tap on a "#/…" link never updates the address, so a router that only
   listens for hashchange leaves the menu looking dead. The hash is still
   updated afterwards, best-effort, so links stay shareable and the back
   button keeps working where the browser allows it. */
document.addEventListener("click", function(e){
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  var href = a.getAttribute("href");
  var key = routeKeyFromHash(href);
  if (!key) return;
  e.preventDefault();
  var cat = key === "portfolio" ? portfolioCatFromHash(href) : undefined;
  if (window.__closePortfolioSubmenu) window.__closePortfolioSubmenu();
  showPage(key, cat);
  if (cat){
    /* Picking a category (menu, breadcrumb or a shared link) takes the
       visitor straight to the designs they chose, not the top of the
       portfolio page where the category menu sits again. */
    scrollToResults();
  }
  if (location.hash !== href){
    try { history.pushState(null, "", href); }
    catch (err) {
      try { location.hash = href; } catch (err2) { /* page already switched */ }
    }
  }
});
showPage();
if (portfolioCatFromHash(location.hash)) scrollToResults(true);


/* ---------- Blog topic filter ---------- */
var blogGrid = document.getElementById("blogGrid");
var blogFilters = document.getElementById("blogFilters");
if (blogGrid){
  /* Keep the "12 articles" labels (Home Latest + Blog head) honest as
     new articles are added: count the cards actually in the grid. */
  var blogCount = blogGrid.querySelectorAll(".post").length;
  document.querySelectorAll("[data-blog-count]").forEach(function(el){
    el.textContent = blogCount;
  });
}
if (blogGrid && blogFilters){
  var topics = ["All topics"];
  blogGrid.querySelectorAll(".post").forEach(function(post){
    if (topics.indexOf(post.dataset.cat) === -1) topics.push(post.dataset.cat);
  });
  topics.forEach(function(topic, idx){
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (idx === 0 ? " active" : "");
    chip.textContent = topic;
    chip.addEventListener("click", function(){
      blogFilters.querySelectorAll(".chip").forEach(function(x){ x.classList.remove("active"); });
      chip.classList.add("active");
      blogGrid.querySelectorAll(".post").forEach(function(post){
        post.classList.toggle("hidden", topic !== "All topics" && post.dataset.cat !== topic);
      });
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      blogGrid.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "start"});
    });
    blogFilters.appendChild(chip);
  });
}

/* ---------- Article furniture: disclosure, contents, author, sidebar ----------
   Affiliate/commercial articles carry a visible disclosure at the top
   (required by affiliate programmes and good practice). Every article gets
   a contents list, an author box for trust/E-E-A-T, and a sidebar with
   popular guides, the free checklist and a reserved ad position that stays
   hidden until AdSense is approved (body.ads-live). */
var SIDEBAR_HTML =
  '<div class="side-card navy"><h3>Custom template?</h3>' +
  '<p>Designed around your event theme and colours, sized for your software, print-ready PSD + PNG — from $15.</p>' +
  '<a class="btn btn-gold" href="#/contact">Start a design</a></div>' +
  '<div class="side-card"><h3>Popular guides</h3>' +
  '<a class="side-link" href="#/blog/how-to-start-a-photo-booth-business">How to start a photo booth business</a>' +
  '<a class="side-link" href="#/blog/how-to-choose-photo-booth-software">How to choose booth software</a>' +
  '<a class="side-link" href="#/blog/photo-booth-printer-and-paper-guide">Printer &amp; paper guide</a>' +
  '<a class="side-link" href="#/blog/how-much-to-charge-photo-booth-rental">How much to charge</a>' +
  '<a class="side-link" href="#/resources">Tools &amp; resources</a></div>' +
  '<div class="ad-slot" aria-hidden="true">Advertisement</div>' +
  '<div class="side-card"><h3>Free event-night checklist</h3>' +
  '<p>The packing and setup list from our kit guide, sent by email with occasional design notes.</p>' +
  '<a class="btn btn-outline" href="mailto:designlensbd@gmail.com?subject=Send%20me%20the%20event-night%20checklist">Get the checklist</a></div>';

document.querySelectorAll("[data-sidebar]").forEach(function(el){ el.innerHTML = SIDEBAR_HTML; });

document.querySelectorAll(".page[data-page^='article-']").forEach(function(page){
  var article = page.querySelector(".article");
  if (!article) return;
  var meta = article.querySelector(".meta-line");
  if (page.dataset.affiliate && meta){
    var box = document.createElement("div");
    box.className = "disclosure";
    box.innerHTML = "<b>Affiliate disclosure:</b> Some links in this guide may be affiliate links. " +
      "If you buy through them, Designlens may earn a commission at no extra cost to you. " +
      'Read the full <a href="#/affiliate-disclosure">affiliate disclosure</a>.';
    meta.after(box);
  }
  var heads = article.querySelectorAll("h2");
  if (heads.length > 2 && meta){
    var toc = document.createElement("nav");
    toc.className = "toc";
    toc.setAttribute("aria-label", "Article contents");
    var links = "<b>In this guide</b>";
    heads.forEach(function(h, i){
      if (!h.id) h.id = page.dataset.page + "-s" + i;
      links += '<button type="button" data-toc="' + h.id + '">' + h.textContent + "</button>";
    });
    toc.innerHTML = links;
    (page.dataset.affiliate ? article.querySelector(".disclosure") : meta).after(toc);
    toc.querySelectorAll("[data-toc]").forEach(function(a){
      a.addEventListener("click", function(){
        var target = document.getElementById(a.dataset.toc);
        if (target) target.scrollIntoView({behavior: "smooth", block: "start"});
      });
    });
  }
  var cta = article.querySelector(".article-cta");
  if (cta){
    var author = document.createElement("div");
    author.className = "author-box";
    author.innerHTML =
      '<img src="' + window.DESIGNLENS_PORTRAIT + '" alt="Rahamat Ali, founder and designer of Designlens" width="880" height="1150" />' +
      "<div><h3>Written by Rahamat Ali</h3>" +
      "<p>Rahamat is the freelance graphic designer behind <b>Designlens</b>, designing custom photo booth " +
      "templates for booth owners worldwide. He writes the guides on this blog " +
      "from the design desk — what makes templates work, and what booth owners should check before they buy kit.</p>" +
      '<a class="read-link" href="#/about">More about the designer →</a></div>';
    cta.before(author);
  }
});

/* Article furniture above adds images after the first route render. */
loadActiveImages();

/* The whole blog/resource card is the tap target, not just its small
   "Read the article" link — tapping the photo or title used to do nothing. */
document.addEventListener("click", function(e){
  if (!e.target.closest) return;
  if (e.target.closest("a,button,summary,details")) return;
  var card = e.target.closest(".post,.res-card");
  if (!card) return;
  var link = card.querySelector("a.read-link");
  if (link) link.click();
});

/* ---------- Contact sheet + copy ----------
   Why: a mailto:/WhatsApp tap can open nothing inside in-app browsers
   (Facebook, Instagram, WhatsApp) and inside embedded frames, and a
   target="_blank" external link can be blocked outright in a sandboxed
   frame — the button then looks dead. So:
   - every email / WhatsApp tap opens this sheet first: "Open" carries
     the exact original link (subject, body and message pre-filled),
     and the address/number is shown selectable with a Copy button;
   - external links open natively on the site's own domain, and open
     the same sheet when the page is embedded in a frame;
   - the sheet's "Open" is always a real anchor (never window.open).
     Both target="_blank" and target="_top" were tried inside the app
     frame and silently swallowed (the toast showed, nothing opened —
     a sandboxed frame may not create windows or navigate the top
     page). So a mailto: "Open" now carries no target at all: a plain
     same-frame protocol navigation is the request a host app can
     intercept and hand to the mail app, and on the site's own domain
     it is the normal mailto behaviour anyway. WhatsApp embedded gets
     the same plain-anchor treatment; other https links keep "_blank",
     the route a shell can hand to the browser;
   - because "Open" still may not leave an embedded frame, Copy is the
     primary button there (first, filled, focused) and Open is the
     secondary — the panel must do something that works in-frame.
     Email also offers "Copy ready-made message" (address, subject and
     body in one paste) and a Gmail compose link, so contacting
     Designlens never depends on the frame letting a tap out;
   - copy tries the Clipboard API and the older execCommand route
     (execCommand first when embedded, synchronously inside the tap,
     because the Clipboard API is usually denied to embedded frames
     and an async rejection can lose the tap's permission), and only
     claims success when one of them really worked — if both are
     blocked, the text stays selected for a manual copy. */
var toastEl = document.getElementById("toast");
var toastTimer = null;
function showToast(msg){
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 4500);
}
var EMBEDDED = false;
try { EMBEDDED = window.self !== window.top; } catch (err) { EMBEDDED = true; }

function copyText(text){
  function legacy(){
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.top = "0"; ta.style.left = "0";
    ta.style.fontSize = "16px"; ta.style.opacity = "0.01";
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try { ta.setSelectionRange(0, text.length); } catch (err) {}
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }
  if (EMBEDDED && legacy()) return Promise.resolve(true);
  if (navigator.clipboard && navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text).then(
      function(){ return true; },
      function(){ return legacy(); });
  }
  return Promise.resolve(legacy());
}
function flashButton(btn, label){
  if (!btn) return;
  if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  btn.textContent = label;
  clearTimeout(btn._flashTimer);
  btn._flashTimer = setTimeout(function(){ btn.textContent = btn.dataset.label; }, 2600);
}

var sheet = document.getElementById("contactSheet");
var sheetTitle = document.getElementById("sheetTitle");
var sheetText = document.getElementById("sheetText");
var sheetValue = document.getElementById("sheetValue");
var sheetValueLabel = document.getElementById("sheetValueLabel");
var sheetNote = document.getElementById("sheetNote");
var sheetOpen = document.getElementById("sheetOpen");
var sheetCopy = document.getElementById("sheetCopy");
var sheetCopyMsg = document.getElementById("sheetCopyMsg");
var sheetAlt = document.getElementById("sheetAlt");
var sheetLastFocus = null;

function openSheet(opts){
  sheetTitle.textContent = opts.title;
  sheetText.textContent = opts.text;
  sheetValueLabel.textContent = opts.valueLabel;
  sheetValue.setAttribute("aria-label", opts.valueLabel);
  sheetValue.value = opts.value;
  sheetNote.textContent = opts.note || "";
  sheetNote.style.display = opts.note ? "" : "none";
  sheetOpen.textContent = opts.openLabel;
  sheetOpen.href = opts.openHref;
  var isMail = opts.openHref.indexOf("mailto:") === 0;
  var isWhats = opts.openHref.indexOf("https://wa.me/") === 0;
  if (isMail || (EMBEDDED && isWhats)){
    /* Plain anchor, no target: _blank and _top taps were both silently
       swallowed inside the app frame; a same-frame mailto:/wa.me
       navigation is what the host app can intercept and hand off. */
    sheetOpen.removeAttribute("target"); sheetOpen.removeAttribute("rel");
  } else if (opts.newTab){
    sheetOpen.target = "_blank"; sheetOpen.rel = "noopener noreferrer";
  } else { sheetOpen.removeAttribute("target"); sheetOpen.removeAttribute("rel"); }
  sheetCopy.textContent = opts.copyLabel;
  sheetCopy.dataset.label = opts.copyLabel;
  if (EMBEDDED){
    /* "Open" may not leave this frame, so Copy leads: first, filled. */
    sheetCopy.className = "btn " + (opts.openClass || "btn-gold");
    sheetCopy.style.order = "1";
    sheetOpen.className = "btn btn-ghost";
    sheetOpen.style.order = "2";
  } else {
    sheetOpen.className = "btn " + (opts.openClass || "btn-gold");
    sheetOpen.style.order = "";
    sheetCopy.className = "btn btn-ghost";
    sheetCopy.style.order = "";
  }
  sheetCopyMsg.hidden = !opts.messageText;
  sheetCopyMsg.textContent = opts.messageLabel || "Copy ready-made message";
  sheetCopyMsg.dataset.label = sheetCopyMsg.textContent;
  sheetCopyMsg.dataset.text = opts.messageText || "";
  sheetAlt.hidden = !opts.altHref;
  if (opts.altHref){
    sheetAlt.href = opts.altHref;
    sheetAlt.textContent = opts.altLabel || "Open in browser instead";
  }
  sheetLastFocus = document.activeElement;
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
  (EMBEDDED ? sheetCopy : sheetOpen).focus();
}
function closeSheet(){
  if (sheet.hidden) return;
  sheet.hidden = true;
  if (!lb.classList.contains("open")) document.body.style.overflow = "";
  if (sheetLastFocus && sheetLastFocus.focus) sheetLastFocus.focus();
}
function hrefParam(href, name){
  var q = href.split("?")[1] || "";
  var pairs = q.split("&");
  for (var i = 0; i < pairs.length; i++){
    var eq = pairs[i].indexOf("=");
    if (eq > 0 && pairs[i].slice(0, eq) === name){
      try { return decodeURIComponent(pairs[i].slice(eq + 1).replace(/\+/g, " ")); }
      catch (err) { return pairs[i].slice(eq + 1); }
    }
  }
  return "";
}
function emailSheet(address, href){
  var main = address === "designlensbd@gmail.com";
  var subject = hrefParam(href, "subject") || "Custom photo booth template enquiry";
  var body = hrefParam(href, "body") ||
    "Hi Designlens,\n\nI would like a custom photo booth template.\n\n" +
    "Event type & theme:\nColours:\nNames & date:\nBooth software & strip size:\n";
  openSheet({
    title: "Email Designlens",
    text: EMBEDDED
      ? "“Copy address” works right here — paste it into your email app. " +
        "“Open email app” may not leave this app, so if nothing opens, " +
        "copy the ready-made message below instead."
      : "Tap “Open email app” and the message opens ready to send. " +
        "If no email app opens on this device, copy the address and paste it into your email instead.",
    valueLabel: "Email address",
    value: address,
    note: main ? "Second email: hellorahamat@gmail.com"
               : "Main email: designlensbd@gmail.com",
    openLabel: "Open email app",
    openHref: href,
    copyLabel: "Copy address",
    messageLabel: "Copy ready-made message",
    messageText: "To: " + address + "\nSubject: " + subject + "\n\n" + body,
    altLabel: "Write in Gmail instead",
    altHref: "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(address) + "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body)
  });
}
function whatsappSheet(href){
  var message = hrefParam(href, "text") ||
    "Hi Designlens, I would like a custom photo booth template.";
  openSheet({
    title: "WhatsApp Designlens",
    text: EMBEDDED
      ? "“Copy number” works right here — message it from WhatsApp. " +
        "“Open WhatsApp” may not leave this app, so if nothing opens, " +
        "copy the ready-made message below instead."
      : (href.indexOf("text=") !== -1
        ? "Tap “Open WhatsApp” and a first message is already written for you. "
        : "Tap “Open WhatsApp” to start a chat with Designlens. ") +
        "If WhatsApp doesn't open here, copy the number and message it from WhatsApp.",
    valueLabel: "WhatsApp number",
    value: "+8801724700699",
    note: "Prefer email? designlensbd@gmail.com",
    openLabel: "Open WhatsApp",
    openHref: href,
    openClass: "btn-whatsapp",
    newTab: true,
    copyLabel: "Copy number",
    messageLabel: "Copy ready-made message",
    messageText: message
  });
}
var EXTERNAL_NAMES = [
  ["upwork.com", "Designlens on Upwork"],
  ["facebook.com", "Designlens on Facebook"],
  ["behance.net", "Designlens on Behance"],
  ["instagram.com", "Designlens on Instagram"],
  ["pinterest.com", "Designlens on Pinterest"],
  ["designlens-demos.pages.dev", "Golden Hour — live website demo"],
  ["google.com", "Google Ads Settings"]
];
function externalSheet(href){
  var name = "Open this link";
  EXTERNAL_NAMES.forEach(function(pair){
    if (href.indexOf(pair[0]) !== -1) name = pair[1];
  });
  openSheet({
    title: name,
    text: (EMBEDDED
      ? "“Copy link” works right here — paste it into your browser. " +
        "“Open link” may not leave this app. "
      : "Tap “Open link” to visit it in a new tab. ") +
      "If it doesn't open from here, copy the link and paste it into your browser.",
    valueLabel: "Link",
    value: href,
    note: "Questions first? Email designlensbd@gmail.com",
    openLabel: "Open link",
    openHref: href,
    newTab: true,
    copyLabel: "Copy link"
  });
}

document.getElementById("sheetClose").addEventListener("click", closeSheet);
sheet.addEventListener("click", function(e){ if (e.target === sheet) closeSheet(); });
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && !sheet.hidden) closeSheet();
});
sheetValue.addEventListener("click", function(){ sheetValue.select(); });
sheetCopy.addEventListener("click", function(){
  var value = sheetValue.value;
  copyText(value).then(function(ok){
    if (ok){
      flashButton(sheetCopy, "Copied ✓");
      showToast("Copied: " + value);
    } else {
      sheetValue.focus(); sheetValue.select();
      flashButton(sheetCopy, "Selected — tap Copy");
      showToast("Copy is blocked here — the text is selected, long-press to copy it.");
    }
  });
});
sheetCopyMsg.addEventListener("click", function(){
  var message = sheetCopyMsg.dataset.text || "";
  if (!message) return;
  copyText(message).then(function(ok){
    if (ok){
      flashButton(sheetCopyMsg, "Message copied ✓");
      showToast("Message copied — paste it into your email or WhatsApp.");
    } else {
      /* Show the message selected so it can still be copied by hand;
         reopening the panel restores the address/number field. */
      sheetValueLabel.textContent = "Message — long-press to copy";
      sheetValue.value = message;
      sheetValue.focus(); sheetValue.select();
      flashButton(sheetCopyMsg, "Selected — tap Copy");
      showToast("Copy is blocked here — the message is selected, long-press to copy it.");
    }
  });
});

document.addEventListener("click", function(e){
  if (!e.target.closest) return;
  if (e.target.closest("[data-direct]")){
    showToast("Opening Gmail… If nothing opens, use “Copy ready-made message” above.");
    return; /* Gmail compose keeps its native new-tab behaviour */
  }
  if (e.target.closest("[data-sheet-open]")){
    var openHref = sheetOpen.getAttribute("href") || "";
    showToast(openHref.indexOf("mailto:") === 0
      ? "Trying your email app… If nothing opens, tap “Copy address” in the panel."
      : openHref.indexOf("wa.me") !== -1
        ? "Trying WhatsApp… If nothing opens, tap “Copy number” in the panel."
        : "Opening the link… If nothing opens, tap “Copy link” in the panel.");
    return; /* the sheet's own Open button keeps its native behaviour */
  }
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target.closest("a[href]");
  if (!a) return;
  var href = a.getAttribute("href") || "";
  if (href.indexOf("mailto:") === 0){
    e.preventDefault();
    emailSheet(href.slice(7).split("?")[0], href);
  } else if (href.indexOf("https://wa.me/") === 0){
    e.preventDefault();
    whatsappSheet(href);
  } else if (/^https:\/\//.test(href)){
    if (EMBEDDED){
      e.preventDefault();
      externalSheet(href);
    } else {
      showToast("Opening " + href.replace(/^https:\/\/(www\.)?/, "").split("/")[0] + " in a new tab…");
    }
  }
});

document.querySelectorAll("[data-copy-email]").forEach(function(btn){
  btn.addEventListener("click", function(){
    var email = "designlensbd@gmail.com";
    copyText(email).then(function(ok){
      if (ok){
        flashButton(btn, "Copied ✓");
        showToast("Email copied: " + email);
      } else {
        flashButton(btn, "Copy blocked — see below");
        emailSheet(email, "mailto:" + email +
          "?subject=Custom%20photo%20booth%20template%20enquiry");
        sheetValue.focus(); sheetValue.select();
        showToast("Copy is blocked here — the email is selected, long-press to copy it.");
      }
    });
  });
});

/* Reveal on scroll */
var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
  });
}, {threshold:.12}) : null;
document.querySelectorAll(".reveal").forEach(function(el){
  if (io) io.observe(el); else el.classList.add("in");
});
