/**
 * Talout Ecolodge - Digital Restaurant Menu App
 * Full Data & Application Script (WhatsApp Order Integration & Official Logo)
 */

const MENU_DATA = {
  chef_special: [
    {
      id: "cs-1",
      name_en: "Tangia Marrakchia",
      name_fr: "Tangia Marrakchia Traditionnelle",
      name_ar: "طنجية مراكشية أصيلة",
      desc_en: "Slow-cooked beef in a clay urn with garlic, cumin, and organic preserved lemon",
      desc_fr: "Bœuf mijoté longuement en amphore de terre avec ail, cumin et citron confit",
      desc_ar: "لحم بقر مطبوخ فخارياً على الجمر الهادئ مع الثوم والكمون والليمون المخلل",
      price: 180,
      rating: 5.0,
      local: true,
      spice: 1,
      isChefSpecial: true,
      image: "assets/images/tangia_marrakchia.png",
      tags: ["chef", "local", "signature", "gluten-free-option"]
    }
  ],
  breakfast: [
    {
      id: "bf-1",
      name_en: "Msemen with Honey & Amlou",
      name_fr: "Msemen au Miel et Amlou",
      name_ar: "مسمن مغربي بالعسل والأملو",
      desc_en: "Layered artisanal flatbread served with wild mountain honey and organic argan-almond amlou spread",
      desc_fr: "Feuilleté artisanal servi avec miel sauvage des montagnes et amlou à l'huile d'argan",
      desc_ar: "فطائر مسمن تقليدية تقدم مع عسل الجبال الطبيعي وزبدة الأملو بالأركان واللوز",
      price: 40,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/msemen_amlou.png",
      tags: ["local", "vegetarian"]
    },
    {
      id: "bf-2",
      name_en: "Baghrir with Butter & Honey",
      name_fr: "Baghrir au Beurre et Miel",
      name_ar: "بغرير مغربي بالزبدة والعسل",
      desc_en: "Traditional 1000-hole honeycomb semolina pancakes drizzled with warm farm butter & blossom honey",
      desc_fr: "Crêpes mille trous à la semoule avec beurre fermier fondu et miel de fleur d'oranger",
      desc_ar: "قطايف بغرير هشة محضرة بالسميد تقدم دافئة مع زبدة البلدية وعسل الزهر",
      price: 35,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/msemen_amlou.png",
      tags: ["local", "vegetarian"]
    },
    {
      id: "bf-3",
      name_en: "Moroccan Bread with Olive Oil & Argan Oil",
      name_fr: "Pain Marocain, Huile d'Olive et Huile d'Argan",
      name_ar: "خبز تقليدي مع زيت الزيتون وزيت الأركان",
      desc_en: "Freshly baked stone-oven Berber bread served with extra virgin olive oil & pure organic argan oil",
      desc_fr: "Pain de campagne cuit au four en terre, servi avec huile d'olive et huile d’argan pure bio",
      desc_ar: "خبز الفرن المغربي الدافئ يرافق أجود أنواع زيت الزيتون وزيت الأركان البكر الممتاز",
      price: 30,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/hotel_pool_bg.jpg",
      tags: ["local", "vegan"]
    },
    {
      id: "bf-4",
      name_en: "Fresh Orange Juice",
      name_fr: "Jus d'Orange Frais Pressé",
      name_ar: "عصير برتقال طازج",
      desc_en: "Squeezed to order from sun-ripened Souss valley sweet oranges",
      desc_fr: "Pressé à la minute avec des oranges fraîches et sucrées de la vallée du Souss",
      desc_ar: "برتقال طبيعي معصور فور الطلب من مزارع وادي سوس المعطاءة",
      price: 25,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/hotel_pool_bg.jpg",
      tags: ["local", "vegan", "raw"]
    },
    {
      id: "bf-5",
      name_en: "Moroccan Mint Tea",
      name_fr: "Thé à la Menthe Marocain",
      name_ar: "أتاي مغربي بالنعناع الطازج",
      desc_en: "Ceremonial green tea infused with freshly picked ecolodge garden spearmint",
      desc_fr: "Thé vert traditionnel infusé à la menthe fraîche cueille dans notre potager bio",
      desc_ar: "شاي أخضر أصيل منشور بنعناع حديقة الإكولودج الطازج وعبير الزهر",
      price: 20,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/moroccan_mint_tea.png",
      tags: ["local", "vegan"]
    },
    {
      id: "bf-6",
      name_en: "Eggs with Khlii (Spiced Preserved Beef)",
      name_fr: "Œufs au Khlii (Bœuf Séché Épicé)",
      name_ar: "بيض بالخليع المغربي التقليدي",
      desc_en: "Free-range eggs sunnyside poached in clay skillet with aromatic spiced sun-cured beef",
      desc_fr: "Œufs de ferme cuits dans un plat en terre cuite avec bœuf séché artisanalement",
      desc_ar: "بيض بلدي مقلي في المقلاة الفخارية مع قطع الخليع المعتق والأعشاب المنسمة",
      price: 45,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/lamb_tagine_prunes.jpg",
      tags: ["local", "traditional"]
    }
  ],
  lunch: [
    {
      id: "lu-1",
      name_en: "Sfa — Sweet Cinnamon & Almond Couscous",
      name_fr: "Seffa Sucrée aux Amandes et Cannelle",
      name_ar: "السفة المغربية الحلوة بالقرفة واللوز",
      desc_en: "Steamed fine semolina couscous dusted with Ceylon cinnamon, icing sugar, raisins, and toasted almonds",
      desc_fr: "Couscous fin à la vapeur saupoudré de cannelle de Ceylan, sucre glace, raisins et amandes",
      desc_ar: "كسكس مغربي ناعم بالبخار معطر بالقرفة والسكر الناعم والزبيب واللوز المحمص",
      price: 70,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["local", "vegetarian"]
    },
    {
      id: "lu-2",
      name_en: "Lham bel Barkoukh (Lamb & Prunes)",
      name_fr: "Lham bel Barkoukh (Tajine d'Agneau aux Pruneaux)",
      name_ar: "طاجين اللحم بالمشمش والبرقوق واللوز",
      desc_en: "Tender local lamb tagine braised with caramelized prunes, toasted almonds, and honey-cinnamon glaze",
      desc_fr: "Agneau fondant caramélisé aux pruneaux, amandes grillées et réduction miel-cannelle",
      desc_ar: "لحم ضأن طري مطبوخ ببطء مع البرقوق المعسل واللوز المحمص وقطرات العسل",
      price: 140,
      rating: 5.0,
      local: true,
      spice: 1,
      image: "assets/images/lamb_tagine_prunes.jpg",
      tags: ["local", "signature"]
    },
    {
      id: "lu-3",
      name_en: "Chicken Bastilla",
      name_fr: "Pastilla au Poulet",
      name_ar: "بسطيلة بالدجاج واللوز",
      desc_en: "Crispy hand-stretched warqa pastry filled with spiced shredded chicken, saffron, and crushed almonds",
      desc_fr: "Feuilleté croustillant garni de poulet effiloché au safran, amandes et cannelle",
      desc_ar: "رقائق الورقة المقرمشة المحشوة بدجاج الزعفران المعطر واللوز المحمص والقرفة",
      price: 110,
      rating: 4.9,
      local: true,
      spice: 1,
      image: "assets/images/moroccan_salads.jpg",
      tags: ["local", "signature"]
    },
    {
      id: "lu-4",
      name_en: "Seffa Medfouna",
      name_fr: "Seffa Medfouna (Vermicelle au Poulet)",
      name_ar: "السفة المدفونة بالدجاج",
      desc_en: "Delicate steamed vermicelli burying succulent spiced chicken, toasted almonds, and cinnamon",
      desc_fr: "Dôme de vermicelles à la vapeur cachant un poulet mijoté aux épices et amandes",
      desc_ar: "شعرية مطبوخة على البخار تخفي بداخليها قطع الدجاج المحمر مع اللوز والزعفران",
      price: 65,
      rating: 4.7,
      local: true,
      spice: 1,
      image: "assets/images/chicken_tagine.jpg",
      tags: ["local"]
    },
    {
      id: "lu-5",
      name_en: "Tagine Kefta with Poached Eggs",
      name_fr: "Tajine Kefta aux Œufs Pochés",
      name_ar: "طاجين الكفتة بالطماطم والبيض",
      desc_en: "Spiced beef meatballs simmered in fresh garlic tomato sauce topped with farm poached eggs",
      desc_fr: "Boulettes de bœuf haché mijotées dans une sauce tomate aromatisée aux œufs coulant",
      desc_ar: "كريات كفتة اللحم المعطرة بالكمون والكزبرة في صلصة الطماطم مع البيض البلدي",
      price: 90,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/lamb_tagine_prunes.jpg",
      tags: ["local"]
    },
    {
      id: "lu-6",
      name_en: "Mechoui — Slow Roasted Lamb",
      name_fr: "Méchoui d'Agneau au Cumin",
      name_ar: "مشوي اللحم البلدي بالكمون",
      desc_en: "Traditional slow-pit roasted whole lamb shoulder seasoned simply with coarse sea salt & wild cumin",
      desc_fr: "Épaule d’agneau rôtie lentement au four à bois, servie avec sel marin et cumin sauvage",
      desc_ar: "كتف غنم محمر ببطء على الحطب الأصيل يرافق الملح البحري والكمون البلدي",
      price: 160,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/lamb_tagine_prunes.jpg",
      tags: ["local", "chef-favorite"]
    },
    {
      id: "lu-7",
      name_en: "Rfissa Bel Djaj",
      name_fr: "Rfissa au Poulet et Lentilles",
      name_ar: "الرفيسة المغربية بالدجاج والعدس",
      desc_en: "Shredded msemen pastry soaked in aromatic saffron chicken broth with lentils, onions, and fenugreek",
      desc_fr: "Feuilleté de msemen imbibé d'un bouillon de poulet au safran, lentilles et fenugrec",
      desc_ar: "رقائق المسمن المفتت المسقية بمرق الدجاج المعطر بالرأس الحانوت والحلبة والعدس",
      price: 100,
      rating: 4.9,
      local: true,
      spice: 2,
      image: "assets/images/chicken_tagine.jpg",
      tags: ["local", "traditional"]
    },
    {
      id: "lu-8",
      name_en: "Harira Traditional Soup",
      name_fr: "Harira Marocaine Traditionnelle",
      name_ar: "الحريرة المغربية الاصيلة",
      desc_en: "Rich tomato, chickpea, lentil and fresh herb soup served with sweet dates and fresh lemon",
      desc_fr: "Soupe veloutée aux tomates, pois chiches, lentilles et herbes fraîches avec dattes",
      desc_ar: "شوربة الحريرة الغنية بالحمص والعدس والكرفس والكزبرة تقدم مع التمر والليمون",
      price: 30,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/moroccan_salads.jpg",
      tags: ["local", "vegetarian-option"]
    },
    {
      id: "lu-9",
      name_en: "Tagine Djaj Zitoune",
      name_fr: "Tajine de Poulet aux Olives et Citron Confit",
      name_ar: "طاجين الدجاج بالزيتون والليمون المخلل",
      desc_en: "Free-range chicken simmered with cracked red olives, preserved lemon skin, and ginger reduction",
      desc_fr: "Poulet fermier mijoté aux olives vertes cassées, écorce de citron confit et gingembre",
      desc_ar: "دجاج بلدي معطر بالزعفران والزنجبيل ومطبوخ مع الزيتون الأحمر والليمون المعسل",
      price: 95,
      rating: 4.9,
      local: true,
      spice: 1,
      image: "assets/images/chicken_tagine.jpg",
      tags: ["local", "signature"]
    },
    {
      id: "lu-10",
      name_en: "Couscous Tfaya",
      name_fr: "Couscous Tfaya (Oignons Caramélisés)",
      name_ar: "كسكس التفاية بالبصل المعسل والزبيب",
      desc_en: "Hand-rolled semolina topped with tender meat, caramelized sweet onion marmalade, and raisins",
      desc_fr: "Couscous roulé à la main surmonté d'une compotée d'oignons caramélisés et raisins secs",
      desc_ar: "حبيبات الكسكس الفاخرة تعلوها التفاية المعسلة بالبصل والزبيب وقطع اللحم الطري",
      price: 80,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["local"]
    },
    {
      id: "lu-11",
      name_en: "Pastilla au Poisson (Seafood)",
      name_fr: "Pastilla aux Fruits de Mer",
      name_ar: "بسطيلة سمك وفواكه البحر",
      desc_en: "Flaky warqa pie stuffed with fresh Atlantic fish, calamari, shrimp, rice vermicelli, and chermoula",
      desc_fr: "Feuilleté croustant aux poissons frais de l'Atlantique, crevettes, calamars et vermicelles",
      desc_ar: "بسطيلة البحر المقرمشة المحشوة بأجود أنواع السمك والفواكه البحرية بالشرمولة",
      price: 120,
      rating: 4.9,
      local: false,
      spice: 1,
      image: "assets/images/moroccan_salads.jpg",
      tags: ["seafood"]
    },
    {
      id: "lu-12",
      name_en: "Tangia Marrakchia",
      name_fr: "Tangia Marrakchia au Bœuf",
      name_ar: "طنجية مراكشية باللحم",
      desc_en: "Slow-cooked beef heel in terracotta amphora with smen butter, garlic, cumin, and preserved lemon",
      desc_fr: "Paleron de bœuf confit en jarre de terre avec beurre smen, ail, cumin et citron",
      desc_ar: "طنجية اللحم المراكشية بالفرناتشي مع السمن البلدي والثوم والكمون والليمون",
      price: 180,
      rating: 5.0,
      local: true,
      spice: 1,
      image: "assets/images/tangia_marrakchia.png",
      tags: ["local", "chef-pick"]
    },
    {
      id: "lu-13",
      name_en: "Zaalouk Eggplant Salad",
      name_fr: "Zaalouk d'Aubergines aux Épices",
      name_ar: "زعلوك الباذنجان والطماطم",
      desc_en: "Smoky roasted eggplant puree cooked with vine tomatoes, garlic, paprika, and extra virgin olive oil",
      desc_fr: "Purée d'aubergines grillées mijotée aux tomates fraiches, ail, paprika et huile d'olive",
      desc_ar: "سلاطة الزعلوك الدافئة بالباذنجان المشوي والطماطم المتبلة بزيت الزيتون والكمون",
      price: 35,
      rating: 4.7,
      local: true,
      spice: 1,
      image: "assets/images/moroccan_salads.jpg",
      tags: ["local", "vegan"]
    },
    {
      id: "lu-14",
      name_en: "Batbout Farci (Stuffed Pocket Bread)",
      name_fr: "Batbout Farci au Bœuf Épicé",
      name_ar: "بطبوط مغربي محشو باللحم المفروم",
      desc_en: "Puffy skillet breads filled with spiced minced beef, charred peppers, and fresh herbs",
      desc_fr: "Petits pains moelleux poêlés garnis de bœuf haché épicé, poivrons et herbes",
      desc_ar: "خبيزات البطبوط الهشة المحشوة بالكفتة المتبلة والفلفل المشوي والكزبرة",
      price: 50,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/msemen_amlou.png",
      tags: ["local"]
    },
    {
      id: "lu-15",
      name_en: "Tagine Lham Khoudra (Beef & Vegetables)",
      name_fr: "Tajine de Bœuf aux Légumes de Saison",
      name_ar: "طاجين اللحم بالخضار الموسمية",
      desc_en: "Braised beef cooked with organic garden zucchini, carrots, potatoes, and sweet green peas",
      desc_fr: "Bœuf mijoté aux courgettes bio du jardin, carottes, pommes de terre et petits pois",
      desc_ar: "طاجين اللحم البقري الطري مع خضار الحديقة الموسمية والكزبرة والزعفران",
      price: 110,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["local"]
    },
    {
      id: "lu-16",
      name_en: "Briouates Mix (Meat & Cheese Triangle)",
      name_fr: "Briouates Croustillantes (Viande & Fromage)",
      name_ar: "بريوات مقرمشة بالكفتة والجبن البلدي",
      desc_en: "Golden crispy filo triangles stuffed with seasoned minced meat and fresh goat cheese",
      desc_fr: "Triangles feuilletés dorés farcis à la viande hachée assaisonnée et fromage frais",
      desc_ar: "رقائق البريوات الذهبية المحشوة باللحم المفروم المتبل وجبن المعز البلدي",
      price: 45,
      rating: 4.7,
      local: true,
      spice: 1,
      image: "assets/images/moroccan_salads.jpg",
      tags: ["local"]
    },
    {
      id: "lu-17",
      name_en: "Chtitha (Spicy Tomato Fish Stew)",
      name_fr: "Chtitha de Poisson à la Tomate Pimentée",
      name_ar: "شتيثة السمك بالطماطم والفلفل الحار",
      desc_en: "White Atlantic fish fillet simmered in garlic tomato ragout with chili pepper oil and coriander",
      desc_fr: "Filet de poisson blanc mijoté dans une sauce tomate relevée à l'ail et piment",
      desc_ar: "فيلي السمك الأبيض المطبوخ في صلصة الطماطم الحارة مع الثوم والزيتون والفلفل",
      price: 100,
      rating: 4.6,
      local: false,
      spice: 3,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["spicy", "seafood"]
    },
    {
      id: "lu-18",
      name_en: "Tagine Bel Loubia (White Bean & Lamb)",
      name_fr: "Tajine d'Agneau aux Haricots Blancs",
      name_ar: "طاجين اللحم باللوبياء البيضاء",
      desc_en: "Creamy white haricot beans stewed in savory tomato garlic stock with tender lamb chunks",
      desc_fr: "Haricots blancs fondants mijotés au bouillon de tomate et ail avec morceaux d'agneau",
      desc_ar: "اللوبياء البيضاء المطبوخة ببطء في مرق الطماطم والثوم مع قطع اللحم العطري",
      price: 90,
      rating: 4.7,
      local: true,
      spice: 1,
      image: "assets/images/lamb_tagine_prunes.jpg",
      tags: ["local"]
    },
    {
      id: "lu-19",
      name_en: "Msemen Farci (Stuffed Flatbread)",
      name_fr: "Msemen Farci à la Viande et Fromage",
      name_ar: "مسمن محشو باللحم والجبن",
      desc_en: "Folded rustic flatbread baked with spiced onion, bell peppers, minced beef, and melted cheese",
      desc_fr: "Feuilleté marocain cuit avec farce poivrons, oignons, viande hachée et fromage",
      desc_ar: "فطائر مسمن مربعة محشوة بالشحمة والمعجنات واللحم المفروم والجبن الذائب",
      price: 40,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/msemen_amlou.png",
      tags: ["local"]
    },
    {
      id: "lu-20",
      name_en: "Couscous Bidaoui (7 Vegetables)",
      name_fr: "Couscous Bidaoui aux 7 Légumes",
      name_ar: "الكسكس البيضاوي بسبع خضار",
      desc_en: "Casablanca-style steamer couscous laden with pumpkin, turnip, cabbage, zucchini, carrot, chickpea, tomato",
      desc_fr: "Couscous traditionnel aux sept légumes: potiron, navet, chou, courgette, carotte, pois chiches",
      desc_ar: "كسكس سبع خضار الأصيل: القرع الأحمر، اللفت، الجزر، الحمص، الكوسة، والكرنب",
      price: 85,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["local", "vegetarian-option"]
    }
  ],
  dinner: [
    {
      id: "dn-1",
      name_en: "Grilled Lamb Chops with Saffron Rice",
      name_fr: "Côtelettes d'Agneau Grillées au Cumin & Riz au Safran",
      name_ar: "أضلع الغنم المشوية بالكمون وأرز الزعفران",
      desc_en: "Wood-fire charcoal grilled lamb chops infused with wild thyme served alongside steamed saffron rice",
      desc_fr: "Côtelettes d'agneau grillées au feu de bois aromatisées au thym, riz basmati au safran",
      desc_ar: "شرائح أضلع الخروف المشوية على الجمر والزعتر البري تقدم مع أرز الزعفران الفاخر",
      price: 170,
      rating: 5.0,
      local: true,
      spice: 1,
      image: "assets/images/lamb_tagine_prunes.jpg",
      tags: ["local", "grill", "signature"]
    },
    {
      id: "dn-2",
      name_en: "Seafood Pastilla Luxury",
      name_fr: "Pastilla Royale aux Fruits de Mer",
      name_ar: "بسطيلة فاخرة بفواكه البحر",
      desc_en: "Golden hand-folded pastry stuffed with wild king prawns, squid, sea bass, and aromatic chermoula",
      desc_fr: "Pastilla dorée garnie de crevettes royales, calamars, bar sauvage et vermicelles marinés",
      desc_ar: "بسطيلة ملكية مغلفة بالورقة الذهبية محشوة بروبيان البحر والسمك الملكي للشرمولة",
      price: 130,
      rating: 4.9,
      local: false,
      spice: 1,
      image: "assets/images/moroccan_salads.jpg",
      tags: ["seafood", "signature"]
    },
    {
      id: "dn-3",
      name_en: "Slow-Roasted Duck Tagine with Figs",
      name_fr: "Tajine de Canard Rôti aux Figues Secques",
      name_ar: "طاجين البط المحمر ببطء مع التين واللوز",
      desc_en: "Tender farm duck leg confit cooked with dried Atlas figs, orange blossom glaze, and toasted almonds",
      desc_fr: "Cuisse de canard confite mijotée aux figues de l'Atlas, eau de fleur d'oranger et amandes",
      desc_ar: "فخذ البط المحمر في الطاجين الفخاري مع التين الجاف وعصير الزهر واللوز المحمص",
      price: 150,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/chicken_tagine.jpg",
      tags: ["local", "gourmet"]
    },
    {
      id: "dn-4",
      name_en: "Grilled Sea Bass with Chermoula",
      name_fr: "Loup de Mer Grillé à la Chermoula",
      name_ar: "سمك القاروص المشوي بالشرمولة المغربية",
      desc_en: "Fresh caught sea bass marinated in cilantro garlic lemon marinade, grilled over olive wood embers",
      desc_fr: "Bar frais mariné à la chermoula marocaine grillé sur braises de bois d'olivier",
      desc_ar: "سمك القاروص الطازج المتبل بالشرمولة المغربية والمشوي على جمر خشب الزيتون",
      price: 140,
      rating: 4.8,
      local: false,
      spice: 1,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["seafood", "healthy"]
    },
    {
      id: "dn-5",
      name_en: "Vegetable Couscous Royale",
      name_fr: "Couscous Royal aux Légumes du Potager",
      name_ar: "الكسكس الملكي بالنباتات والأعشاب",
      desc_en: "Organic eco-farm steamed couscous loaded with roasted heirloom vegetables, caramelized onions & chickpeas",
      desc_fr: "Couscous bio du potager servi avec légumes oubliés rôtis, oignons caramélisés et pois chiches",
      desc_ar: "كسكس ناعم فاخر بخضار مزارع الإكولودج العضوية المشوية مع الحمص والتفاية",
      price: 90,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/vegetable_tagine.jpg",
      tags: ["local", "vegan"]
    }
  ],
  drinks: [
    {
      id: "dr-1",
      name_en: "Moroccan Mint Tea",
      name_fr: "Thé à la Menthe Marocain Traditionnel",
      name_ar: "أتاي مغربي بالنعناع والزهر",
      desc_en: "Traditional green tea poured from silver teapot with freshly harvested ecolodge mint leaves",
      desc_fr: "Thé vert à la menthe fraîche du jardin servi dans des verres ciselés traditionnels",
      desc_ar: "الشاي الأخضر الأصيل المنعش بالنعناع الغض وقطرات الزهر المقدرة",
      price: 20,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/moroccan_mint_tea.png",
      tags: ["local", "signature", "vegan"]
    },
    {
      id: "dr-2",
      name_en: "Fresh Orange Juice",
      name_fr: "Jus d'Orange Frais Pressé",
      name_ar: "عصير البرتقال الطازج",
      desc_en: "Sweet 100% natural sun-ripened orange juice pressed daily",
      desc_fr: "Jus d'orange 100% naturel pressé à la demande",
      desc_ar: "عصير برتقال طبيعي معصور طازجاً من الثمار الذهبية",
      price: 25,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/hotel_pool_bg.jpg",
      tags: ["local", "vegan"]
    },
    {
      id: "dr-3",
      name_en: "Avocado Almond Smoothie",
      name_fr: "Smoothie Avocat, Amandes & Miel",
      name_ar: "عصير الأفوكادو باللوز والعسل",
      desc_en: "Rich velvet creamy avocado blended with roasted crushed almonds, orange flower water, and honey",
      desc_fr: "Avocat crémeux mixé avec amandes grillées, eau de fleur d'oranger et miel pur",
      desc_ar: "مشروب الأفوكادو المخملي الممزوج باللوز المحمص وعسل النحل وزهر البرتقال",
      price: 35,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/moroccan_mint_tea.png",
      tags: ["local", "vegetarian"]
    },
    {
      id: "dr-4",
      name_en: "Amlou Milk Drink",
      name_fr: "Boisson au Lait & Amlou d'Argan",
      name_ar: "مشروب الحليب بالأملو وزيت الأركان",
      desc_en: "Chilled fresh farm milk shaken with organic argan oil amlou paste and honey",
      desc_fr: "Lait frais secoué à l'amlou bio (huile d'argan, amandes) et touche de miel",
      desc_ar: "حليب طازج مخفوق مع معجون الأملو المغربي الفاخر والعسل الطبيعي",
      price: 30,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/msemen_amlou.png",
      tags: ["local"]
    },
    {
      id: "dr-5",
      name_en: "Rosewater Lemonade",
      name_fr: "Limonade à l'Eau de Rose et Citron Bio",
      name_ar: "ليموناضة بماء الورد البلدي",
      desc_en: "Sparkling press lemon juice infused with damask rosewater and fresh mint",
      desc_fr: "Citronnade pétillante infusée à l'eau de rose de Kelaat M'Gouna et menthe",
      desc_ar: "عصير الليمون المنعش المعطر بماء ورد قلعة مكونة والنعناع البلدي",
      price: 25,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "vegan"]
    },
    {
      id: "dr-6",
      name_en: "Fresh Mint Lemonade",
      name_fr: "Citronnade Fraîche à la Menthe Bio",
      name_ar: "ليموناضة بالنعناع الأخضر",
      desc_en: "Crushed fresh mint leaves blended with zesty lemon and cane sugar ice slurry",
      desc_fr: "Citron vert et menthe fraîche du jardin frappés à la glace pilée",
      desc_ar: "مزيج الليمون الحامض والنعناع الأخضر المطحون مع الثلج المجهش",
      price: 25,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/moroccan_mint_tea.png",
      tags: ["local", "vegan"]
    },
    {
      id: "dr-7",
      name_en: "Almond Milk (Sharbat Louz)",
      name_fr: "Lait d'Amande Traditionnel (Sharbat Louz)",
      name_ar: "شربات اللوز بالحليب وماء الزهر",
      desc_en: "Traditional sweet almond milk infused with orange blossom and cinnamon sprinkle",
      desc_fr: "Lait d'amande douce parfumé à l'eau de fleur d'oranger et pincée de cannelle",
      desc_ar: "مشروب اللوز الحلو المنعش المعطر بزهر البرتقال ورشة القرفة",
      price: 30,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/msemen_amlou.png",
      tags: ["local"]
    },
    {
      id: "dr-8",
      name_en: "Date & Milk Smoothie",
      name_fr: "Smoothie Dattes Majhoul & Lait Frais",
      name_ar: "عصير التمر المجهول بالحليب",
      desc_en: "Creamy blend of sweet desert Majhoul dates, cold milk, and crushed cardamom",
      desc_fr: "Boisson onctueuse aux dattes Majhoul du désert, lait frais et cardamome",
      desc_ar: "مشروب تمر المجهول الفاخر المخفوق مع الحليب البارد ورشة الهيل",
      price: 30,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/hotel_pool_bg.jpg",
      tags: ["local"]
    },
    {
      id: "dr-9",
      name_en: "Karkade (Hibiscus Iced Tea)",
      name_fr: "Karkadé (Thé Glacé à l'Hibiscus & Orange)",
      name_ar: "مشروب الكركديه المثلج بالبرتقال",
      desc_en: "Ruby crimson dried hibiscus bloom tea served chilled over ice with orange slice",
      desc_fr: "Infusion glacée d'fleurs d'hibiscus bio avec rondelle d'orange et menthe",
      desc_ar: "شاي أوراق الكركديه الحمراء المثلج مع التوت وشريحة البرتقال المنعشة",
      price: 25,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "vegan"]
    },
    {
      id: "dr-10",
      name_en: "Moroccan Spiced Coffee (Nos-Nos)",
      name_fr: "Café Épicé Marocain (Nos-Nos)",
      name_ar: "قهوة معطرة بالإبزار ونصف حليب",
      desc_en: "Espresso brewed with cinnamon, nutmeg & cardamom topped with steamed velvet milk",
      desc_fr: "Café espresso infusé aux épices (cannelle, muscade, cardamome) et lait chaud",
      desc_ar: "قهوة مغربية معطرة بتوابل القرفة والجوزة والهيل تقدم مع نصف حليب رغوي",
      price: 20,
      rating: 4.8,
      local: true,
      spice: 1,
      image: "assets/images/moroccan_mint_tea.png",
      tags: ["local"]
    }
  ],
  desserts: [
    {
      id: "ds-1",
      name_en: "Watermelon & Mint Verrine with Lime Syrup",
      name_fr: "Verrine Pastèque & Menthe au Sirop de Citron Vert",
      name_ar: "كأس الدلاح بالنعناع وسيروب الليمون الحامض",
      desc_en: "Chilled diced sweet watermelon layers with wild mint, lime syrup glaze, and pistachios",
      desc_fr: "Dés pastèque fraîche rafraîchie à la menthe sauvage, sirop de citron vert et pistaches",
      desc_ar: "قطع البطيخ الأحمر الحلو المبردة مع أوراق النعناع وسيروب الليمون الحامض والفيستق",
      price: 40,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "signature", "vegan"]
    },
    {
      id: "ds-2",
      name_en: "Watermelon Granita Glass with Rose Petals",
      name_fr: "Verre Granité Pastèque & Pétales de Rose",
      name_ar: "كأس غرانانيتا الدلاح ببتلات الورد",
      desc_en: "Crisp crushed watermelon granita shaved ice crowned with organic edible rose petals",
      desc_fr: "Granité glacé pastèque pilée surmonté de pétales de rose de Kelaat M'Gouna",
      desc_ar: "ثلج الدلاح المجهش المنعش المتوج ببتلات الورد المعطر وقطرات ماء الزهر",
      price: 40,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "vegan"]
    },
    {
      id: "ds-3",
      name_en: "Watermelon & Basil Sorbet Cup",
      name_fr: "Coupe Sorbet Pastèque & Basilic Bio",
      name_ar: "سوربيه الدلاح بالحبق والريحان",
      desc_en: "Artisanal churned watermelon sorbet infused with garden sweet basil & honey drizzle",
      desc_fr: "Sorbet artisanal pastèque et basilic frais du jardin avec filet de miel",
      desc_ar: "سوربيه الدلاح الطازج المصنوع يدويًا مع الحبق المنعش وعسل السدر",
      price: 45,
      rating: 4.8,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "vegan"]
    },
    {
      id: "ds-4",
      name_en: "Watermelon Chia Pudding Verrine",
      name_fr: "Verrine Pudding Chia & Coulis Pastèque",
      name_ar: "فيرين بودينغ الشيا مع كولي الدلاح",
      desc_en: "Creamy coconut milk chia pudding topped with fresh watermelon coulis and pomegranate seeds",
      desc_fr: "Pudding de chia au lait de coco nappé de coulis pastèque et graines de grenade",
      desc_ar: "بودينغ حبوب الشيا بحليب الكوكو يعلوه كولي البطيخ الطازج وحبات الرمان",
      price: 45,
      rating: 4.9,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "vegan", "healthy"]
    },
    {
      id: "ds-5",
      name_en: "Watermelon & Feta Layered Glass Dessert",
      name_fr: "Dessert Verre Pastèque, Feta & Drizzle au Miel",
      name_ar: "فيرين الدلاح مع جبن الفيتا والعسل",
      desc_en: "Sweet compressed watermelon cubes layered with salty goat feta, mint leaves, and wild honey drizzle",
      desc_fr: "Cubes pastèque sucrée, feta de chèvre fermière, menthe et filet de miel sauvage",
      desc_ar: "مكعبات البطيخ الحلو المنعش مع جبن الفيتا البلدي وأوراق النعناع وقطرات العسل",
      price: 50,
      rating: 5.0,
      local: true,
      spice: 0,
      image: "assets/images/watermelon_verrine.png",
      tags: ["local", "gourmet"]
    }
  ]
};

