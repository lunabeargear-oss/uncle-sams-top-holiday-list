const express = require("express");
const fs = require("fs");
const path = require("path");

const RAW_CATALOG = [
      // --- WORLD'S TOP 10 FLAGSHIP ANCHORS (#1 - #10) ---
      [1, "Apple AirTag (2nd Gen) 4-Pack", "Precision-finding trackers for keys, luggage & bags", "Tech & Gadgets", ["Friends","Family","Adults"], 99.00, 64.00, "Blind-Ship Tech Direct", 4.9, 1840, "World's Top 10", "tech"],
      [2, "Amazon Fire TV Stick 4K", "Cinematic 4K HDR streaming with Wi-Fi 6 & voice remote", "Tech & Gadgets", ["Friends","Family","Adults","Teens"], 49.99, 26.50, "Unbranded Media Hub", 4.8, 2610, "World's Top 10", "tech"],
      [3, "Amazon Echo Dot Smart Speaker", "Rich room-filling audio with hands-free smart home control", "Tech & Gadgets", ["Friends","Family","Adults","Teens"], 49.99, 24.00, "Unbranded Media Hub", 4.8, 3120, "World's Top 10", "tech"],
      [4, "Kindle Paperwhite Signature Edition (2026)", "Glare-free 7\" display, wireless charging & auto-adjusting warmth", "Tech & Gadgets", ["Family","Adults","Teens"], 249.99, 168.00, "Blind-Ship Tech Direct", 4.9, 1420, "World's Top 10", "tech"],
      [5, "Google Pixel Buds 2a", "Featherweight active noise-cancelling earbuds for daily listening", "Tech & Gadgets", ["Friends","Adults","Teens"], 129.00, 79.00, "Blind-Ship Tech Direct", 4.8, 910, "World's Top 10", "tech"],
      [6, "JBL Charge 6 Portable Waterproof Speaker", "Bold signature bass, IP67 rugged build & built-in powerbank", "Travel & Everyday", ["Friends","Family","Adults","Teens"], 179.95, 112.00, "Blank-Box Audio Dist.", 4.9, 1275, "World's Top 10", "travel"],
      [7, "Stanley Quencher H2.0 FlowState 40 oz Tumbler", "Double-wall vacuum insulated stainless tumbler with comfort handle", "Travel & Everyday", ["Friends","Family","Adults","Teens"], 45.00, 23.50, "NorthStar Drinkware 3PL", 4.9, 4390, "World's Top 10", "travel"],
      [8, "Ninja AF101 Compact Air Fryer (4-Qt)", "Crisp, roast, reheat & dehydrate with up to 75% less fat", "Home & Kitchen", ["Family","Adults"], 99.99, 59.00, "Blank-Box Home 3PL", 4.9, 2940, "World's Top 10", "home"],
      [9, "Instant Pot RIO 6-Qt 7-in-1 Multi-Cooker", "Slim modern pressure cooker, slow cooker, sauté & rice maker", "Home & Kitchen", ["Family","Adults"], 109.99, 66.00, "Blank-Box Home 3PL", 4.8, 1780, "World's Top 10", "home"],
      [10, "Apple AirPods Max 2 (USB-C)", "H2 spatial audio, adaptive noise cancellation & lossless USB-C", "Tech & Gadgets", ["Adults","Family"], 499.00, 369.00, "Blind-Ship Tech Direct", 4.9, 860, "World's Top 10", "tech"],

      // --- TECH, SMART HOME & CREATOR GADGETS (#11 - #43) ---
      [11, "Brick Physical Screentime Blocker", "Tap-to-lock magnetic phone detox tile for distraction-free focus", "Tech & Gadgets", ["Friends","Adults","Teens"], 59.00, 31.00, "FocusTech Blind 3PL", 4.8, 640, "Viral 2026 Pick", "tech"],
      [12, "Kodak Charmera Retro Blind Box Camera", "Collectible pocket-size digital charm camera with surprise colorway", "Tech & Gadgets", ["Friends","Teens","Kids"], 34.99, 18.50, "Creative Goods 3PL", 4.8, 520, "Trending Gift", "tech"],
      [13, "Apple HomeView Smart Display", "Wall-or-countertop smart home hub & family video calling screen", "Tech & Gadgets", ["Family","Adults"], 299.00, 219.00, "Blind-Ship Tech Direct", 4.9, 410, "Editor's Choice", "tech"],
      [14, "Google Fitbit Air Slim Tracker", "Ultra-lightweight sleep, readiness & daily movement wellness band", "Travel & Everyday", ["Friends","Family","Adults","Teens"], 99.99, 62.00, "Blind-Ship Tech Direct", 4.7, 730, "Fitness Pick", "travel"],
      [15, "Anker Prime 27,650mAh Laptop Power Bank", "Airline-safe 250W powerhouse for laptops, consoles & phones at once", "Tech & Gadgets", ["Adults","Friends","Teens"], 159.99, 98.00, "PowerDirect Blank-Box", 4.9, 890, "Travel Essential", "tech"],
      [16, "Anker Nano Ultra-Thin MagSafe Power Bank", "Snap-on pocket magnetic wireless battery for effortless all-day power", "Tech & Gadgets", ["Friends","Adults","Teens"], 49.99, 26.00, "PowerDirect Blank-Box", 4.8, 1140, "Best Seller", "tech"],
      [17, "Anker Nano Smart Display Fast Charger", "Compact GaN wall charger with live wattage & battery readout screen", "Tech & Gadgets", ["Friends","Adults"], 39.99, 21.00, "PowerDirect Blank-Box", 4.8, 670, "Smart Stuffer", "tech"],
      [18, "Apple EarPods (USB-C Wired Classic)", "Crisp lossless wired audio with zero battery anxiety", "Stocking Stuffers & Gourmet", ["Friends","Teens","Adults"], 19.00, 10.50, "Blind-Ship Tech Direct", 4.8, 2410, "Under $25", "tech"],
      [19, "Moft Origami Magnetic Wallet Phone Stand", "Slim MagSafe card sleeve that folds into 3 ergonomic viewing angles", "Tech & Gadgets", ["Friends","Adults","Teens"], 34.99, 17.50, "Studio Carry 3PL", 4.8, 980, "Under $40", "tech"],
      [20, "Kobo Libra Colour E-Reader", "Full-color E-Ink display for illustrated books, highlights & notes", "Tech & Gadgets", ["Family","Adults","Teens"], 229.99, 158.00, "Blind-Ship Tech Direct", 4.8, 540, "Reader's Pick", "tech"],
      [21, "reMarkable Paper Pure E-Ink Tablet", "Distraction-free paper-feel writing slate for thinkers & planners", "Tech & Gadgets", ["Adults","Family"], 399.00, 295.00, "Executive Tech 3PL", 4.9, 430, "Luxury Tech", "tech"],
      [22, "Birdbuddy Home Solar Smart Bird Feeder", "AI bird-species recognition camera with dual solar roof panels", "Home & Kitchen", ["Family","Adults"], 239.00, 152.00, "GardenTech Blank-Box", 4.9, 760, "Parents' Favorite", "home"],
      [23, "Birdbuddy Nook Balcony Smart Bird Feeder", "Compact patio-friendly smart feeder with HD wildlife alerts", "Home & Kitchen", ["Family","Adults","Friends"], 169.00, 106.00, "GardenTech Blank-Box", 4.8, 390, "New for 2026", "home"],
      [24, "Nothing Ear (3a) Transparent Wireless Earbuds", "Iconic transparent acoustics with studio-grade call clarity", "Tech & Gadgets", ["Friends","Adults","Teens"], 99.00, 58.00, "Blank-Box Audio Dist.", 4.8, 615, "Design Pick", "tech"],
      [25, "Rechargeable Electric Hand Warmers (2-Pack)", "Pocket-sized dual magnetic warmers with 3 heat levels & LED light", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults","Teens"], 24.99, 11.00, "WinterGear Direct 3PL", 4.8, 1920, "White Elephant Hit", "gourmet"],
      [26, "Eufy Robot Vacuum & Mop C28", "Hands-free vacuum & mop combo with AI small-obstacle avoidance", "Home & Kitchen", ["Family","Adults"], 349.99, 234.00, "Blank-Box Home 3PL", 4.8, 680, "Home Upgrade", "home"],
      [27, "Insta360 Luna Ultra 8K Gimbal Camera", "Dual-lens 8K pocket gimbal with detachable remote touchscreen", "Tech & Gadgets", ["Adults","Teens","Friends"], 429.00, 310.00, "Creator Direct 3PL", 4.9, 340, "Creator Pick", "tech"],
      [28, "Linkind Smart Permanent Outdoor Lights (200ft)", "Year-round IP67 architectural roofline RGBTW LED lighting system", "Home & Kitchen", ["Family","Adults"], 289.00, 185.00, "SmartHome Blank-Box", 4.8, 410, "Showstopper", "home"],
      [29, "Linkind Smart Outdoor PatternChange Lights (100ft)", "Matter-compatible permanent eave lights with 85+ holiday scenes", "Home & Kitchen", ["Family","Adults"], 169.00, 105.00, "SmartHome Blank-Box", 4.7, 320, "Smart Home", "home"],
      [30, "Baseus Retractable 100W USB-C Cable", "Tangle-free pocket retractable fast-charge cord for phones & laptops", "Stocking Stuffers & Gourmet", ["Friends","Adults","Teens"], 19.99, 8.50, "PowerDirect Blank-Box", 4.8, 1320, "Under $20", "tech"],
      [31, "Baseus Bass BP1 Pro ANC Wireless Earbuds", "Punchy bass & hybrid noise cancellation at an unbeatable price", "Tech & Gadgets", ["Friends","Teens","Adults"], 29.99, 14.50, "Blank-Box Audio Dist.", 4.7, 1080, "Under $30", "tech"],
      [32, "Soundbot Water-Resistant Shower Speaker", "Suction-cup Bluetooth speaker for morning playlists & podcasts", "Stocking Stuffers & Gourmet", ["Friends","Teens","Adults"], 16.99, 7.25, "Blank-Box Audio Dist.", 4.7, 2150, "Under $20", "travel"],
      [33, "Glocusent USB Rechargeable Neck Book Light", "3 amber-to-white color modes for cozy late-night reading", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults","Kids"], 23.99, 10.50, "CozyRead Direct 3PL", 4.9, 3410, "Reader Favorite", "cozy"],
      [34, "Mydethun 3D Glowing Moon Night Light Lamp", "Touch-dimmable textured lunar globe on warm wooden cradle", "Home & Kitchen", ["Kids","Teens","Friends"], 26.99, 12.00, "Studio Decor 3PL", 4.8, 1640, "Under $30", "home"],
      [35, "Targus 15–16\" Classic EcoSmart Briefcase", "Sleek recycled-fabric laptop briefcase for effortless commuting", "Travel & Everyday", ["Adults","Friends"], 29.99, 16.50, "Metro Carry 3PL", 4.7, 480, "Under $30", "travel"],
      [36, "Targus 15–16\" Hybrid Briefcase Backpack", "Converts from client briefcase to padded commuter pack in seconds", "Travel & Everyday", ["Adults","Friends"], 49.99, 28.00, "Metro Carry 3PL", 4.8, 530, "Commuter Pick", "travel"],
      [37, "Targus 16\" Dual Fan Laptop Chill Mat", "Whisper-quiet dual-fan ergonomic cooling stand for long workdays", "Tech & Gadgets", ["Adults","Teens"], 37.99, 20.50, "Metro Carry 3PL", 4.7, 610, "WFH Essential", "tech"],
      [38, "Targus 100W USB-C Portable Laptop Power Bank", "High-output slim travel battery built for MacBooks & tablets", "Travel & Everyday", ["Adults","Friends"], 129.99, 78.00, "Metro Carry 3PL", 4.8, 390, "Pro Travel", "travel"],
      [39, "Targus 140W USB-C Pro Laptop Power Bank", "Ultra-fast PD 3.1 power delivery for demanding mobile workflows", "Travel & Everyday", ["Adults"], 149.99, 92.00, "Metro Carry 3PL", 4.8, 290, "Power User", "travel"],
      [40, "Targus USB-C Mobile Dock with GaN Charger", "All-in-one pocket HDMI/USB hub and GaN wall power adapter", "Tech & Gadgets", ["Adults","Friends"], 139.99, 84.00, "Metro Carry 3PL", 4.8, 340, "Desk Upgrade", "tech"],
      [41, "Targus 16\" Pro-Tek Armored Tech Backpack", "Weather-resistant structured carry with protective laptop vault", "Travel & Everyday", ["Adults","Teens"], 99.99, 58.00, "Metro Carry 3PL", 4.8, 460, "Travel Ready", "travel"],
      [42, "Targus SnapSmart Keyboard Case for iPad", "Magnetic backlit typing folio that turns any iPad into a laptop", "Tech & Gadgets", ["Adults","Teens"], 139.99, 82.00, "Metro Carry 3PL", 4.7, 310, "Productivity", "tech"],
      [43, "Alexa Smart Digital Photo Frame", "Instant family photo sharing across households with crisp matte screen", "Home & Kitchen", ["Family","Adults"], 149.00, 94.00, "Unbranded Media Hub", 4.8, 720, "Family Favorite", "home"],

      // --- COZY, WELLNESS, BEAUTY & SELF-CARE (#44 - #61) ---
      [44, "Shark CryoGlow LED Light Therapy Face Mask", "Red, blue & infrared LED skincare paired with under-eye cryo cooling", "Cozy & Wellness", ["Adults","Family"], 349.99, 238.00, "Luxe Beauty Blank-Box", 4.9, 640, "Luxury Beauty", "cozy"],
      [45, "Panasonic Arc5 Pro Shaver + Cleaning Station", "5-blade Japanese steel precision shave with auto-clean dock", "Cozy & Wellness", ["Adults","Family"], 349.99, 235.00, "Grooming Direct 3PL", 4.9, 510, "Top Gift for Him", "cozy"],
      [46, "Hatch Restore 3 Sunrise Sleep Clock", "Screen-free bedside sunrise alarm, sound machine & wind-down lamp", "Cozy & Wellness", ["Adults","Family","Friends"], 169.99, 108.00, "RestWell Blank-Box", 4.9, 1180, "Sleep Upgrade", "cozy"],
      [47, "Slip Pure Mulberry Silk Contour Sleep Mask", "Zero-pressure 22-momme silk eye mask that protects lashes & skin", "Cozy & Wellness", ["Friends","Adults","Family"], 55.00, 31.00, "Luxe Beauty Blank-Box", 4.9, 1460, "Luxe Cozy", "cozy"],
      [48, "Uniqlo Soufflé Yarn Chunky Winter Stole", "Cloud-soft brushed oversized wrap scarf in neutral holiday tones", "Cozy & Wellness", ["Friends","Family","Adults","Teens"], 34.90, 17.50, "Artisan Textile 3PL", 4.8, 890, "Cozy Classic", "cozy"],
      [49, "Quince Grade-A Mongolian Cashmere Gloves", "100% sustainably sourced cashmere warmth without the luxury markup", "Cozy & Wellness", ["Friends","Family","Adults"], 34.90, 18.00, "Artisan Textile 3PL", 4.9, 1340, "Quiet Luxury", "cozy"],
      [50, "Quince Mongolian Cashmere Fingerless Gloves", "Text-friendly ribbed cashmere wrist warmers for crisp winter walks", "Stocking Stuffers & Gourmet", ["Friends","Adults","Teens"], 29.90, 15.00, "Artisan Textile 3PL", 4.8, 920, "Under $30", "cozy"],
      [51, "Laneige Midnight Minis Lip Sleeping Mask Set", "5 berry & holiday-scented overnight hydration minis in gift tin", "Stocking Stuffers & Gourmet", ["Friends","Teens","Adults"], 24.00, 12.50, "Luxe Beauty Blank-Box", 4.9, 2870, "Beauty Stuffer", "cozy"],
      [52, "Cozy Earth Plush Bamboo Lounge Socks", "Cloud-thick brushed lounge socks designed for fireside mornings", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 28.00, 13.50, "Artisan Textile 3PL", 4.9, 1120, "Under $30", "gourmet"],
      [53, "Snowflakes & Cashmere 3-Wick Holiday Candle", "Warm vanilla cashmere, caramel woods & frosted clementine glow", "Cozy & Wellness", ["Friends","Family","Adults"], 26.95, 12.50, "HomeScent Blank-Box", 4.8, 1790, "Hostess Gift", "cozy"],
      [54, "Alitura Santal Black Botanical Grooming Set", "Small-batch sandalwood & cedar botanical cologne & grooming duo", "Cozy & Wellness", ["Adults","Family"], 89.00, 51.00, "Luxe Beauty Blank-Box", 4.8, 430, "Spa Ritual", "cozy"],
      [55, "Alitura Gold Serum & Pearl Clay Mask Duo", "Radiant botanical facial ritual for at-home winter skin renewal", "Cozy & Wellness", ["Adults","Friends"], 118.00, 68.00, "Luxe Beauty Blank-Box", 4.9, 380, "Glow Edit", "cozy"],
      [56, "Olive + Crate Organic Eucalyptus Sheet Set", "Silky temperature-regulating Tencel lyocell sheets (Queen/King)", "Home & Kitchen", ["Family","Adults"], 159.00, 94.00, "Artisan Textile 3PL", 4.9, 610, "Home Sanctuary", "cozy"],
      [57, "Calming Breathable Knit Weighted Blanket (15 lb)", "Hand-knitted chunky chenille blanket for deep restorative rest", "Cozy & Wellness", ["Family","Adults","Teens"], 129.00, 72.00, "Artisan Textile 3PL", 4.8, 840, "Cozy Favorite", "cozy"],
      [58, "Ribbed Cashmere Slouch Lounge Socks", "Feather-soft winter knit socks in oatmeal & espresso heather", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 29.00, 13.00, "Artisan Textile 3PL", 4.8, 760, "Under $30", "gourmet"],
      [59, "Cure Organic Hydrating Electrolyte Gift Pack", "Plant-based coconut water hydration sticks in 4 winter citrus flavors", "Stocking Stuffers & Gourmet", ["Friends","Adults","Teens"], 26.00, 13.50, "Wellness Direct 3PL", 4.8, 690, "Wellness Pick", "gourmet"],
      [60, "365-Prompt Linen Daily Wellness Journal", "Foil-stamped linen hardcover journal with 10 guided reflection themes", "Cozy & Wellness", ["Friends","Adults","Teens"], 32.00, 14.00, "Paper & Press 3PL", 4.8, 540, "Mindful Gift", "cozy"],
      [61, "Organic Peppermint Shea Lip Balm Trio", "Cold-pressed winter mint & beeswax balms in giftable sleeve", "Stocking Stuffers & Gourmet", ["Friends","Family","Kids","Teens"], 14.00, 5.50, "Wellness Direct 3PL", 4.8, 910, "Under $15", "gourmet"],

      // --- KITCHEN, HOME & ARTISAN GOURMET (#62 - #80) ---
      [62, "Capresso H2O Glass Electric Tea Kettle (48 oz)", "German Schott DURAN glass rapid-boil kettle with stainless dome", "Home & Kitchen", ["Family","Adults"], 69.99, 39.00, "Blank-Box Home 3PL", 4.8, 870, "Tea Lovers", "home"],
      [63, "The Breeo Heavy-Duty Stainless Fire Pit Poker", "38-inch American-made steel poker built for backyard fire nights", "Travel & Everyday", ["Adults","Family"], 69.00, 41.00, "Hearth & Trail 3PL", 4.9, 520, "Unique Pick", "travel"],
      [64, "Jacobsen Salt Co. Artisan Garlic Salt Trio", "Black Garlic, Classic Garlic & Heirloom Ginger finishing salts", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 36.00, 19.50, "Pacific Pantry 3PL", 4.9, 640, "Foodie Hit", "gourmet"],
      [65, "Jacobsen Salt Co. Sea Salt Slide Tin Trio", "Pocket-sized flaky Oregon coast sea salt tins for every table", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 24.00, 12.50, "Pacific Pantry 3PL", 4.9, 880, "Under $25", "gourmet"],
      [66, "Jacobsen Salt Co. Infused Pinot Noir Salt", "Willamette Valley Pinot Noir sea salt for steaks & roasted veggies", "Stocking Stuffers & Gourmet", ["Friends","Adults"], 15.00, 7.50, "Pacific Pantry 3PL", 4.8, 510, "Under $20", "gourmet"],
      [67, "Jacobsen Salt Co. House Special Umami Blend", "Everyday chef-crafted savory seasoning for eggs, veggies & roasts", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 12.00, 6.00, "Pacific Pantry 3PL", 4.9, 730, "Stocking Gem", "gourmet"],
      [68, "Jacobsen Salt Co. Disco di Sale Pasta Salt", "Pre-measured flaky sea salt discs for perfectly seasoned pasta water", "Stocking Stuffers & Gourmet", ["Friends","Adults"], 12.00, 5.80, "Pacific Pantry 3PL", 4.8, 620, "Chef Stuffer", "gourmet"],
      [69, "Jacobsen Salt Co. Salty Classic Caramels Box", "Small-batch butter caramels finished with pure flake sea salt", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 15.00, 7.20, "Pacific Pantry 3PL", 4.9, 1040, "Sweet Treat", "gourmet"],
      [70, "Jacobsen Salt Co. Raw Buckwheat Honey Jar", "Rich malty Pacific Northwest raw honey for tea & cheese boards", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults"], 14.00, 6.80, "Pacific Pantry 3PL", 4.8, 490, "Artisan Pantry", "gourmet"],
      [71, "Jacobsen Salt Co. Grand Chef's Pantry Box", "Curated tasting box of flake salt, honey, caramels & spice blends", "Home & Kitchen", ["Family","Adults","Friends"], 95.00, 54.00, "Pacific Pantry 3PL", 4.9, 410, "Gourmet Luxury", "gourmet"],
      [72, "Runamok Shimmering Sparkle Maple Syrup", "Organic Vermont maple syrup infused with food-safe pearlescent shimmer", "Stocking Stuffers & Gourmet", ["Friends","Family","Kids"], 19.95, 10.00, "Vermont Pantry 3PL", 4.9, 1520, "Breakfast Magic", "gourmet"],
      [73, "Olio Piro First-Press Tuscan Extra Virgin Olive Oil", "Award-winning high-antioxidant harvest olive oil in gift bottle", "Home & Kitchen", ["Family","Adults","Friends"], 34.00, 18.50, "Pacific Pantry 3PL", 4.9, 590, "Host Favorite", "gourmet"],
      [74, "Hei Ma Made Small-Batch Artisan Chili Crisp", "Crunchy slow-simmered aromatic chili oil that elevates every meal", "Stocking Stuffers & Gourmet", ["Friends","Adults"], 16.00, 7.80, "Pacific Pantry 3PL", 4.8, 680, "Foodie Stuffer", "gourmet"],
      [75, "Beyond Good Madagascar Bourbon Vanilla Beans", "Single-origin whole gourmet vanilla pods for holiday baking", "Stocking Stuffers & Gourmet", ["Family","Adults"], 18.00, 9.00, "Pacific Pantry 3PL", 4.9, 440, "Baker's Pick", "gourmet"],
      [76, "Pique Ceremonial Winter Tea Discovery Set", "Triple-toxin-screened organic matcha & herbal winter tea crystals", "Cozy & Wellness", ["Family","Adults","Friends"], 58.00, 32.00, "Wellness Direct 3PL", 4.8, 530, "Tea Ritual", "cozy"],
      [77, "Artifact Uprising Linen Color Series Photo Book", "Heirloom lay-flat memory book voucher & keepsake gift box", "Home & Kitchen", ["Family","Adults","Friends"], 38.00, 20.00, "Paper & Press 3PL", 4.9, 890, "Sentimental", "home"],
      [78, "WeRateDogs 2027 Day-to-Day Desk Calendar", "365 days of wholesome dog ratings & laughs for any desk", "Stocking Stuffers & Gourmet", ["Friends","Family","Adults","Teens"], 17.99, 8.50, "Paper & Press 3PL", 4.9, 1360, "Dog Lover Hit", "gourmet"],
      [79, "AncestryDNA + Traits Heritage Discovery Kit", "Uncover family origins across 2,600+ global regions & personal traits", "Home & Kitchen", ["Family","Adults"], 79.00, 46.00, "Heritage Direct 3PL", 4.8, 2240, "Family Classic", "home"],
      [80, "Grandparent & Family Story Keepsake Journal", "Guided heirloom question book that preserves family memories forever", "Home & Kitchen", ["Family","Adults"], 24.95, 10.50, "Paper & Press 3PL", 4.9, 980, "Heartfelt", "home"],

      // --- KIDS, TWEENS, TEENS & FAMILY GAMES (#81 - #100) ---
      [81, "LEGO PlayStation Collector Building Kit", "Authentic brick-built retro console & controller display set", "Kids & Games", ["Teens","Adults","Kids"], 179.99, 118.00, "Brick & Play 3PL", 4.9, 640, "Best LEGO 2026", "kids"],
      [82, "LEGO Architecture London Skyline Set", "468-piece collectible Big Ben, Tower Bridge & London Eye build", "Kids & Games", ["Kids","Teens","Adults"], 39.99, 23.50, "Brick & Play 3PL", 4.9, 1490, "Ages 12+", "kids"],
      [83, "LEGO Christmas Table Centerpiece Set", "Festive brick-built holiday candle, berries & pine centerpiece", "Kids & Games", ["Family","Kids","Adults"], 39.95, 23.00, "Brick & Play 3PL", 4.9, 780, "Holiday Build", "kids"],
      [84, "LEGO Pokémon SMART Play: Charizard Set", "Interactive brick-built Pokémon battle set with smart action tags", "Kids & Games", ["Kids","Teens"], 119.99, 76.00, "Brick & Play 3PL", 4.9, 910, "Hottest Toy 2026", "kids"],
      [85, "LEGO Sonic the Hedgehog Shadow's Mech", "Action-packed buildable mech suit with minifigures & launcher", "Kids & Games", ["Kids","Teens"], 49.99, 29.50, "Brick & Play 3PL", 4.8, 670, "Ages 8+", "kids"],
      [86, "LEGO Christmas Stocking Hanging Decoration", "Playful brick-built stocking ornament you can rebuild every year", "Kids & Games", ["Kids","Family"], 34.99, 19.50, "Brick & Play 3PL", 4.8, 520, "Festive Fun", "kids"],
      [87, "MAGNA-TILES Tree Top Adventure Set", "Translucent magnetic canopy tiles & forest explorer figures", "Kids & Games", ["Kids","Family"], 49.99, 28.50, "PlayCraft Blank-Box", 4.9, 1130, "Kids' Top Pick", "kids"],
      [88, "MAGNA-TILES 32-Piece Classic Magnetic Set", "Open-ended geometric STEM building tiles loved by ages 3 to 10", "Kids & Games", ["Kids","Family"], 49.99, 29.00, "PlayCraft Blank-Box", 4.9, 3680, "Timeless STEM", "kids"],
      [89, "Play-Doh Blooms Meadow Flower Bouquet Kit", "Hands-on sensory garden studio for crafting colorful clay bouquets", "Kids & Games", ["Kids"], 27.99, 14.50, "PlayCraft Blank-Box", 4.8, 640, "Ages 3+", "kids"],
      [90, "StrikeSphere Smart Soccer Bot 2.0", "Sensor-guided indoor robotic defender for footwork & dribble drills", "Kids & Games", ["Kids","Teens"], 59.99, 34.00, "PlayCraft Blank-Box", 4.8, 490, "Active Play", "kids"],
      [91, "D&D: World of Warcraft Ultimate Bundle", "Collector's tabletop adventure campaign box with maps & miniatures", "Kids & Games", ["Teens","Adults","Friends"], 124.99, 78.00, "Tabletop Direct 3PL", 4.9, 420, "Gamer Gift", "kids"],
      [92, "National Geographic Gemstone Advent Calendar", "24 days of real polished crystals, fossils & mini dig kit", "Kids & Games", ["Kids","Family"], 29.99, 15.50, "STEM Wonder 3PL", 4.9, 1870, "Under $30", "kids"],
      [93, "4D Build Star Wars Millennium Falcon 3D Kit", "Detailed 223-piece snap-together collector model—no glue required", "Kids & Games", ["Kids","Teens","Adults"], 29.99, 15.50, "Tabletop Direct 3PL", 4.8, 760, "Ages 12+", "kids"],
      [94, "Pokémon Mew 24-Inch Jumbo Cloud Plush", "Ultra-soft oversized collector plush ready for holiday hugs", "Kids & Games", ["Kids","Teens"], 49.97, 27.00, "PlayCraft Blank-Box", 4.9, 1290, "Plush Favorite", "kids"],
      [95, "Sphero BOLT Programmable Coding Robot", "App-enabled LED matrix robot ball that scales from drawing to JavaScript", "Kids & Games", ["Kids","Teens"], 179.99, 116.00, "STEM Wonder 3PL", 4.9, 620, "STEM Star", "kids"],
      [96, "Wonder Workshop Dash Voice Coding Robot", "Friendly programmable robot that dances, navigates & teaches logic", "Kids & Games", ["Kids"], 149.99, 95.00, "STEM Wonder 3PL", 4.8, 840, "Ages 6+", "kids"],
      [97, "Learning Resources Botley 2.0 Coding Robot", "100% screen-free remote coding robot with light-up obstacle mazes", "Kids & Games", ["Kids"], 64.99, 37.00, "STEM Wonder 3PL", 4.8, 1120, "Screen-Free", "kids"],
      [98, "Ravensburger GraviTrax Starter Marble Run", "Modular physics track engineering system powered by gravity & magnets", "Kids & Games", ["Kids","Teens","Family"], 59.99, 35.00, "STEM Wonder 3PL", 4.9, 1410, "Family STEM", "kids"],
      [99, "WS Games Vintage Bookshelf Edition Board Game", "Heirloom linen-bound Monopoly, Clue or Scrabble made for display", "Kids & Games", ["Family","Friends","Adults"], 44.99, 24.50, "Tabletop Direct 3PL", 4.9, 1650, "Game Night", "kids"],
      [100, "Box One Solo Puzzle Mystery Game", "Ingenious escape-room-in-a-box adventure presented by Neil Patrick Harris", "Kids & Games", ["Friends","Adults","Teens"], 29.99, 15.50, "Tabletop Direct 3PL", 4.9, 1340, "Brainteaser", "kids"]
    ];

    const DEFAULT_PRODUCTS = RAW_CATALOG.map(r => ({
      id: r[0],
      rank: r[0],
      isTop10: r[0] <= 10,
      name: r[1],
      tagline: r[2],
      category: r[3],
      recipients: r[4],
      retailPrice: r[5],
      sourceCost: r[6],
      blindShipPartner: r[7],
      rating: r[8],
      reviewCount: r[9],
      badge: r[10],
      imageKey: r[11],
    }));

    // =========================================================================
    // 3. PROGRAMMATIC SEO LANDING PAGES
    // =========================================================================
    const DEFAULT_SEO_PAGES = [
      {
        id: "seo-friends",
        slug: "/guides/best-holiday-gifts-for-friends-2026",
        title: "Best Holiday Gifts for Friends in 2026",
        metaTitle: "Top Holiday Gifts for Friends (2026) | SAM Curated Edit",
        metaDesc: "Discover thoughtful, crowd-pleasing 2026 holiday gifts for best friends, coworkers, and Secret Santa exchanges—from under-$30 gems to elevated everyday luxuries.",
        keyword: "best holiday gifts for friends 2026",
        intro: "Whether you're shopping for your closest friend, a thoughtful hostess, or a Secret Santa exchange, these standout 2026 picks feel personal, useful, and effortlessly elevated.",
        filter: { recipient: "Friends", category: "All", maxPrice: 999 },
        faqs: [
          { q: "What are the best holiday gifts for friends under $35?", a: "Top picks under $35 include Quince Mongolian Cashmere Gloves, Laneige Midnight Minis, Jacobsen Sea Salt Slide Tins, and Rechargeable Hand Warmers." },
          { q: "Do gifts arrive ready to hand over?", a: "Every order ships in clean, unmarked packaging with optional signature ivory-and-champagne gift wrapping at checkout." }
        ]
      },
      {
        id: "seo-family",
        slug: "/guides/best-holiday-gifts-for-family-2026",
        title: "Best Holiday Gifts for Family in 2026",
        metaTitle: "Best Family Holiday Gifts 2026 | Shared & Keepsake Picks | SAM",
        metaDesc: "Shop 2026's most loved gifts for parents, grandparents, and the whole household—smart home upgrades, kitchen icons, and game-night favorites.",
        keyword: "best holiday gifts for family 2026",
        intro: "Designed to bring everyone into the same room—from smart bird feeders and digital family photo frames to Sunday-dinner kitchen staples and heirloom bookshelf board games.",
        filter: { recipient: "Family", category: "All", maxPrice: 999 },
        faqs: [
          { q: "What is a great shared gift for parents or grandparents?", a: "The Birdbuddy Home Solar Smart Bird Feeder, Alexa Smart Digital Photo Frame, and Instant Pot RIO are among our highest-rated household hits." },
          { q: "Can I add a personal gift note?", a: "Yes—you can include a complimentary holiday gift message inside checkout or from any product Quick View." }
        ]
      },
      {
        id: "seo-adults",
        slug: "/guides/best-holiday-gifts-for-adults-2026",
        title: "Best Holiday Gifts for Adults in 2026",
        metaTitle: "Top Holiday Gifts for Adults 2026 | Tech, Cozy & Luxury | SAM",
        metaDesc: "Elevated holiday gifts adults actually use every day: noise-cancelling audio, sunrise sleep clocks, cashmere essentials, and artisan kitchen upgrades.",
        keyword: "best holiday gifts for adults 2026",
        intro: "Skip the clutter. This edit focuses on daily upgrades adults genuinely keep on their nightstand, desk, or kitchen counter all year long.",
        filter: { recipient: "Adults", category: "All", maxPrice: 999 },
        faqs: [
          { q: "What are the most popular splurge gifts for adults in 2026?", a: "Apple AirPods Max 2, Shark CryoGlow LED Face Mask, Kindle Paperwhite Signature Edition, and reMarkable Paper Pure lead the luxury tier." }
        ]
      },
      {
        id: "seo-kids",
        slug: "/guides/best-holiday-gifts-for-kids-2026",
        title: "Best Holiday Gifts for Kids in 2026",
        metaTitle: "Top 2026 Holiday Toys & STEM Gifts for Kids | SAM",
        metaDesc: "Screen-free coding robots, magnetic building sets, LEGO 2026 releases, and creative play kits vetted for ages 3 through 12.",
        keyword: "best holiday gifts for kids 2026",
        intro: "Hands-on toys that outlast December morning—balancing viral 2026 LEGO releases, magnetic engineering tiles, and screen-free STEM robotics.",
        filter: { recipient: "Kids", category: "All", maxPrice: 999 },
        faqs: [
          { q: "What are the best screen-free STEM toys for younger kids?", a: "MAGNA-TILES Tree Top Adventure, Botley 2.0 Screen-Free Coding Robot, and the National Geographic Gemstone Advent Calendar are huge hits." }
        ]
      },
      {
        id: "seo-teens",
        slug: "/guides/trending-holiday-gifts-for-teens-2026",
        title: "Trending Holiday Gifts for Teens in 2026",
        metaTitle: "Cool & Trending Gifts for Teens 2026 | SAM Curated Edit",
        metaDesc: "Actually cool 2026 holiday gifts for teens and tweens: viral blind-box cameras, transparent earbuds, MagSafe tech, and collector LEGO builds.",
        keyword: "trending holiday gifts for teens 2026",
        intro: "Zero cringe, high utility. Curated around what teens are genuinely asking for in late 2026—from Kodak Charmera cameras and Nothing Ear (3a) to Stanley tumblers.",
        filter: { recipient: "Teens", category: "All", maxPrice: 999 },
        faqs: [
          { q: "What's the #1 trending gift for teens right now?", a: "The Kodak Charmera Blind Box Camera, Brick Screentime Blocker, and LEGO PlayStation Collector Kit are leading our 2026 teen list." }
        ]
      },
      {
        id: "seo-under-30",
        slug: "/guides/best-stocking-stuffers-under-30-2026",
        title: "Best Stocking Stuffers & Gifts Under $30",
        metaTitle: "Best Gifts Under $30 & Stocking Stuffers (2026) | SAM",
        metaDesc: "Thoughtful gifts under $30 that look and feel far more expensive—cashmere fingerless gloves, gourmet sea salts, book lights, and smart tech.",
        keyword: "best stocking stuffers under 30 2026",
        intro: "Proof that a $12–$30 gift can steal the show. Stock up on crowd-pleasers for stockings, teachers, coworkers, and White Elephant swaps.",
        filter: { recipient: "All", category: "All", maxPrice: 30 },
        faqs: [
          { q: "Can I mix and match stocking stuffers for free shipping?", a: "Yes! Any combination of items totaling $75 or more unlocks complimentary express shipping automatically." }
        ]
      },
      {
        id: "seo-tech",
        slug: "/guides/best-tech-and-smart-home-gifts-2026",
        title: "Best Tech & Smart Home Gifts of 2026",
        metaTitle: "Top Tech & Smart Home Holiday Gifts 2026 | SAM",
        metaDesc: "Curated 2026 gadgets from Apple, Google, Anker, Kindle, and Insta360—vetted for reliability, design, and instant wow-factor.",
        keyword: "best tech gifts 2026",
        intro: "From everyday pocket chargers and AirTags to flagship 8K gimbal cameras and e-ink tablets, every gadget here earns its spot.",
        filter: { recipient: "All", category: "Tech & Gadgets", maxPrice: 999 },
        faqs: [
          { q: "Are all tech gifts backed by easy holiday returns?", a: "Yes—every item includes our 30-day hassle-free holiday return guarantee." }
        ]
      },
      {
        id: "seo-wellness",
        slug: "/guides/luxury-cozy-and-wellness-gifts-2026",
        title: "Luxury Cozy & Wellness Holiday Gifts 2026",
        metaTitle: "Best Cozy, Sleep & Wellness Holiday Gifts 2026 | SAM",
        metaDesc: "Restorative winter gifts: cashmere knits, sunrise sleep clocks, LED skincare masks, weighted blankets, and botanical spa rituals.",
        keyword: "cozy wellness holiday gifts 2026",
        intro: "Turn winter nights into a five-star retreat with tactile cashmere, silk sleep essentials, and restorative wellness technology.",
        filter: { recipient: "All", category: "Cozy & Wellness", maxPrice: 999 },
        faqs: [
          { q: "What's the best wellness splurge gift?", a: "The Shark CryoGlow LED Face Mask and Hatch Restore 3 Sunrise Sleep Clock are our top-rated wellness upgrades." }
        ]
      },
      {
        id: "seo-white-elephant",
        slug: "/guides/white-elephant-secret-santa-under-25-2026",
        title: "White Elephant & Secret Santa Under $25 (2026)",
        metaTitle: "Best White Elephant & Secret Santa Gifts Under $25 (2026) | Uncle Sam's Top Holiday List",
        metaDesc: "Crowd-pleasing White Elephant and Secret Santa gifts under $25 everyone fights to steal—hand warmers, gourmet salts, viral tech & beauty minis.",
        keyword: "white elephant gifts under 25 2026",
        intro: "Guaranteed to be the most-stolen gifts at any office swap or family White Elephant party—all $25 and under.",
        filter: { recipient: "All", category: "All", maxPrice: 25 },
        faqs: [
          { q: "What are the most popular White Elephant gifts under $25?", a: "Rechargeable Electric Hand Warmers, Laneige Midnight Minis, Jacobsen Sea Salt Slide Tins, and the WeRateDogs 2027 Calendar lead our swap picks." }
        ]
      },
      {
        id: "seo-luxury-splurge",
        slug: "/guides/last-minute-luxury-holiday-gifts-2026",
        title: "Unforgettable Luxury Holiday Splurges ($150+)",
        metaTitle: "Best Luxury Holiday Gifts 2026 ($150+) | Uncle Sam's Top Holiday List",
        metaDesc: "Showstopper 2026 luxury gifts: Apple AirPods Max 2, Shark CryoGlow LED Mask, reMarkable Paper Pure, Insta360 Luna Ultra & LEGO Collector Sets.",
        keyword: "luxury holiday gifts 2026",
        intro: "Big-moment holiday gifts built to impress the second the ribbon comes off—handpicked flagship tech, spa-grade beauty, and heirloom home upgrades.",
        filter: { recipient: "All", category: "All", priceTier: "over150" },
        faqs: [
          { q: "Do luxury orders include free express shipping?", a: "Yes—every order over $75 automatically qualifies for complimentary tracked express holiday shipping in unmarked gift-ready packaging." }
        ]
      },
      {
        id: "seo-gourmet-foodie",
        slug: "/guides/best-gourmet-foodie-holiday-gifts-2026",
        title: "Best Gourmet, Pantry & Foodie Gifts (2026)",
        metaTitle: "Best Gourmet & Foodie Holiday Gifts 2026 | Uncle Sam's Top Holiday List",
        metaDesc: "Small-batch finishing salts, shimmering Vermont maple syrup, Tuscan olive oil, artisan chili crisp & chef pantry gift boxes.",
        keyword: "gourmet foodie holiday gifts 2026",
        intro: "Edible luxury for home cooks, bakers, and hosts—featuring Jacobsen Salt Co., Runamok Sparkle Maple Syrup, Olio Piro, and Hei Ma Made.",
        filter: { recipient: "All", category: "Stocking Stuffers & Gourmet", maxPrice: 999 },
        faqs: [
          { q: "Are gourmet food gifts packaged cleanly for hosts?", a: "Yes—every item ships in unmarked gift-ready boxes, and you can add signature ivory-and-gold gift wrap for $6." }
        ]
      },
      {
        id: "seo-stem-kids",
        slug: "/guides/best-stem-kids-holiday-gifts-2026",
        title: "Best STEM, Coding & LEGO Gifts for Kids (2026)",
        metaTitle: "Best STEM & LEGO Holiday Gifts for Kids 2026 | Uncle Sam's Top Holiday List",
        metaDesc: "Screen-free coding robots, MAGNA-TILES, GraviTrax marble runs, and 2026 LEGO collector sets vetted for ages 3 through 14.",
        keyword: "best stem kids holiday gifts 2026",
        intro: "Smart, hands-on toys that spark curiosity long after December—from Sphero BOLT and Botley 2.0 to MAGNA-TILES and 2026 LEGO releases.",
        filter: { recipient: "Kids", category: "Kids & Games", maxPrice: 999 },
        faqs: [
          { q: "Which STEM gifts require no screen or tablet?", a: "MAGNA-TILES, Botley 2.0 Coding Robot, Ravensburger GraviTrax, and the National Geographic Gemstone Advent Calendar are 100% screen-free." }
        ]
      }
    ];

const app = express();
const PORT = Number(process.env.PORT || 3000);
const OWNER_PIN = String(process.env.OWNER_PIN || "2026");
const SITE_URL = (process.env.SITE_URL || `http://localhost:${PORT}`).replace(/\/+$/, "");
const PAYPAL_CLIENT_ID = (process.env.PAYPAL_CLIENT_ID || "").trim();
const PAYPAL_CLIENT_SECRET = (process.env.PAYPAL_CLIENT_SECRET || "").trim();
const PAYPAL_ENV = (process.env.PAYPAL_ENV || "live").toLowerCase();
const PAYPAL_API_BASE = PAYPAL_ENV === "sandbox" ? "https://api-m.sandbox.paypal.com" : "https://api-m.paypal.com";
const PAYPAL_ENABLED = Boolean(PAYPAL_CLIENT_ID && PAYPAL_CLIENT_SECRET && !PAYPAL_CLIENT_ID.includes("replace_me"));
const RESEND_API_KEY = (process.env.RESEND_API_KEY || "").trim();
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "Uncle Sam's Top Holiday List <orders@unclesamstopholidaylist.com>";
const BLIND_SHIP_WEBHOOK_URL = (process.env.BLIND_SHIP_WEBHOOK_URL || "").trim();

app.use(express.json({ limit: "1mb" }));

// =============================================================================
// 1. PERSISTENT JSON STORE & PENDING PAYPAL ORDER MAP
// =============================================================================
const STORE_PATH = path.join(__dirname, "store.json");
const pendingPayPalOrders = new Map();

function createSeedStore() {
  return {
    products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
    seoPages: JSON.parse(JSON.stringify(DEFAULT_SEO_PAGES)),
    orders: [
      {
        orderId: "SAM-2026-8412",
        date: "Nov 27, 2026 • 1:14 PM",
        customerName: "Claire Bennett",
        customerEmail: "claire.b@example.com",
        shippingCity: "Boston, MA",
        items: [
          { id: 1, name: "Apple AirTag (2nd Gen) 4-Pack", qty: 1, retail: 99.00, cost: 64.00, partner: "Blind-Ship Tech Direct" },
          { id: 7, name: "Stanley Quencher H2.0 FlowState 40 oz Tumbler", qty: 1, retail: 45.00, cost: 23.50, partner: "NorthStar Drinkware 3PL" }
        ],
        subtotal: 144.00,
        discount: 0,
        giftWrap: true,
        total: 150.00,
        totalCost: 89.50,
        netProfit: 60.50,
        status: "Dispatched (Blank Box)",
        sourceChannel: "PayPal Checkout"
      }
    ],
    subscribers: [
      { email: "hannah.k@example.com", interest: "Friends & Family", code: "HOLIDAY15", date: "Nov 27, 2026", status: "Welcome Sent" }
    ],
    abandonedCarts: [
      {
        id: "AB-901",
        email: "elena.m@example.com",
        date: "Nov 27, 2026 • 2:10 PM",
        items: [{ id: 46, name: "Hatch Restore 3 Sunrise Sleep Clock", qty: 1, retail: 169.99, cost: 108.00, partner: "RestWell Blank-Box" }],
        cartValue: 169.99,
        estProfit: 61.99,
        step: "Step 1 Sent (1hr Reminder)",
        recovered: false
      }
    ]
  };
}

function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) return JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
  } catch (err) {
    console.error("store.json read error:", err.message);
  }
  const seed = createSeedStore();
  saveStore(seed);
  return seed;
}

