// Built-in grocery list — the app's single source of items.
// Default brands are seeded from a real Mahajana Super (Kandy) monthly shop.
//
// Each entry is either  'Item name'  or  ['Item name', 'Default brand'].
// Categories use Sri Lankan / UK English grocery terms; each holds 5–15 items.
export const DEFAULT_LIST = (function () {
  const groups = {
    'Core Provisions': [
      'Rice', 'White raw rice', ['Flour', 'Prima'], ['Rice flour', 'Araliya'],
      ['Atta flour', 'Aashirvaad'], 'Kadala flour', 'Rava/Sago', 'Bread crumbs',
      'Yeast', 'Rathi/Anchor flour', 'Sugar'
    ],
    'Other Provisions': [
      'Dhal', ['Kadala dhal', 'Jumbo'], 'Grams', 'Kawpea (brown/white)',
      'Green grams', 'Ulundu', ['Soya meat', 'Lanka Soy'], ['Papadam', 'Elephant'],
      ['Macaroni', 'Milan'], ['Noodles', 'Prima'], 'Maggie',
      'Onions', 'Potatoes', 'Ginger', 'Garlic'
    ],
    'Breakfast, Tea & Snacks': [
      ['Tea leaves', 'Watawala'], ['Coffee', 'Lion'], ['Milk Powder', 'Ratthi'],
      ['Cornflakes', 'Kelloggs'], 'Samaposha', ['Biscuits', 'Munchee'], 'Popcorn',
      ['Milk toffee', 'Delta'], 'Jaggery', 'Karupathi', 'Kithul paani', 'Dates',
      'Candied peel', 'Apples'
    ],
    'Spices & Masala': [
      ['Salt', 'Raigam'], 'Salt powder', 'Pepper powder', ['Curry powder', 'Ruhunu'],
      ['Turmeric', 'Wijaya'], ['Cardamom', 'Green Cave'], 'Cinnamon', 'Cloves',
      ['Mustard powder/paste', 'Edinborough'], 'Sesame seeds', 'Dhil seeds',
      'Fennel seeds', ['Mace', 'Green Cave'], ['Star anise', 'Green Cave'],
      ['Fish masala', 'Spicey']
    ],
    'Chillies, Tamarind & Maldive Fish': [
      'Red chillies', ['Chillie pieces', 'Catch'], 'Tamarind', ['Goraka', 'Ruhunu'],
      ['Maldive fish powder', 'Bathriya']
    ],
    'Oils, Ghee & Sauces': [
      ['Coconut oil', 'Mahajana'], 'Vegetable oil', 'Olive oil', 'Ghee', 'Astra',
      'Pastry margarine', ['Mayonnaise', 'Kist'], ['Soya sauce', 'Edinborough'],
      ['Sauce', 'Edinborough'], ['Coconut milk powder', 'Maggi'],
      ['Lime pickle', 'Rainbows']
    ],
    'Meat, Fish & Dairy': [
      'Sprats', 'Karuvaadu', 'Isso', 'Beef', 'Chicken', 'Sausages', 'Fish',
      'Salmon', ['Eggs', 'Mahajana'], ['Fresh milk', 'Ambewela'],
      ['Curd/Yogurt', 'Newdale'], ['Cheese', 'Kotmale'], ['Butter', 'Highland'],
      'Ice cream'
    ],
    'Vegetables': [
      'Tomatoes', 'Lime', 'Chillies', 'Coconuts', 'Carrot', 'Beetroot',
      'Winged bean (Dambala)', ['Mushroom', 'Sanduni'], 'Gotukola',
      ['Green peas', 'Mogrills']
    ],
    'Baking Needs': [
      'Colouring', ['Vanilla essence', 'Delmege'], 'Glycerin', 'Gelatin',
      ['Jelly', 'Motha'], 'Chocolate powder', 'Cooking chocolate', 'China grass',
      'Corn flour', 'Custard powder', 'Choco syrup', 'Cup cake moulds',
      'Chocolate chips', 'Vermicelles', ['Baking powder', 'Motha']
    ],
    'Cleaning': [
      'Harpic', 'Lysol', 'Surf Excel', ['Glass cleaner', 'My Fresh'],
      ['Pynol', 'Rainbow'], ['Vim soap', 'Vim'], 'Vim liquid', 'Dettol',
      ['Sunlight powder', 'Sunlight'], ['Sponge', 'Falcon'], ['Scrubs', 'Falcon'],
      'Toilet seat sanitizer', 'Garbage bags', ['Bleach', 'Clorox']
    ],
    'Toiletries & Personal Care': [
      ['Shampoo', 'Kumarika'], ['Hand wash', 'Dettol'], ['Baby soap', 'Baby Cheramy'],
      ['Bath soap', 'Velvet'], ['Toothbrush', 'Signal'], ['Toothpaste', 'Close Up'],
      ['Cream', 'Baby Cheramy'], 'Cologne', 'Deodorant', 'Body spray',
      ['Hair removal cream', 'Veet']
    ],
    'Household & Paper': [
      ['Paper rolls', 'Softlux'], ['Tissue papers', 'Flora'], ['Serviettes', 'Flora'],
      'Lunch sheets', 'Match box', 'Batteries', ['Incense cones', 'Aroma']
    ],
    'Pharmacy': [
      'Panadol', 'Vitamin C', 'Samahan', 'Paspanguwa', 'Asamodaram', 'Batu thel',
      'Plasters', 'Pengiri thel', 'Peringiram', 'Natchiram'
    ]
  };

  const list = [];
  Object.keys(groups).forEach(category => {
    groups[category].forEach(entry => {
      const [item, brand = ''] = Array.isArray(entry) ? entry : [entry];
      list.push({ category, item, brand, quantity: '', unit: '' });
    });
  });
  return list;
})();