// Target WhatsApp Number
const WHATSAPP_PHONE_NUMBER = "212754460569";

// Application State
const state = {
  currentCategory: 'breakfast',
  searchQuery: '',
  activeFilter: 'all',
  cart: {}, // { dishId: quantity }
  selectedDish: null
};

// Particle Canvas Animation for Intro Splash
function initIntroParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 45;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 0.8,
      alpha: Math.random() * 0.6 + 0.2,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: (Math.random() - 0.5) * 0.3,
      pulse: Math.random() * 0.02
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y -= p.speedY;
      p.x += p.speedX;
      p.alpha += Math.sin(Date.now() * 0.002) * 0.003;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 167, 98, ${Math.max(0.1, Math.min(0.8, p.alpha))})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = "rgba(212, 120, 56, 0.8)";
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();
}

// Handle Intro Splash 3-Second Timer & Transition
function handleIntroSplash() {
  const splash = document.getElementById('intro-splash');
  const app = document.getElementById('app-main');
  const skipBtn = document.getElementById('skip-intro-btn');

  initIntroParticles();

  function fadeOutSplash() {
    if (!splash.classList.contains('hidden')) {
      splash.style.opacity = '0';
      splash.style.transition = 'opacity 0.8s ease-in-out, visibility 0.8s';
      setTimeout(() => {
        splash.classList.add('hidden');
        splash.style.display = 'none';
        app.classList.remove('blurred-background');
        switchCategory('breakfast');
      }, 800);
    }
  }

  const timer = setTimeout(fadeOutSplash, 3000);

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      clearTimeout(timer);
      fadeOutSplash();
    });
  }
}