function saveStore(data) {
  try { fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2)); } catch (err) { console.error("store.json write error:", err.message); }
}

let store = loadStore();

function sanitizeProductForPublic(p) {
  return {
    id: p.id, rank: p.rank, isTop10: p.isTop10, name: p.name, tagline: p.tagline,
    category: p.category, recipients: p.recipients, retailPrice: p.retailPrice,
    rating: p.rating, reviewCount: p.reviewCount, badge: p.badge, imageKey: p.imageKey
  };
}

function filterProducts(products, filter) {
  let list = [...products];
  if (filter.recipient && filter.recipient !== "All") list = list.filter(p => p.recipients.includes(filter.recipient));
  if (filter.category && filter.category !== "All") list = list.filter(p => p.category === filter.category);
  if (filter.maxPrice) list = list.filter(p => p.retailPrice <= filter.maxPrice);
  if (filter.priceTier === "over150") list = list.filter(p => p.retailPrice > 150);
  return list.sort((a, b) => a.rank - b.rank);
}

async function getPayPalAccessToken() {
  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString("base64");
  const res = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials"
  });
  if (!res.ok) throw new Error(`PayPal auth failed (${res.status})`);
  const data = await res.json();
  return data.access_token;
}

async function sendEmail({ to, subject, html }) {
  if (!RESEND_API_KEY || RESEND_API_KEY.includes("replace_me")) return { sent: false, mode: "logged_only" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: RESEND_FROM_EMAIL, to, subject, html })
    });
    return { sent: res.ok, status: res.status };
  } catch (err) { return { sent: false, error: err.message }; }
}

