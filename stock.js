/* =========================================================
   TDZ TCG — edit this file to update the site.
   1. SITE: your business details (shown in header, contact, footer)
   2. SETS: the product lines shown at the top of the page, in order
   3. STOCK: one line per product. Filters, ticker, counts, MOQ
      table, the featured products and the quote list are all
      built from this list.
   ========================================================= */

window.SITE = {
  name: "TDZ Collectibles",
  short: "TDZ TCG",
  city: "Toronto, Ontario",
  email: "info@tdztcg.com",
  phone: "(289) 946-5537",
  whatsapp: "12899465537",            // WhatsApp number, digits only with country code
  formspree: "",                      // Formspree form ID (the part after formspree.io/f/). Leave "" and forms open the buyer's email app instead
  instagram: "tdzcollectibles",       // handle without @; the card opens a DM directly (ig.me/m/...)
  gst: "78072 0645 RT0001",           // GST/HST number (effective Oct 13, 2026)
  bn: "",                             // CRA Business Number (keep blank; it is already part of the GST/HST number)
  bin: "",                            // Ontario BIN (keep blank; it lets anyone look up the registrant's name and address)
  legalName: "TDZ Collectibles",      // registered business name
  updated: "2026-12-26"               // date your stock list was last updated
};

/* Product lines. img = the picture used for that line at the top of the page. */
window.SETS = [   // order = most in demand first; the stock list follows this order
  { set:"30th Celebration",         game:"Pokémon",   img:"img/s-30th-etb.webp" },
  { set:"Ascended Heroes",          game:"Pokémon",   img:"img/s-ah-etb.webp" },
  { set:"One Piece",                game:"One Piece", img:"img/s-op-heroines-gift.webp" },
  { set:"Prismatic Evolutions",     game:"Pokémon",   img:"img/s-pe-etb.webp" },
  { set:"Destined Rivals",          game:"Pokémon",   img:"img/s-dri-etb.webp" },
  { set:"Black Bolt & White Flare", game:"Pokémon",   img:"img/s-bbwf-heavy-hitters.webp" },
  { set:"Delta Reign",              game:"Pokémon",   img:"img/s-dr-etb.webp" }
];

/* status: "in"   = in stock
           "low"  = in stock, running low
           "order"= available to order; ship date is confirmed on the quote
           "pre"  = preorder (set a release date)
           "soon" = restock soon
           "out"  = sold out
   qty:    how many you have available
   moq:    suggested order quantity (shown in the cart as "Suggested qty")
   unit:   what qty and moq count ("units" if left out, e.g. "sets")
   feature: puts the product in the big spots at the top of the page (first two
           are shown). The text is also its link, e.g. "upc" = tdztcg.com/#upc
   title:  shorter name used in the top spot (optional)
   noteKey: a note translated in i18n.js (optional)
   deal:   text for a special-deal badge. Leave out for none.
   note:   short extra line on the card (optional)
   price:  wholesale price per unit in CAD, or null to show "Request quote"
   img:    product photo in the img folder                                   */