// Quantity Cart Management
function getItemQty(dishId) {
  return state.cart[dishId] || 0;
}

function updateItemQty(dishId, change) {
  const current = getItemQty(dishId);
  const newQty = Math.max(0, current + change);
  
  if (newQty === 0) {
    delete state.cart[dishId];
  } else {
    state.cart[dishId] = newQty;
  }

  updateOrderUI();
}

function getCartTotals() {
  let totalCount = 0;
  let totalPrice = 0;
  const items = [];

  const allDishes = Object.values(MENU_DATA).flat();

  Object.entries(state.cart).forEach(([id, qty]) => {
    const dish = allDishes.find(d => d.id === id);
    if (dish && qty > 0) {
      totalCount += qty;
      const lineTotal = dish.price * qty;
      totalPrice += lineTotal;
      items.push({ dish, qty, lineTotal });
    }
  });

  return { totalCount, totalPrice, items };
}

function updateOrderUI() {
  const { totalCount, totalPrice } = getCartTotals();
  
  // Floating WhatsApp Bar
  const floatingBar = document.getElementById('floating-order-bar');
  const cartCountEl = document.getElementById('floating-cart-count');
  const cartTotalEl = document.getElementById('floating-cart-total');
  const headerCountEl = document.getElementById('tasting-count-badge');

  if (cartCountEl) cartCountEl.textContent = totalCount;
  if (cartTotalEl) cartTotalEl.textContent = totalPrice;

  if (headerCountEl) {
    headerCountEl.textContent = totalCount;
    headerCountEl.style.display = totalCount > 0 ? 'inline-flex' : 'none';
  }

  if (floatingBar) {
    if (totalCount > 0) {
      floatingBar.classList.remove('hidden');
    } else {
      floatingBar.classList.add('hidden');
    }
  }

  // Refresh current category menu cards to sync quantity controls
  renderMenu();
}