async function notifyBlindShipPartner(order) {
  if (!BLIND_SHIP_WEBHOOK_URL) return { dispatched: false, mode: "manual_queue" };
  try {
    const res = await fetch(BLIND_SHIP_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "blind_ship.order_ready", blankBoxRequired: true, suppressSupplierInvoice: true, order })
    });
    return { dispatched: res.ok, status: res.status };
  } catch (err) { return { dispatched: false, error: err.message }; }
}

// =============================================================================
// 2. PUBLIC STOREFRONT & PAYPAL CHECKOUT API (STRICT WHITE-LABEL)
// =============================================================================
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "uncle-sams-top-holiday-list",
    paymentProvider: "paypal",
    paypalConfigured: PAYPAL_ENABLED,
    paypalEnv: PAYPAL_ENV,
    productCount: store.products.length,
    seoPageCount: store.seoPages.length
  });
});

app.get("/api/catalog", (_req, res) => {
  res.json({
    paypalEnabled: PAYPAL_ENABLED,
    products: store.products.map(sanitizeProductForPublic),
    seoPages: store.seoPages
  });
});

app.post("/api/leads", async (req, res) => {
  const email = String((req.body && req.body.email) || "").trim();
  const interest = String((req.body && req.body.interest) || "Top 100 Holiday Page").trim();
  if (!email || !email.includes("@")) return res.status(400).json({ error: "Valid email required" });
  const lead = { email, interest, code: "HOLIDAY15", date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), status: "Welcome Sent" };
  store.subscribers.unshift(lead);
  saveStore(store);
  await sendEmail({ to: email, subject: "Your 15% Off Holiday Pass is inside (HOLIDAY15)", html: `<p>Welcome to <strong>Uncle Sam's Top Holiday List</strong>.</p><p>Use code <strong>HOLIDAY15</strong> at checkout for 15% off your order.</p>` });
  res.json({ ok: true, code: "HOLIDAY15", lead });
});

