// Built-in grocery list — the app's single source of items.
// Each item: { category, item, brand, quantity, unit }
// Categories use Sri Lankan / UK English grocery terms; each holds 10–15 items.
export const DEFAULT_LIST = (function () {
  const groups = {
    'Core Provisions': [
      'Rice', 'White raw rice', 'Flour', 'Rice flour', 'Atta flour',
      'Kadala flour', 'Sugar'
    ],
    'Other Provisions': [
      'Dhal', 'Kadala dhal', 'Grams', 'Kawpea (brown/white)', 'Green grams',
      'Ulundu', 'Papadam', 'Macaroni', 'Noodles', 'Maggie', 'Tea leaves',
      'Biscuits', 'Jaggery', 'Karupathi', 'Kithul paani', 'Rathi/Anchor flour',
      'Rava/Sago', 'Bread crumbs', 'Yeast', 'Samaposha', 'Soya meat', 'Salt'
    ],
    'Spices & Masala': [
      'Salt powder', 'Pepper powder', 'Curry powder', 'Turmeric', 'Cardamom',
      'Cinnamon', 'Cloves', 'Mustard powder/paste', 'Sesame seeds', 'Dhil seeds',
      'Red chillies', 'Chillie pieces', 'Maldive fish powder', 'Tamarind', 'Goraka'
    ],
    'Oils, Ghee & Sauces': [
      'Coconut oil', 'Vegetable oil', 'Olive oil', 'Ghee', 'Astra',
      'Pastry margarine', 'Mayonnaise', 'Soya sauce', 'Sauce', 'Coconut milk powder'
    ],
    'Meat, Fish & Dairy': [
      'Sprats', 'Karuvaadu', 'Isso', 'Beef', 'Chicken', 'Sausages', 'Fish',
      'Salmon', 'Eggs', 'Fresh milk', 'Curd/Yogurt', 'Cheese', 'Ice cream'
    ],
    'Vegetables & Fruit': [
      'Onions', 'Potatoes', 'Ginger', 'Garlic', 'Tomatoes', 'Lime', 'Chillies',
      'Coconuts', 'Dates', 'Candied peel'
    ],
    'Baking Needs': [
      'Colouring', 'Vanilla essence', 'Glycerin', 'Gelatin', 'Jelly',
      'Chocolate powder', 'Cooking chocolate', 'China grass', 'Corn flour',
      'Custard powder', 'Choco syrup', 'Cup cake moulds', 'Chocolate chips',
      'Vermicelles', 'Baking powder'
    ],
    'Cleaning': [
      'Harpic', 'Lysol', 'Surf Excel', 'Glass cleaner', 'Pynol', 'Vim soap',
      'Vim liquid', 'Dettol', 'Sunlight powder', 'Sponge', 'Scrubs',
      'Toilet seat sanitizer', 'Garbage bags'
    ],
    'Toiletries & Household': [
      'Shampoo', 'Hand wash', 'Baby soap', 'Toothbrush', 'Toothpaste', 'Cream',
      'Cologne', 'Deodorant', 'Body spray', 'Paper rolls', 'Tissue papers',
      'Lunch sheets', 'Match box', 'Batteries'
    ],
    'Pharmacy': [
      'Panadol', 'Vitamin C', 'Samahan', 'Paspanguwa', 'Asamodaram', 'Batu thel',
      'Plasters', 'Pengiri thel', 'Peringiram', 'Natchiram'
    ]
  };

  const list = [];
  Object.keys(groups).forEach(category => {
    groups[category].forEach(item => {
      list.push({ category, item, brand: '', quantity: '', unit: '' });
    });
  });
  return list;
})();