// WhatsApp Direct Order Handler
function sendWhatsAppOrder() {
  const { totalCount, totalPrice, items } = getCartTotals();

  if (totalCount === 0) {
    alert("Please select at least one item before sending your order.");
    return;
  }

  let message = `*TALOUT ECOLODGE — RESTAURANT ORDER* 🍽️\n`;
  message += `___________________________________\n\n`;

  items.forEach(item => {
    message += `• *${item.qty}x* ${item.dish.name_en}\n`;
    message += `  (${item.dish.name_ar})\n`;
    message += `  *Price:* ${item.lineTotal} MAD (${item.dish.price} MAD/ea)\n\n`;
  });

  message += `___________________________________\n`;
  message += `📊 *Total Selected Items:* ${totalCount}\n`;
  message += `💰 *TOTAL PRICE:* *${totalPrice} MAD*\n\n`;
  message += `📍 *Room / Table Number:* [ Please type your Room or Table # ]\n`;
  message += `💬 *Special Instructions:* `;

  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMsg}`;

  window.open(waUrl, '_blank');
}

// Render Menu Cards
function renderMenu() {
  const container = document.getElementById('menu-grid-container');
  if (!container) return;

  container.innerHTML = '';

  const categoriesToRender = state.currentCategory === 'all' 
    ? Object.keys(MENU_DATA) 
    : [state.currentCategory];

  let totalItemsDisplayed = 0;

  categoriesToRender.forEach(catKey => {
    const items = MENU_DATA[catKey] || [];
    
    const filteredItems = items.filter(item => {
      const query = state.searchQuery.toLowerCase().trim();
      const matchesQuery = !query || 
        item.name_en.toLowerCase().includes(query) ||
        item.name_fr.toLowerCase().includes(query) ||
        item.name_ar.includes(query) ||
        item.desc_en.toLowerCase().includes(query);

      let matchesFilter = true;
      if (state.activeFilter === 'local') matchesFilter = item.local;
      if (state.activeFilter === 'spicy') matchesFilter = item.spice > 0;
      if (state.activeFilter === 'chef') matchesFilter = item.isChefSpecial || item.tags.includes('chef-pick');
      if (state.activeFilter === 'vegan') matchesFilter = item.tags.includes('vegan') || item.tags.includes('vegetarian');

      return matchesQuery && matchesFilter;
    });

    if (filteredItems.length > 0) {
      const sectionHeader = document.createElement('div');
      sectionHeader.className = 'category-section-header';
      sectionHeader.id = `section-${catKey}`;
      
      const categoryTitles = {
        chef_special: { en: "Chef's Special", fr: "Spécialités du Chef", ar: "إبداعات الشيف المميزة" },
        breakfast: { en: "Breakfast", fr: "Petit Déjeuner", ar: "الفطور المغربي" },
        lunch: { en: "Lunch", fr: "Déjeuner", ar: "الغداء" },
        dinner: { en: "Dinner", fr: "Dîner", ar: "العشاء" },
        drinks: { en: "Beverages", fr: "Boissons", ar: "المشروبات" },
        desserts: { en: "Desserts (Watermelon Verrines)", fr: "Desserts", ar: "الحلويات" }
      };

      const titleObj = categoryTitles[catKey] || { en: catKey, fr: catKey, ar: catKey };

      sectionHeader.innerHTML = `
        <div class="berber-line-ornament">
          <span class="diamond-icon">❖</span>
          <h2 class="category-title">
            <span class="en-title">${titleObj.en}</span>
            <span class="ar-title">${titleObj.ar}</span>
          </h2>
          <span class="diamond-icon">❖</span>
        </div>
      `;

      container.appendChild(sectionHeader);

      const grid = document.createElement('div');
      grid.className = 'dishes-grid';

      filteredItems.forEach(dish => {
        totalItemsDisplayed++;
        const card = createDishCard(dish);
        grid.appendChild(card);
      });

      container.appendChild(grid);
    }
  });

  if (totalItemsDisplayed === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🌵</div>
        <h3>No dishes found matching your selection</h3>
        <p>Try clearing your search query or selecting a different category filter.</p>
        <button class="reset-filter-btn" onclick="resetFilters()">Show All Items</button>
      </div>
    `;
  }
}