app.post("/api/abandoned-carts", async (req, res) => {
  const email = String((req.body && req.body.email) || "").trim();
  const cart = Array.isArray(req.body && req.body.cart) ? req.body.cart : [];
  if (!email || !email.includes("@") || cart.length === 0) return res.status(400).json({ error: "Valid email and cart required" });
  const items = cart.map(c => {
    const p = store.products.find(x => x.id === Number(c.id));
    return p ? { id: p.id, name: p.name, qty: Number(c.qty || 1), retail: p.retailPrice, cost: p.sourceCost, partner: p.blindShipPartner } : null;
  }).filter(Boolean);
  const cartValue = items.reduce((s, it) => s + it.retail * it.qty, 0);
  const totalCost = items.reduce((s, it) => s + it.cost * it.qty, 0);
  const entry = { id: "AB-" + Math.floor(910 + Math.random() * 89), email, date: "Just now", items, cartValue, estProfit: Math.max(0, cartValue - totalCost), step: "Step 1 Queued (1hr Reminder)", recovered: false };
  store.abandonedCarts.unshift(entry);
  saveStore(store);
  res.json({ ok: true, id: entry.id });
});

app.post("/api/paypal/create-order", async (req, res) => {
  const { cart = [], giftWrap = false, promoCode = null, customerName = "", customerEmail = "", shippingAddress = "", sourceChannel = "Top 100 Holiday Page" } = req.body || {};
  if (!Array.isArray(cart) || cart.length === 0) return res.status(400).json({ error: "Cart is empty" });

  const resolved = cart.map(c => {
    const p = store.products.find(x => x.id === Number(c.id));
    return p ? { product: p, qty: Math.max(1, Number(c.qty || 1)) } : null;
  }).filter(Boolean);
  if (resolved.length === 0) return res.status(400).json({ error: "No valid items in cart" });

  const subtotal = +(resolved.reduce((s, r) => s + r.product.retailPrice * r.qty, 0)).toFixed(2);
  let discountRate = 0;
  if (promoCode === "HOLIDAY15" || promoCode === "NICE15") discountRate = 0.15;
  else if (promoCode === "COMEBACK10" || promoCode === "NAUGHTY10") discountRate = 0.10;
  const discount = +(subtotal * discountRate).toFixed(2);
  const wrapFee = giftWrap ? 6.00 : 0;
  const shipping = (subtotal - discount) >= 75 ? 0 : 7.95;
  const total = Math.max(0.5, +(subtotal - discount + wrapFee + shipping).toFixed(2));
  const totalCost = +(resolved.reduce((s, r) => s + r.product.sourceCost * r.qty, 0)).toFixed(2);

  // LIVE PAYPAL CHECKOUT MODE
  if (PAYPAL_ENABLED) {
    try {
      const token = await getPayPalAccessToken();
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "https";
      const baseUrl = process.env.SITE_URL ? SITE_URL : `${proto}://${req.get("host")}`;

      const ppRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [{
            description: `Uncle Sam's Top Holiday List (${resolved.length} item${resolved.length > 1 ? "s" : ""})`,
            amount: { currency_code: "USD", value: total.toFixed(2) }
          }],
          application_context: {
            brand_name: "Uncle Sam's Top Holiday List",
            landing_page: "BILLING",
            user_action: "PAY_NOW",
            shipping_preference: "GET_FROM_FILE",
            return_url: `${baseUrl}/api/paypal/capture-return`,
            cancel_url: `${baseUrl}/?checkout=cancelled`
          }
        })
      });
      const ppData = await ppRes.json();
      const approveLink = (ppData.links || []).find(l => l.rel === "approve");
      if (!ppRes.ok || !approveLink) {
        console.error("PayPal create-order error:", ppData);
        return res.status(500).json({ error: "Could not initialize PayPal Checkout" });
      }

      pendingPayPalOrders.set(ppData.id, {
        items: resolved.map(r => ({ id: r.product.id, name: r.product.name, qty: r.qty, retail: r.product.retailPrice, cost: r.product.sourceCost, partner: r.product.blindShipPartner })),
        subtotal, discount, giftWrap, total, totalCost, sourceChannel
      });

      return res.json({ mode: "paypal", paypalOrderId: ppData.id, approveUrl: approveLink.href });
    } catch (err) {
      console.error("PayPal error:", err.message);
      return res.status(500).json({ error: "PayPal Checkout error: " + err.message });
    }
  }

  // BUILT-IN TEST CHECKOUT MODE (before PAYPAL_CLIENT_ID & PAYPAL_CLIENT_SECRET are set in Render)
  const orderId = "SAM-2026-" + Math.floor(8500 + Math.random() * 1400);
  const netProfit = Math.max(0, +(total - totalCost - (giftWrap ? 2 : 0)).toFixed(2));
  const order = {
    orderId, date: "Just now", customerName: customerName || "Holiday Shopper",
    customerEmail: customerEmail || "guest@example.com", shippingCity: shippingAddress || "US Shipping Address",
    items: resolved.map(r => ({ id: r.product.id, name: r.product.name, qty: r.qty, retail: r.product.retailPrice, cost: r.product.sourceCost, partner: r.product.blindShipPartner })),
    subtotal, discount, giftWrap, total, totalCost, netProfit, status: "Queued for Blind-Ship", sourceChannel
  };
  store.orders.unshift(order);
  saveStore(store);
  return res.json({ mode: "demo", orderId, total });
});

