// Aisles and the bilingual (EN/DE) keyword dictionary. Pure data, no logic.
//
// How to write keywords:
//  - Lowercase. Umlauts are fine ("käse"); the parser also accepts "kase" and "kaese".
//  - Singular is enough for most words; common EN/DE plurals are handled by the parser.
//  - Multi-word phrases beat single words, so "peanut butter" wins over "butter".
//  - German compounds match by their ending, so "brot" already covers "Vollkornbrot".
//    Add a compound only when its ending points to the wrong aisle ("tomatenmark").
//  - "brands" are names people write instead of the product ("Persil", "Philadelphia").

export const UNCATEGORIZED = 'uncategorized';

export const AISLES = {
  produce: { id: 'produce', en: 'Produce', de: 'Obst & Gemüse', emoji: '🥦' },
  bakery: { id: 'bakery', en: 'Bakery', de: 'Backwaren', emoji: '🥖' },
  dairy: { id: 'dairy', en: 'Dairy & Eggs', de: 'Milchprodukte & Eier', emoji: '🥛' },
  meat: { id: 'meat', en: 'Meat & Fish', de: 'Fleisch & Fisch', emoji: '🥩' },
  pantry: { id: 'pantry', en: 'Pantry & Dry Goods', de: 'Vorrat & Trockenwaren', emoji: '🥫' },
  spices: { id: 'spices', en: 'Spices & Oils', de: 'Gewürze & Öle', emoji: '🧂' },
  frozen: { id: 'frozen', en: 'Frozen', de: 'Tiefkühl', emoji: '🧊' },
  drinks: { id: 'drinks', en: 'Drinks', de: 'Getränke', emoji: '🧃' },
  household: { id: 'household', en: 'Household & Drugstore', de: 'Haushalt & Drogerie', emoji: '🧻' },
  [UNCATEGORIZED]: { id: UNCATEGORIZED, en: 'Uncategorized', de: 'Nicht zugeordnet', emoji: '❓' },
};