// Generate Individual Dish Card HTML with Quantity Selector
function createDishCard(dish) {
  const card = document.createElement('div');
  card.className = `dish-card ${dish.isChefSpecial ? 'chef-special-card' : ''}`;
  card.setAttribute('data-id', dish.id);

  const starsCount = Math.floor(dish.rating);
  const starsHtml = '★'.repeat(starsCount) + (dish.rating % 1 !== 0 ? '½' : '');

  let spiceBadge = '';
  if (dish.spice > 0) {
    const peppers = '🌶️'.repeat(dish.spice);
    spiceBadge = `<span class="spice-level-badge" title="Spice level ${dish.spice}">${peppers}</span>`;
  }

  const localBadge = dish.local 
    ? `<span class="local-leaf-badge" title="Locally Sourced & Farm to Table">🌱 Local</span>` 
    : '';

  const chefBadge = dish.isChefSpecial
    ? `<div class="chef-recommend-badge"><span class="badge-star">★</span> Chef's Recommendation <span class="badge-star">★</span></div>`
    : '';

  const qty = getItemQty(dish.id);

  card.innerHTML = `
    ${chefBadge}
    <div class="dish-card-inner">
      <div class="dish-image-wrapper">
        <img src="${dish.image}" alt="${dish.name_en}" loading="lazy" class="dish-img">
        <div class="price-pill">${dish.price} <small>MAD</small></div>
      </div>
      <div class="dish-content">
        <div class="dish-header-row">
          <div class="dish-titles">
            <h3 class="dish-name-en">${dish.name_en}</h3>
            <div class="dish-name-sub">
              <span class="dish-name-ar" dir="rtl">${dish.name_ar}</span>
              <span class="divider-dot">•</span>
              <span class="dish-name-fr">${dish.name_fr}</span>
            </div>
          </div>
        </div>

        <p class="dish-description">${dish.desc_en}</p>

        <div class="dish-meta-footer">
          <div class="rating-row">
            <span class="stars">${starsHtml}</span>
            <span class="rating-num">${dish.rating.toFixed(1)}</span>
          </div>

          <div class="badges-row">
            ${localBadge}
            ${spiceBadge}
          </div>

          <!-- Quantity Selector (+ / -) -->
          <div class="quantity-control-wrapper" onclick="event.stopPropagation();">
            ${qty > 0 ? `
              <button class="qty-btn minus" onclick="updateItemQty('${dish.id}', -1)">-</button>
              <span class="qty-display">${qty}</span>
              <button class="qty-btn plus" onclick="updateItemQty('${dish.id}', 1)">+</button>
            ` : `
              <button class="add-first-btn" onclick="updateItemQty('${dish.id}', 1)">
                <span class="plus-icon">+</span> Add
              </button>
            `}
          </div>
        </div>
      </div>
    </div>
  `;

  card.addEventListener('click', () => openDishModal(dish));

  return card;
}