app.get("/api/paypal/capture-return", async (req, res) => {
  const ppOrderId = String(req.query.token || "");
  if (!PAYPAL_ENABLED || !ppOrderId) return res.redirect("/?checkout=cancelled");

  try {
    const token = await getPayPalAccessToken();
    const capRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(ppOrderId)}/capture`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
    });
    const capData = await capRes.json();
    if (!capRes.ok) {
      console.error("PayPal capture failed:", capData);
      return res.redirect("/?checkout=cancelled");
    }

    const pending = pendingPayPalOrders.get(ppOrderId) || { items: [], subtotal: 0, discount: 0, giftWrap: false, total: 0, totalCost: 0, sourceChannel: "PayPal Checkout" };
    pendingPayPalOrders.delete(ppOrderId);

    const payer = capData.payer || {};
    const pu = (capData.purchase_units && capData.purchase_units[0]) || {};
    const shipAddr = (pu.shipping && pu.shipping.address) || {};
    const captureAmt = pu.payments && pu.payments.captures && pu.payments.captures[0] ? Number(pu.payments.captures[0].amount.value) : pending.total;
    const orderId = "SAM-2026-" + Math.floor(8500 + Math.random() * 1400);

    const order = {
      orderId,
      paypalOrderId: ppOrderId,
      date: new Date().toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }),
      customerName: ((payer.name && `${payer.name.given_name || ""} ${payer.name.surname || ""}`.trim()) || "PayPal Shopper"),
      customerEmail: payer.email_address || "",
      shippingCity: [shipAddr.address_line_1, shipAddr.admin_area_2, shipAddr.admin_area_1, shipAddr.postal_code].filter(Boolean).join(", ") || "Verified PayPal Address",
      items: pending.items,
      subtotal: pending.subtotal || captureAmt,
      discount: pending.discount || 0,
      giftWrap: pending.giftWrap,
      total: captureAmt,
      totalCost: pending.totalCost,
      netProfit: Math.max(0, +(captureAmt - pending.totalCost - (pending.giftWrap ? 2 : 0)).toFixed(2)),
      status: "Queued for Blind-Ship",
      sourceChannel: "PayPal Live Checkout"
    };

    store.orders.unshift(order);
    saveStore(store);
    await notifyBlindShipPartner(order);
    return res.redirect(`/?checkout=success&orderId=${encodeURIComponent(orderId)}`);
  } catch (err) {
    console.error("PayPal capture-return error:", err.message);
    return res.redirect("/?checkout=cancelled");
  }
});

// =============================================================================
// 3. PRIVATE OWNER OPERATIONS API (PIN-GATED)
// =============================================================================
function requireOwnerPin(req, res, next) {
  if (String(req.headers["x-owner-pin"] || "") !== OWNER_PIN) return res.status(401).json({ error: "Invalid Owner PIN" });
  next();
}

app.get("/api/owner/overview", requireOwnerPin, (_req, res) => {
  res.json({
    paypalConfigured: PAYPAL_ENABLED,
    paypalEnv: PAYPAL_ENV,
    products: store.products,
    seoPages: store.seoPages,
    orders: store.orders,
    subscribers: store.subscribers,
    abandonedCarts: store.abandonedCarts
  });
});

app.patch("/api/owner/products/:id", requireOwnerPin, (req, res) => {
  const p = store.products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).json({ error: "Product not found" });
  const price = Number(req.body && req.body.retailPrice);
  if (!price || price <= 0) return res.status(400).json({ error: "Invalid retailPrice" });
  p.retailPrice = +price.toFixed(2);
  saveStore(store);
  res.json({ ok: true, product: p });
});

app.post("/api/owner/orders/:orderId/dispatch", requireOwnerPin, async (req, res) => {
  const order = store.orders.find(o => o.orderId === req.params.orderId);
  if (!order) return res.status(404).json({ error: "Order not found" });
  order.status = "Dispatched (Blank Box)";
  saveStore(store);
  const webhookResult = await notifyBlindShipPartner(order);
  res.json({ ok: true, order, webhookResult });
});

app.post("/api/owner/seo-pages", requireOwnerPin, (req, res) => {
  const { title, slug, metaTitle, metaDesc, keyword, intro, filter, faqs } = req.body || {};
  if (!title || !slug) return res.status(400).json({ error: "title and slug required" });
  const page = {
    id: "seo-" + Date.now(),
    slug: slug.startsWith("/guides/") ? slug : "/guides/" + slug.replace(/^\/+/, ""),
    title, metaTitle: metaTitle || `${title} | Uncle Sam's Top Holiday List`,
    metaDesc: metaDesc || intro || title, keyword: keyword || title.toLowerCase(),
    intro: intro || "", filter: filter || { recipient: "All", category: "All", maxPrice: 999 },
    faqs: Array.isArray(faqs) ? faqs : []
  };
  store.seoPages.unshift(page);
  saveStore(store);
  res.json({ ok: true, page });
});