window.STOCK = [
  // 30th Celebration
  { game:"Pokémon", set:"30th Celebration", format:"Elite Trainer Box",        name:"30th Celebration Elite Trainer Box",                    status:"in",  qty:100, moq:10, release:"2026-09-16", price:null, img:"img/s-30th-etb.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Pokémon Center ETB",       name:"30th Celebration Pokémon Center Elite Trainer Box",     status:"low", qty:20,  moq:4,  release:"2026-09-16", price:null, img:"img/s-30th-pc-etb.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Booster Bundle",           name:"30th Celebration Booster Bundle",                       status:"in",  qty:200, moq:20, release:"2026-10-02", price:null, img:"img/s-30th-bundle.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Mini Tin",                 name:"30th Celebration Mini Tin",                             status:"in",  qty:200, moq:40, release:"2026-10-02", price:null, img:"img/s-30th-mini-tin.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Ultra-Premium Collection", name:"30th Celebration Ultra-Premium Collection, Day & Night set", status:"order", qty:30, moq:5, unit:"sets", feature:"upc", title:"30th Celebration UPC, Day & Night set", noteKey:"note.upc", release:"2026-11-06", price:null, img:"img/s-30th-upc.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Poster Collection",        name:"30th Celebration Poster Collection",                    status:"in",  qty:72,  moq:24, release:"2026-09-16", price:null, img:"img/s-30th-poster.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Costco Bundle",            name:"30th Celebration Costco Bundle (Elite Trainer Box + Booster Bundle)", status:"in", qty:50, moq:6, note:"Costco exclusive 2-pack: one Elite Trainer Box and one Booster Bundle", release:"2026-10-02", price:null, img:"img/s-30th-costco.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Figure Collection",        name:"30th Celebration Figure Collection (Mew)",              status:"in",  qty:50,  moq:6,  release:"2026-11-06", price:null, img:"img/s-30th-mew.webp" },
  { game:"Pokémon", set:"30th Celebration", format:"Premium Collection",       name:"30th Celebration Ditto Premium Collection",             status:"in",  qty:50,  moq:6,  release:"2026-11-06", price:null, img:"img/s-30th-ditto.webp" },

  // Prismatic Evolutions
  { game:"Pokémon", set:"Prismatic Evolutions", format:"Super-Premium Collection", name:"Prismatic Evolutions Super-Premium Collection",    status:"in",  qty:200, moq:10, release:"2025-02-07", price:null, img:"img/s-pe-spc.webp" },
  { game:"Pokémon", set:"Prismatic Evolutions", format:"Elite Trainer Box",        name:"Prismatic Evolutions Elite Trainer Box",           status:"low", qty:30,  moq:10, release:"2025-01-17", price:null, img:"img/s-pe-etb.webp" },
  { game:"Pokémon", set:"Prismatic Evolutions", format:"Pokémon Center ETB",       name:"Prismatic Evolutions Pokémon Center Elite Trainer Box", status:"soon", qty:0, moq:4, release:"2025-01-17", price:null, img:"img/s-pe-pc-etb.webp" },
  { game:"Pokémon", set:"Prismatic Evolutions", format:"Booster Bundle",           name:"Prismatic Evolutions Booster Bundle",              status:"in",  qty:200, moq:40, release:"2025-01-24", price:null, img:"img/s-pe-bundle.webp" },
  { game:"Pokémon", set:"Prismatic Evolutions", format:"Mini Tin",                 name:"Prismatic Evolutions Mini Tin",                    status:"out", qty:0,   moq:10, release:"2025-01-31", price:null, img:"img/s-pe-mini-tin.webp" },

  // Ascended Heroes
  { game:"Pokémon", set:"Ascended Heroes", format:"Booster Bundle",            name:"Ascended Heroes Booster Bundle",                        status:"in",  qty:100, moq:20, release:"2026-02-13", price:null, img:"img/s-ah-bundle.webp" },
  { game:"Pokémon", set:"Ascended Heroes", format:"Pokémon Center ETB",        name:"Ascended Heroes Pokémon Center Elite Trainer Box",      status:"low", qty:12,  moq:4,  release:"2026-02-13", price:null, img:"img/s-ah-pc-etb.webp" },
  { game:"Pokémon", set:"Ascended Heroes", format:"Elite Trainer Box",         name:"Ascended Heroes Elite Trainer Box",                     status:"out", qty:0,   moq:10, release:"2026-02-13", price:null, img:"img/s-ah-etb.webp" },
  { game:"Pokémon", set:"Ascended Heroes", format:"Mini Tin",                  name:"Ascended Heroes Mini Tin",                              status:"out", qty:0,   moq:10, release:"2026-01-30", price:null, img:"img/s-ah-mini-tin.webp" },
  { game:"Pokémon", set:"Ascended Heroes", format:"Poster Collection",         name:"Ascended Heroes Premium Poster Collection (Mega Lucario / Mega Gardevoir)", status:"out", qty:0, moq:6, release:"2026-01-30", price:null, img:"img/s-ah-poster.webp" },

  // Delta Reign (SAMPLE quantities and MOQs — replace with yours)
  { game:"Pokémon", set:"Delta Reign", format:"Booster Display",     name:"Delta Reign Booster Display Box (36 packs)",         status:"in", qty:60,  moq:6,  release:"2026-11-06", price:null, img:"img/s-dr-display.webp" },
  { game:"Pokémon", set:"Delta Reign", format:"Elite Trainer Box",   name:"Delta Reign Elite Trainer Box",                      status:"in", qty:100, moq:10, release:"2026-11-06", price:null, img:"img/s-dr-etb.webp" },
  { game:"Pokémon", set:"Delta Reign", format:"Pokémon Center ETB",  name:"Delta Reign Pokémon Center Elite Trainer Box",       status:"in", qty:24,  moq:4,  release:"2026-11-06", price:null, img:"img/s-dr-pc-etb.webp" },
  { game:"Pokémon", set:"Delta Reign", format:"Booster Bundle",      name:"Delta Reign Booster Bundle",                         status:"in", qty:200, moq:20, release:"2026-11-06", price:null, img:"img/s-dr-bundle.webp" },
  { game:"Pokémon", set:"Delta Reign", format:"Blister",             name:"Delta Reign Blisters (assorted)",                    status:"in", qty:144, moq:24, release:"2026-11-06", price:null, img:"img/s-dr-blister.webp" },

  // Black Bolt & White Flare
  { game:"Pokémon", set:"Black Bolt & White Flare", format:"Premium Collection", name:"Unova Heavy Hitters Premium Collection",  status:"in", qty:30, moq:2, release:"2025-11-20", price:null, img:"img/s-bbwf-heavy-hitters.webp" },

  // One Piece Heroines
  { game:"One Piece", set:"One Piece", format:"Gift Collection", name:"Heroines Gift Collection", status:"in", qty:96, moq:6, release:"2026-11-20", price:null, img:"img/s-op-heroines-gift.webp" },

  // New lines go at the end of this list: buyers' saved carts remember products by their position
  { game:"Pokémon", set:"Ascended Heroes", format:"Booster Packs", name:"Ascended Heroes Booster Packs (loose, sealed)", status:"order", qty:1000, moq:100, unit:"packs", feature:"ah-packs", title:"Ascended Heroes booster packs", noteKey:"note.ahpack", release:"2026-01-30", price:null, img:"img/s-ah-pack.webp" },
  { game:"Pokémon", set:"Destined Rivals", format:"Elite Trainer Box", name:"Destined Rivals Elite Trainer Box", status:"order", qty:0, moq:10, release:"2025-05-30", price:null, img:"img/s-dri-etb.webp" }
];