// Category Switcher
function switchCategory(category) {
  state.currentCategory = category;
  
  document.querySelectorAll('.nav-tab').forEach(tab => {
    if (tab.dataset.category === category) {
      tab.classList.add('active');
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      tab.classList.remove('active');
    }
  });

  renderMenu();
}

// Filter Chip Switcher
function setFilter(filterType) {
  state.activeFilter = filterType;
  
  document.querySelectorAll('.filter-chip').forEach(chip => {
    if (chip.dataset.filter === filterType) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });

  renderMenu();
}

function resetFilters() {
  state.searchQuery = '';
  state.activeFilter = 'all';
  state.currentCategory = 'breakfast';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.filter-chip[data-filter="all"]')?.classList.add('active');
  
  switchCategory('breakfast');
}

// Dish Detail Modal
function openDishModal(dish) {
  state.selectedDish = dish;
  const modal = document.getElementById('dish-modal');
  if (!modal) return;

  const starsCount = Math.floor(dish.rating);
  const starsHtml = '★'.repeat(starsCount);
  const qty = getItemQty(dish.id);

  document.getElementById('modal-img').src = dish.image;
  document.getElementById('modal-title-en').textContent = dish.name_en;
  document.getElementById('modal-title-ar').textContent = dish.name_ar;
  document.getElementById('modal-title-fr').textContent = dish.name_fr;
  document.getElementById('modal-price').textContent = `${dish.price} MAD`;
  document.getElementById('modal-desc-en').textContent = dish.desc_en;
  document.getElementById('modal-desc-fr').textContent = dish.desc_fr;
  document.getElementById('modal-desc-ar').textContent = dish.desc_ar;
  document.getElementById('modal-rating').innerHTML = `${starsHtml} (${dish.rating.toFixed(1)})`;
  
  const modalBadges = document.getElementById('modal-badges');
  modalBadges.innerHTML = `
    ${dish.local ? '<span class="badge-chip local">🌱 Farm to Table (Local Sourced)</span>' : ''}
    ${dish.spice > 0 ? `<span class="badge-chip spicy">🌶️ Spice Level ${dish.spice}/3</span>` : ''}
    ${dish.isChefSpecial ? '<span class="badge-chip chef">👨‍🍳 Chef Recommendation</span>' : ''}
  `;

  updateModalQtyControls(dish.id);

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function updateModalQtyControls(dishId) {
  const qty = getItemQty(dishId);
  const container = document.getElementById('modal-qty-container');
  if (!container) return;

  container.innerHTML = `
    <div class="modal-qty-row">
      <span class="qty-label">Select Quantity:</span>
      <div class="modal-qty-buttons">
        <button class="modal-qty-btn" onclick="updateItemQty('${dishId}', -1); updateModalQtyControls('${dishId}');">-</button>
        <span class="modal-qty-val">${qty}</span>
        <button class="modal-qty-btn" onclick="updateItemQty('${dishId}', 1); updateModalQtyControls('${dishId}');">+</button>
      </div>
    </div>
  `;
}

function closeDishModal() {
  const modal = document.getElementById('dish-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Tasting Tray Drawer Modal
function openTastingTray() {
  const modal = document.getElementById('tasting-tray-modal');
  if (!modal) return;

  const container = document.getElementById('tasting-tray-items');
  container.innerHTML = '';

  const { totalCount, totalPrice, items } = getCartTotals();

  if (totalCount === 0) {
    container.innerHTML = `
      <div class="empty-tray">
        <p>Your order is empty.</p>
        <small>Use the '+' buttons on any dish card to add items to your selection.</small>
      </div>
    `;
    document.getElementById('tasting-total-price').textContent = '0 MAD';
  } else {
    items.forEach(({ dish, qty, lineTotal }) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'tray-item';
      itemEl.innerHTML = `
        <img src="${dish.image}" alt="${dish.name_en}" class="tray-item-img">
        <div class="tray-item-info">
          <h4>${dish.name_en}</h4>
          <span class="tray-item-ar">${dish.name_ar}</span>
          <span class="tray-item-price">${dish.price} MAD x ${qty} = <strong>${lineTotal} MAD</strong></span>
        </div>
        <div class="tray-qty-ctrl">
          <button class="qty-btn minus" onclick="updateItemQty('${dish.id}', -1); openTastingTray();">-</button>
          <span class="qty-display">${qty}</span>
          <button class="qty-btn plus" onclick="updateItemQty('${dish.id}', 1); openTastingTray();">+</button>
        </div>
      `;
      container.appendChild(itemEl);
    });

    document.getElementById('tasting-total-price').textContent = `${totalPrice} MAD`;
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeTastingTray() {
  const modal = document.getElementById('tasting-tray-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// QR Code Modal
function openQrModal() {
  const modal = document.getElementById('qr-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeQrModal() {
  const modal = document.getElementById('qr-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Print Handler
function printMenu() {
  window.print();
}

// Initialization on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  handleIntroSplash();

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderMenu();
    });
  }

  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchCategory(tab.dataset.category);
    });
  });

  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      setFilter(chip.dataset.filter);
    });
  });

  renderMenu();
  updateOrderUI();
});