// =============================================================================
// 4. PROGRAMMATIC SEO ROUTES, ROBOTS.TXT & SITEMAP.XML
// =============================================================================
app.get("/robots.txt", (_req, res) => {
  res.type("text/plain").send(`User-agent: *\nAllow: /\nDisallow: /api/owner/\nSitemap: ${SITE_URL}/sitemap.xml\n`);
});

app.get("/sitemap.xml", (_req, res) => {
  const urls = [`${SITE_URL}/`, ...store.seoPages.map(p => `${SITE_URL}${p.slug}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc><changefreq>daily</changefreq><priority>0.9</priority></url>`).join("\n")}\n</urlset>`;
  res.type("application/xml").send(xml);
});

function renderStorefrontHtml(seoPage = null) {
  let html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const title = seoPage ? seoPage.metaTitle : "Uncle Sam's Top Holiday List — Top 100 Holiday Gifts of 2026";
  const desc = seoPage ? seoPage.metaDesc : "Have you been naughty or nice? Shop Uncle Sam's Top 100 Holiday Gifts of 2026 for friends, family, adults, kids, and teens.";
  const canonical = seoPage ? `${SITE_URL}${seoPage.slug}` : `${SITE_URL}/`;
  const matched = seoPage ? filterProducts(store.products, seoPage.filter).slice(0, 20) : store.products.slice(0, 20);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "ItemList",
    name: seoPage ? seoPage.title : "Uncle Sam's Top 100 Holiday Gifts of 2026",
    description: desc, url: canonical, numberOfItems: matched.length,
    itemListElement: matched.map((p, idx) => ({
      "@type": "ListItem", position: idx + 1,
      item: { "@type": "Product", name: p.name, description: p.tagline, offers: { "@type": "Offer", priceCurrency: "USD", price: p.retailPrice.toFixed(2), availability: "https://schema.org/InStock" } }
    }))
  };
  const seoHead = `\n  <title>${title.replace(/</g, "&lt;")}</title>\n  <meta name="description" content="${desc.replace(/"/g, "&quot;")}" />\n  <link rel="canonical" href="${canonical}" />\n  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  html = html.replace(/<title>[\s\S]*?<\/title>/, seoHead);
  if (seoPage) html = html.replace("</body>", `<script>window.__INITIAL_SEO_ID__ = ${JSON.stringify(seoPage.id)};</script></body>`);
  return html;
}

app.get("/guides/:slug", (req, res) => {
  const page = store.seoPages.find(p => p.slug === `/guides/${req.params.slug}`);
  res.type("html").send(renderStorefrontHtml(page || null));
});

app.get("/", (_req, res) => { res.type("html").send(renderStorefrontHtml(null)); });

app.listen(PORT, () => {
  console.log(`Uncle Sam's Top Holiday List running on http://localhost:${PORT} (PayPal: ${PAYPAL_ENABLED ? PAYPAL_ENV.toUpperCase() : "TEST/DEMO"})`);
});