export const KEYWORDS = {
  produce: {
    en: [
      // fruit
      'apple', 'banana', 'orange', 'mandarin', 'tangerine', 'clementine', 'lemon', 'lime', 'grapefruit',
      'pear', 'peach', 'nectarine', 'plum', 'apricot', 'cherry', 'grape', 'strawberry', 'raspberry',
      'blueberry', 'blackberry', 'cranberry', 'gooseberry', 'berries', 'kiwi', 'mango', 'papaya',
      'pineapple', 'melon', 'watermelon', 'pomegranate', 'fig', 'passion fruit', 'dragon fruit', 'lychee', 'medjool date', 'dates',
      'persimmon', 'avocado', 'coconut', 'fruit',
      // vegetables
      'tomato', 'potato', 'sweet potato', 'onion', 'spring onion', 'scallion', 'shallot', 'garlic', 'ginger',
      'carrot', 'cucumber', 'pepper bell', 'bell pepper', 'red pepper', 'green pepper', 'yellow pepper',
      'capsicum', 'chilli pepper', 'green chilli', 'green chili', 'jalapeno', 'zucchini', 'courgette',
      'eggplant', 'egg plant', 'aubergine', 'brinjal', 'broccoli', 'cauliflower', 'cabbage', 'kale',
      'brussels sprout', 'bean sprout', 'spinach', 'lettuce', 'butter lettuce', 'iceberg', 'salad', 'rocket',
      'arugula', 'leek', 'celery', 'celeriac', 'fennel bulb', 'radish', 'beetroot', 'beet', 'turnip',
      'parsnip', 'pumpkin', 'butternut squash', 'squash', 'asparagus', 'artichoke', 'mushroom', 'corn on the cob',
      'green bean', 'pea', 'snow pea', 'okra', 'ladyfinger', 'lady finger', 'bitter gourd', 'bottle gourd',
      'pak choi', 'bok choy', 'chard', 'vegetable', 'veggies', 'veg',
      // fresh herbs
      'basil', 'parsley', 'coriander', 'coriander leaves', 'cilantro', 'mint', 'dill', 'chives', 'curry leaves',
      'fresh herbs', 'herbs', 'lemongrass', 'garlic clove', 'butternut', 'romanesco', 'physalis',
    ],
    de: [
      'apfel', 'banane', 'orange', 'apfelsine', 'mandarine', 'clementine', 'zitrone', 'limette', 'grapefruit',
      'birne', 'pfirsich', 'nektarine', 'pflaume', 'zwetschge', 'aprikose', 'kirsche', 'traube', 'weintraube',
      'erdbeere', 'himbeere', 'heidelbeere', 'blaubeere', 'brombeere', 'johannisbeere', 'stachelbeere',
      'beeren', 'mango', 'ananas', 'melone', 'granatapfel', 'feige', 'kaki', 'maracuja', 'kokosnuss', 'obst',
      'tomate', 'kartoffel', 'süßkartoffel', 'zwiebel', 'frühlingszwiebel', 'lauchzwiebel', 'schalotte',
      'knoblauch', 'ingwer', 'karotte', 'möhre', 'mohrrübe', 'gurke', 'paprika', 'paprikaschote', 'spitzpaprika',
      'peperoni', 'chilischote', 'zucchini', 'aubergine', 'brokkoli', 'blumenkohl', 'kohl', 'weißkohl', 'rotkohl',
      'grünkohl', 'wirsing', 'spitzkohl', 'chinakohl', 'rosenkohl', 'kohlrabi', 'spinat', 'salat', 'kopfsalat',
      'feldsalat', 'eisbergsalat', 'eisberg', 'rucola', 'lauch', 'porree', 'sellerie', 'staudensellerie', 'fenchel',
      'radieschen', 'rettich', 'rote bete', 'rote beete', 'pastinake', 'steckrübe', 'kürbis', 'hokkaido', 'spargel',
      'artischocke', 'pilz', 'champignon', 'pfifferling', 'steinpilz', 'maiskolben', 'grüne bohnen',
      'buschbohnen', 'zuckerschoten', 'erbsen', 'mangold', 'gemüse', 'suppengrün', 'suppengemüse', 'sprossen',
      'basilikum', 'petersilie', 'koriander', 'minze', 'dill', 'schnittlauch', 'rosmarin frisch', 'kräuter',
      'zitronengras', 'knoblauchzehe', 'dattel',
    ],
  },

  bakery: {
    en: [
      'bread', 'toast', 'bun', 'burger bun', 'hot dog bun', 'bread roll', 'roll', 'baguette', 'ciabatta',
      'focaccia', 'croissant', 'bagel', 'pretzel', 'doughnut', 'donut', 'muffin', 'cake', 'pastry', 'pie',
      'brownie', 'tortilla', 'tortilla wrap', 'wraps', 'pita', 'naan', 'chapati', 'flatbread', 'sourdough',
      'toastie', 'bakery',
    ],
    de: [
      'brot', 'brötchen', 'semmel', 'schrippe', 'toastbrot', 'vollkorntoast', 'buttertoast', 'baguette',
      'ciabatta', 'croissant', 'hörnchen', 'brezel', 'breze', 'laugenstange', 'laugengebäck', 'berliner',
      'krapfen', 'pfannkuchen berliner', 'kuchen', 'torte', 'stollen', 'gebäck', 'plunder', 'fladenbrot',
      'pitabrot', 'wrap', 'burgerbrötchen', 'aufbackbrötchen', 'milchbrötchen', 'butterbrezel', 'zopf',
      'zwiebelkuchen', 'käsekuchen', 'apfelkuchen', 'schnecke',
    ],
    brands: [
      'harry brot', 'golden toast', 'lieken',
    ],
  },

  dairy: {
    en: [
      'milk', 'oat milk', 'soy milk', 'soya milk', 'almond milk', 'rice milk', 'buttermilk', 'butter', 'margarine',
      'ghee', 'cheese', 'cream cheese', 'cottage cheese', 'mozzarella', 'parmesan', 'cheddar', 'gouda', 'feta',
      'halloumi', 'ricotta', 'mascarpone', 'camembert', 'brie', 'emmental', 'paneer', 'yogurt', 'yoghurt', 'curd',
      'greek yogurt', 'skyr', 'kefir', 'quark', 'cream', 'whipping cream', 'sour cream', 'creme fraiche', 'egg',
      'pudding', 'hummus', 'tzatziki', 'tofu', 'tempeh', 'puff pastry', 'pizza dough', 'dough', 'lassi',
      'chocolate milk',
    ],
    de: [
      'milch', 'vollmilch', 'h-milch', 'hafermilch', 'haferdrink', 'sojamilch', 'sojadrink', 'mandelmilch',
      'mandeldrink', 'reisdrink', 'buttermilch', 'butter', 'kräuterbutter', 'margarine', 'butterschmalz', 'käse',
      'frischkäse', 'hüttenkäse', 'reibekäse', 'schafskäse', 'hirtenkäse', 'grillkäse', 'mozzarella', 'parmesan',
      'gouda', 'edamer', 'emmentaler', 'tilsiter', 'feta', 'halloumi', 'ricotta', 'mascarpone', 'camembert',
      'joghurt', 'jogurt', 'naturjoghurt', 'quark', 'magerquark', 'kräuterquark', 'skyr', 'kefir', 'ayran',
      'sahne', 'schlagsahne', 'schmand', 'saure sahne', 'sauerrahm', 'rahm', 'creme fraiche', 'kochsahne', 'ei',
      'eier', 'pudding', 'milchreis becher', 'grießpudding', 'hummus', 'zaziki', 'tsatsiki', 'tofu', 'räuchertofu',
      'blätterteig', 'pizzateig', 'hefeteig', 'mürbeteig', 'frischhefe', 'kartoffelsalat', 'nudelsalat',
      'krautsalat', 'brotaufstrich frisch',
    ],
    brands: [
      'philadelphia', 'babybel', 'alpro', 'oatly', 'müllermilch', 'actimel', 'activia', 'almighurt',
      'landliebe', 'kerrygold', 'rama', 'lätta', 'leerdammer', 'exquisa', 'miree', 'ehrmann', 'fruchtzwerge',
      'monte', 'simply v',
    ],
  },

  meat: {
    en: [
      'chicken', 'chicken breast', 'turkey', 'beef', 'pork', 'lamb', 'mutton', 'mince', 'minced meat',
      'ground beef', 'steak', 'sausage', 'bacon', 'ham', 'salami', 'cold cuts', 'meat', 'meatball', 'fish',
      'salmon', 'smoked salmon', 'trout', 'cod', 'herring', 'shrimp', 'prawn', 'seafood', 'mussels', 'duck',
    ],
    de: [
      'fleisch', 'hähnchen', 'hähnchenbrust', 'hühnchen', 'huhn', 'pute', 'putenbrust', 'rind', 'rindfleisch',
      'schwein', 'schweinefleisch', 'lamm', 'hackfleisch', 'gehacktes', 'hack', 'mett', 'steak', 'schnitzel',
      'gulasch', 'braten', 'kotelett', 'filet', 'wurst', 'bratwurst', 'wiener', 'würstchen', 'speck', 'schinken',
      'salami', 'aufschnitt', 'leberwurst', 'fleischwurst', 'frikadelle', 'fisch', 'lachs', 'räucherlachs',
      'forelle', 'kabeljau', 'hering', 'matjes', 'garnele', 'krabben', 'meeresfrüchte', 'muscheln', 'ente',
      'fleischsalat', 'schenkel', 'keule', 'geschnetzeltes', 'leberkäse', 'maultaschen',
    ],
    brands: [
      'rügenwalder', 'herta', 'gutfried',
    ],
  },

  pantry: {
    en: [
      // staples
      'pasta', 'spaghetti', 'penne', 'fusilli', 'macaroni', 'lasagne sheets', 'noodle', 'ramen', 'rice',
      'basmati', 'couscous', 'bulgur', 'quinoa', 'lentil', 'dal', 'daal', 'toor dal', 'chickpea', 'chick pea',
      'kidney bean', 'black bean', 'baked bean', 'bean', 'flour', 'atta', 'besan', 'semolina', 'rava', 'poha',
      'cornstarch', 'corn starch', 'breadcrumbs', 'sugar', 'brown sugar', 'powdered sugar', 'baking powder',
      'baking soda', 'yeast', 'gelatin', 'cocoa', 'cocoa powder', 'vanilla sugar', 'chocolate chips',
      // breakfast and spreads
      'oat', 'oatmeal', 'rolled oats', 'muesli', 'granola', 'cereal', 'cornflakes', 'honey', 'jam', 'marmalade',
      'nutella', 'peanut butter', 'almond butter', 'maple syrup', 'spread',
      // cans, jars, sauces
      'canned tomato', 'chopped tomato', 'crushed tomato', 'tomato paste', 'tomato puree', 'tomato sauce',
      'passata', 'pasta sauce', 'pesto', 'ketchup', 'mustard', 'mayonnaise', 'mayo', 'soy sauce', 'hot sauce',
      'sriracha', 'bbq sauce', 'sauce', 'gravy', 'coconut milk', 'coconut cream', 'sweetcorn', 'corn', 'pickle',
      'gherkin', 'olive', 'caper', 'tuna', 'sardine', 'soup', 'stock', 'stock cube', 'broth', 'sauerkraut',
      'curry paste', 'ginger garlic paste', 'tahini', 'papad', 'salsa', 'rajma', 'chana', 'urad', 'moong',
      // nuts, snacks, sweets
      'nut', 'almond', 'cashew', 'walnut', 'hazelnut', 'peanut', 'pistachio', 'raisin', 'dried fruit',
      'sunflower seed', 'pumpkin seed', 'chia seed', 'flaxseed', 'seeds', 'chips', 'crisps', 'nachos', 'popcorn',
      'cracker', 'rice cake', 'cookie', 'biscuit', 'chocolate', 'milk chocolate', 'chocolate bar', 'candy',
      'sweets', 'gummy bears', 'chewing gum', 'protein bar', 'granola bar', 'snack', 'instant noodles', 'maggi',
    ],
    de: [
      'nudel', 'spaghetti', 'spätzle', 'lasagneplatten', 'penne', 'fusilli', 'reis', 'milchreis', 'couscous',
      'bulgur', 'quinoa', 'hirse', 'linse', 'kichererbse', 'kidneybohne', 'bohne', 'bohnen', 'weiße bohnen',
      'mehl', 'grieß', 'speisestärke', 'stärke', 'paniermehl', 'semmelbrösel', 'zucker', 'puderzucker',
      'rohrzucker', 'süßstoff', 'kokosraspeln', 'vanillezucker', 'vanillinzucker', 'backpulver', 'natron', 'hefe', 'trockenhefe', 'gelatine',
      'kakao', 'kakaopulver', 'puddingpulver', 'kuvertüre', 'backmischung', 'kartoffelpüree', 'knödel', 'klöße',
      'hafer', 'haferflocken', 'müsli', 'cornflakes', 'honig', 'marmelade', 'konfitüre', 'nutella',
      'erdnussbutter', 'erdnussmus', 'mandelmus', 'nussnougatcreme', 'schokocreme', 'ahornsirup', 'aufstrich',
      'zwieback', 'knäckebrot', 'gehackte tomaten', 'passierte tomaten', 'geschälte tomaten', 'dosentomaten',
      'tomatenmark', 'tomatensoße', 'tomatensauce', 'soße', 'sauce', 'sojasoße', 'sojasauce', 'pesto', 'ketchup',
      'senf', 'mayonnaise', 'remoulade', 'kokosmilch', 'mais', 'gewürzgurke', 'essiggurke', 'cornichon',
      'saure gurken', 'olive', 'kapern', 'thunfisch', 'sardine', 'suppe', 'brühe', 'gemüsebrühe', 'brühwürfel',
      'eintopf', 'ravioli', 'sauerkraut', 'apfelmus', 'konserve', 'nuss', 'mandel', 'cashew',
      'walnuss', 'haselnuss', 'erdnuss', 'pistazie', 'studentenfutter', 'rosine', 'sonnenblumenkerne',
      'kürbiskerne', 'pinienkerne', 'kerne', 'leinsamen', 'chiasamen', 'chips', 'salzstangen', 'erdnussflips',
      'flips', 'popcorn', 'cracker', 'reiswaffel', 'waffel', 'keks', 'plätzchen', 'lebkuchen', 'schokolade',
      'schoki', 'schokoriegel', 'müsliriegel', 'proteinriegel', 'riegel', 'praline', 'bonbon', 'gummibärchen', 'gummibär',
      'süßigkeiten', 'süßes', 'lakritz', 'kaugummi', 'knabberzeug',
    ],
    brands: [
      'haribo', 'milka', 'ritter sport', 'kinder riegel', 'kinder schokolade', 'lindt', 'merci', 'snickers',
      'twix', 'mars', 'bounty', 'oreo', 'leibniz', 'prinzenrolle', 'pringles', 'funny frisch', 'lorenz',
      'barilla', 'miracoli', 'knorr', 'heinz', 'hela', 'kölln', 'kellogg', 'indomie', 'top ramen', 'pom bär',
      'duplo', 'hanuta', 'corny', 'uncle ben',
    ],
  },

  spices: {
    en: [
      'salt', 'pepper', 'black pepper', 'peppercorn', 'white pepper', 'paprika powder', 'smoked paprika', 'chili powder',
      'chilli powder', 'chili flakes', 'chilli flakes', 'curry powder', 'curry', 'garam masala', 'masala',
      'turmeric', 'cumin', 'cumin seed', 'jeera', 'coriander powder', 'ground coriander', 'coriander seed', 'mustard seed',
      'cardamom', 'clove', 'cinnamon', 'nutmeg', 'star anise', 'bay leaf', 'bay leaves', 'oregano', 'thyme',
      'rosemary', 'fennel seed', 'fenugreek', 'asafoetida', 'hing', 'garlic powder', 'onion powder',
      'ginger powder', 'sesame seed', 'poppy seed', 'saffron', 'vanilla', 'vanilla extract', 'spice', 'seasoning',
      'italian herbs', 'dried herbs', 'oil', 'olive oil', 'sunflower oil', 'coconut oil', 'sesame oil', 'vinegar',
      'cider vinegar', 'balsamic',
    ],
    de: [
      'salz', 'meersalz', 'pfeffer', 'pfefferkörner', 'paprikapulver', 'chilipulver', 'chiliflocken', 'chili',
      'paprika edelsüß', 'paprika rosenscharf', 'geräucherte paprika', 'currypulver', 'kurkuma', 'kreuzkümmel', 'kümmel', 'korianderpulver', 'kardamom', 'nelke', 'zimt',
      'zimtstange', 'muskat', 'muskatnuss', 'sternanis', 'lorbeer', 'lorbeerblatt', 'lorbeerblätter', 'oregano',
      'thymian', 'rosmarin', 'majoran', 'knoblauchpulver', 'zwiebelpulver', 'ingwerpulver', 'sesam', 'mohn',
      'safran', 'vanille', 'vanilleschote', 'vanilleextrakt', 'gewürz', 'grillgewürz', 'kräutersalz',
      'italienische kräuter', 'kräuter der provence', 'getrocknete kräuter', 'öl', 'olivenöl', 'sonnenblumenöl',
      'rapsöl', 'kokosöl', 'sesamöl', 'essig', 'balsamico',
    ],
    brands: [
      'ostmann', 'fuchs gewürze', 'mazola',
    ],
  },

  frozen: {
    en: [
      'ice cream', 'frozen', 'pizza', 'fish finger', 'fries', 'french fries', 'ice cube', 'ice cubes', 'popsicle',
      'sorbet', 'hash brown', 'chicken nugget', 'nugget',
    ],
    de: [
      'eis', 'eiscreme', 'erdbeereis', 'himbeereis', 'speiseeis', 'tiefkühl', 'tiefgekühlt', 'pizza', 'fischstäbchen', 'pommes', 'eiswürfel',
      'kroketten', 'rahmspinat', 'blattspinat', 'kartoffelpuffer', 'rösti', 'flammkuchen', 'sorbet',
      'chicken nuggets', 'gemüsepfanne',
    ],
    brands: [
      'ben jerry', 'magnum', 'iglo', 'wagner pizza', 'ristorante', 'cornetto', 'langnese', 'mccain',
      'häagen dazs',
    ],
  },

  drinks: {
    en: [
      'water', 'sparkling water', 'mineral water', 'coconut water', 'juice', 'smoothie', 'cola', 'coke',
      'coca cola', 'pepsi', 'fanta', 'sprite', '7up', '7 up', 'soda', 'lemonade', 'ice tea', 'iced tea', 'tonic',
      'ginger ale', 'ginger beer', 'energy drink', 'red bull', 'monster', 'beer', 'wine', 'red wine', 'white wine',
      'sparkling wine', 'champagne', 'vodka', 'gin', 'rum', 'whisky', 'whiskey', 'liqueur', 'cider', 'coffee',
      'coffee bean', 'instant coffee', 'espresso', 'tea', 'green tea', 'black tea', 'tea bag', 'chai', 'syrup', 'drink',
    ],
    de: [
      'wasser', 'mineralwasser', 'sprudel', 'saft', 'orangensaft', 'apfelsaft', 'schorle', 'apfelschorle',
      'smoothie', 'cola', 'spezi', 'limo', 'limonade', 'eistee', 'tonic', 'energydrink', 'bier', 'pils', 'radler',
      'weizen', 'weißbier', 'wein', 'rotwein', 'weißwein', 'glühwein', 'sekt', 'prosecco', 'schnaps', 'wodka',
      'likör', 'whisky', 'kaffee', 'kaffeebohnen', 'kaffeepads', 'kaffeekapseln', 'espresso', 'tee',
      'teebeutel', 'grüner tee', 'schwarzer tee', 'früchtetee', 'kräutertee', 'sirup', 'trinkschokolade',
      'getränk', 'club mate', 'mate', 'kombucha',
    ],
    brands: [
      'volvic', 'gerolsteiner', 'evian', 'vittel', 'apollinaris', 'almdudler', 'bionade', 'fritz kola',
      'capri sun', 'punica', 'hohes c', 'granini', 'nescafe', 'jacobs krönung', 'dallmayr', 'lavazza', 'tchibo',
      'teekanne', 'krombacher', 'becks', 'augustiner', 'paulaner', 'sternburg', 'jägermeister', 'aperol',
    ],
  },

  household: {
    en: [
      // paper and cleaning
      'toilet paper', 'toilet roll', 'kitchen roll', 'kitchen paper', 'paper towel', 'tissue', 'napkin',
      'wet wipes', 'wipes', 'dish soap', 'dishwashing liquid', 'dish washing liquid', 'washing up liquid', 'dishwasher tablet', 'dishwasher salt',
      'laundry detergent', 'laundry pod', 'washing powder', 'detergent', 'fabric softener', 'stain remover', 'bleach', 'cleaner',
      'glass cleaner', 'toilet cleaner', 'cleaning spray', 'descaler', 'sponge', 'cloth', 'bin bag', 'trash bag',
      'garbage bag', 'aluminium foil', 'aluminum foil', 'foil', 'cling film', 'baking paper', 'parchment paper',
      'freezer bag', 'ziplock', 'battery', 'light bulb', 'bulb', 'candle', 'lighter', 'matches', 'charcoal',
      'air freshener',
      // personal care
      'soap', 'hand soap', 'shampoo', 'conditioner', 'shower gel', 'body wash', 'toothpaste', 'tooth paste', 'tooth brush', 'toothbrush',
      'mouthwash', 'floss', 'dental floss', 'deodorant', 'deo', 'razor', 'razor blade', 'shaving cream',
      'shaving foam', 'face cream', 'hand cream', 'body lotion', 'lotion', 'moisturizer', 'moisturiser',
      'sunscreen', 'sun cream', 'lip balm', 'hair gel', 'hair oil', 'coconut hair oil', 'cotton pad', 'cotton bud',
      'q-tips', 'tampon', 'sanitary pad', 'pads', 'condom', 'plaster', 'band aid', 'hand sanitizer', 'vitamins',
      'magnesium', 'painkiller', 'nasal spray',
      // baby and pets
      'diaper', 'nappy', 'nappies', 'baby food', 'baby wipes', 'cat food', 'dog food', 'pet food', 'cat litter',
    ],
    de: [
      'klopapier', 'toilettenpapier', 'küchenrolle', 'küchenpapier', 'küchentuch', 'taschentuch', 'taschentücher', 'tempo',
      'serviette', 'feuchttücher', 'spülmittel', 'spüli', 'spülmaschinentabs', 'spülmaschinensalz', 'spültabs', 'klarspüler',
      'waschmittel', 'waschpulver', 'weichspüler', 'fleckenentferner', 'reiniger', 'putzmittel', 'allzweckreiniger',
      'glasreiniger', 'badreiniger', 'wc-reiniger', 'wc reiniger', 'wc-stein', 'entkalker', 'schwamm', 'schwämme',
      'spülschwamm', 'putzlappen', 'lappen', 'müllbeutel', 'müllsack', 'müllsäcke', 'mülltüte', 'alufolie',
      'frischhaltefolie', 'folie', 'backpapier', 'gefrierbeutel', 'butterbrotpapier', 'batterie', 'glühbirne',
      'kerze', 'teelicht', 'feuerzeug', 'streichhölzer', 'grillkohle', 'kohle', 'kaffeefilter', 'filtertüten',
      'seife', 'handseife', 'shampoo', 'haarspülung', 'spülung', 'duschgel', 'zahnpasta', 'zahncreme',
      'zahnbürste', 'zahnseide', 'mundspülung', 'mundwasser', 'deo', 'deodorant', 'rasierer', 'rasierklinge',
      'rasierschaum', 'rasiergel', 'creme', 'handcreme', 'gesichtscreme', 'sonnencreme', 'bodylotion',
      'lippenpflege', 'haargel', 'haarspray', 'wattepads', 'wattestäbchen', 'tampon', 'binden',
      'slipeinlagen', 'kondom', 'pflaster', 'desinfektionsmittel', 'vitamine', 'windel', 'babynahrung',
      'babybrei', 'nasenspray', 'tablette', 'katzenfutter', 'hundefutter', 'tierfutter', 'katzenstreu',
    ],
    brands: [
      'persil', 'ariel', 'lenor', 'zewa', 'pampers', 'nivea', 'ibuprofen', 'paracetamol', 'fairy', 'pril',
      'somat', 'finish tabs', 'domestos', 'calgon', 'frosch reiniger', 'swiffer', 'always', 'ob tampons',
      'elmex', 'colgate', 'odol', 'sensodyne', 'dove', 'axe', 'labello', 'head shoulders', 'whiskas',
      'pedigree', 'sheba', 'duracell', 'varta', 'durex', 'gillette',
    ],
  },
};