/* Shipping table on the site: one row per region we ship to.
   Only countries where a wholesale parcel clears customs without special permits,
   very high duties or long holds are listed. Add or remove countries here;
   the country count on the site updates by itself.
   service = the service we normally use, days = typical business days after dispatch. */
window.SHIPPING = [
  { region:"Canada", countries:["Canada"],
    service:"DHL Express", days:"2–3", duties:"No import charges. GST/HST is on our invoice." },
  { region:"United States", countries:["United States","Puerto Rico"],
    service:"DHL Express", days:"2–3", duties:"Duties and DHL brokerage paid by buyer on delivery." },
  { region:"Mexico", countries:["Mexico"],
    service:"DHL Express", days:"2–3", duties:"IVA, duties and DHL brokerage paid by buyer." },
  { region:"United Kingdom", countries:["United Kingdom"],
    service:"DHL Express", days:"2–3", duties:"UK import VAT and DHL fee paid by buyer." },
  { region:"European Union", countries:["Austria","Belgium","Bulgaria","Croatia","Cyprus","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Ireland","Italy","Latvia","Lithuania","Luxembourg","Malta","Netherlands","Poland","Portugal","Romania","Slovakia","Slovenia","Spain","Sweden"],
    service:"DHL Express", days:"2–3", duties:"Local import VAT and DHL fee paid by buyer." },
  { region:"Rest of Europe", countries:["Norway","Switzerland","Iceland"],
    service:"DHL Express", days:"2–3", duties:"Local VAT, any duty and DHL fee paid by buyer." },
  { region:"East Asia", countries:["Japan","South Korea","Hong Kong","Macau","Taiwan"],
    service:"DHL Express", days:"2–3", duties:"Local consumption tax and DHL fee paid by buyer. Hong Kong and Macau have no import tax." },
  { region:"Southeast Asia", countries:["Singapore","Malaysia","Thailand"],
    service:"DHL Express", days:"2–3", duties:"Local GST or VAT and DHL fee paid by buyer." },
  { region:"Australia and New Zealand", countries:["Australia","New Zealand"],
    service:"DHL Express", days:"2–3", duties:"GST and DHL fee paid by buyer." },
  { region:"Middle East", countries:["United Arab Emirates","Saudi Arabia","Qatar","Kuwait","Bahrain","Israel"],
    service:"DHL Express", days:"2–3", duties:"Local VAT, duty and DHL fee paid by buyer." }
];