// Words that are usually a flavour or variety when a real product stands next to them:
// "Joghurt Erdbeere", "Chips Paprika", "Eis Vanille". All produce words count as flavours
// too; these are the extra ones from other aisles.
export const FLAVOUR_WORDS = [
  'vanilla', 'vanille', 'chocolate', 'schokolade', 'schoko', 'cinnamon', 'zimt', 'honey', 'honig', 'salt', 'salz',
  'pepper', 'pfeffer', 'chili', 'curry', 'vinegar', 'essig', 'sesame seed', 'sesam', 'hazelnut', 'haselnuss',
  'almond', 'mandel', 'nut', 'nuss', 'olive', 'rosemary', 'rosmarin', 'thyme', 'thymian', 'oregano', 'cumin',
  'oat', 'hafer',
];

// Endings too short to be safe for general compound matching. Checked on text that still
// has its umlauts, so "Alkohol" is not mistaken for an oil.
export const SHORT_COMPOUND_ENDINGS = [
  { endings: ['öl', 'oel'], aisle: 'spices' },
  { endings: ['tee'], aisle: 'drinks' },
  { endings: ['eis'], aisle: 'frozen' },
];

// Quantity units (EN + DE).
export const UNITS = [
  'mg', 'g', 'gr', 'gramm', 'gram', 'grams', 'kg', 'kilo', 'kilos', 'kilogramm', 'ml', 'cl', 'dl', 'l', 'ltr',
  'liter', 'litre', 'liters', 'litres', 'oz', 'lb', 'lbs', 'pfund', 'pound', 'pounds', 'x', 'mal', 'stk', 'stck',
  'stück', 'pcs', 'pc', 'piece', 'pieces', 'pack', 'packs', 'packet', 'packets', 'pkg', 'pck', 'pkt', 'packung',
  'packungen', 'päckchen', 'paket', 'pakete', 'dose', 'dosen', 'can', 'cans', 'tin', 'tins', 'glas', 'gläser',
  'jar', 'jars', 'flasche', 'flaschen', 'fl', 'bottle', 'bottles', 'beutel', 'tüte', 'tüten', 'bag', 'bags',
  'netz', 'becher', 'cup', 'cups', 'tub', 'tubs', 'bund', 'bunch', 'bunches', 'kiste', 'kisten', 'kasten',
  'kästen', 'crate', 'crates', 'box', 'boxes', 'karton', 'tafel', 'tafeln', 'bar', 'bars', 'rolle', 'rollen', 'roll', 'rolls',
  'scheibe', 'scheiben', 'slice', 'slices', 'knolle', 'knollen', 'kopf', 'head', 'heads', 'loaf', 'loaves', 'laib',
  'dozen', 'el', 'tl', 'tbsp', 'tsp', 'er', 'er pack', 'er-pack', 'tetrapak',
];

// Units that mean a shelf-stable version: "1 Dose Tomaten" belongs in the pantry.
export const CANNED_UNITS = ['dose', 'dosen', 'can', 'cans', 'tin', 'tins', 'glas', 'gläser', 'jar', 'jars'];
