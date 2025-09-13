const mockDishes = [
  {
    id: 1,
    name: "Kadhai Paneer",
    description:
      "Paneer cubes cooked with spicy onion-tomato gravy, flavored with capsicum and traditional Indian spices.",
    image: "https://placehold.co/300x200/F7D0B3/422402?text=Kadhai+Paneer",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "250g" },
      { name: "Onion", quantity: "2 large" },
      { name: "Capsicum", quantity: "1 large" },
      { name: "Tomato Puree", quantity: "1 cup" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
    ],
  },
  {
    id: 2,
    name: "Butter Chicken",
    description:
      "Tender chicken in a rich and creamy tomato-based gravy with butter, cream, and mild spices.",
    image: "https://placehold.co/300x200/FFCCCB/721c24?text=Butter+Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Butter", quantity: "100g" },
      { name: "Tomato", quantity: "4 medium" },
      { name: "Cream", quantity: "1/2 cup" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Kashmiri Red Chili Powder", quantity: "1 tsp" },
    ],
  },
  {
    id: 3,
    name: "Spring Rolls",
    description:
      "Crispy rolls filled with stir-fried veggies, served with sweet chili dipping sauce.",
    image: "https://placehold.co/300x200/D1ECCF/0f5132?text=Spring+Rolls",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Spring Roll Sheets", quantity: "10 pieces" },
      { name: "Cabbage", quantity: "1 cup shredded" },
      { name: "Carrot", quantity: "1/2 cup grated" },
      { name: "Bean Sprouts", quantity: "1/2 cup" },
      { name: "Soy Sauce", quantity: "2 tsp" },
    ],
  },
  {
    id: 4,
    name: "Chicken Tikka",
    description:
      "Marinated chicken grilled to perfection, smoky flavor with a tangy finish.",
    image: "https://placehold.co/300x200/FFE5CC/85390E?text=Chicken+Tikka",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Breast", quantity: "500g" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Lemon Juice", quantity: "2 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
    ],
  },
  {
    id: 5,
    name: "Veg Manchurian",
    description:
      "Fried vegetable balls tossed in spicy Indo-Chinese gravy, a popular street food starter.",
    image: "https://placehold.co/300x200/E8F5E9/1B5E20?text=Veg+Manchurian",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Cabbage", quantity: "1 cup grated" },
      { name: "Carrot", quantity: "1 cup grated" },
      { name: "Cornflour", quantity: "3 tbsp" },
      { name: "Soy Sauce", quantity: "1 tbsp" },
      { name: "Vinegar", quantity: "1 tsp" },
    ],
  },

  // ========================== MAIN COURSE ==========================
  {
    id: 6,
    name: "Vegetable Biryani",
    description:
      "Fragrant rice layered with vegetables, saffron, and biryani spices for a royal feast.",
    image: "https://placehold.co/300x200/E6F3FF/0A58CA?text=Vegetable+Biryani",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Basmati Rice", quantity: "2 cups" },
      { name: "Mixed Vegetables", quantity: "2 cups" },
      { name: "Biryani Masala", quantity: "2 tbsp" },
      { name: "Saffron", quantity: "pinch" },
      { name: "Curd", quantity: "1/2 cup" },
    ],
  },
  {
    id: 7,
    name: "Fish Curry",
    description:
      "Tangy coconut-based curry with tender fish, perfect with steamed rice.",
    image: "https://placehold.co/300x200/CCE5FF/004085?text=Fish+Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish", quantity: "500g" },
      { name: "Coconut Milk", quantity: "1 cup" },
      { name: "Tamarind Pulp", quantity: "2 tbsp" },
      { name: "Curry Leaves", quantity: "6 leaves" },
      { name: "Mustard Seeds", quantity: "1 tsp" },
    ],
  },
  {
    id: 8,
    name: "Dal Makhani",
    description:
      "Slow-cooked black lentils and kidney beans in a creamy, buttery gravy.",
    image: "https://placehold.co/300x200/FBE9E7/4E342E?text=Dal+Makhani",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Whole Black Lentils", quantity: "1 cup" },
      { name: "Kidney Beans", quantity: "1/4 cup" },
      { name: "Butter", quantity: "100g" },
      { name: "Cream", quantity: "1/2 cup" },
      { name: "Tomato Puree", quantity: "1 cup" },
    ],
  },
  {
    id: 9,
    name: "Prawn Masala",
    description:
      "Spicy prawns cooked in a thick masala gravy with onions and spices.",
    image: "https://placehold.co/300x200/FFD9B3/663300?text=Prawn+Masala",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Prawns", quantity: "500g" },
      { name: "Onions", quantity: "2 large" },
      { name: "Tomatoes", quantity: "3 medium" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Curry Powder", quantity: "1 tsp" },
    ],
  },
  {
    id: 10,
    name: "Paneer Butter Masala",
    description:
      "Paneer cubes in a silky, mildly sweet tomato and cream-based gravy.",
    image:
      "https://placehold.co/300x200/FCE4EC/880E4F?text=Paneer+Butter+Masala",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "250g" },
      { name: "Tomato Puree", quantity: "1 cup" },
      { name: "Butter", quantity: "50g" },
      { name: "Cream", quantity: "1/2 cup" },
      { name: "Kasuri Methi", quantity: "1 tsp" },
    ],
  },

  // ========================== DESSERTS ==========================
  {
    id: 11,
    name: "Chocolate Brownie",
    description:
      "Fudgy chocolate brownie with walnuts, served with vanilla ice cream.",
    image: "https://placehold.co/300x200/6F42C1/FFFFFF?text=Chocolate+Brownie",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Chocolate", quantity: "200g" },
      { name: "Butter", quantity: "150g" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Walnuts", quantity: "1/2 cup" },
      { name: "Flour", quantity: "1 cup" },
    ],
  },
  {
    id: 12,
    name: "Gulab Jamun",
    description:
      "Traditional Indian sweet made from khoya, deep-fried and soaked in sugar syrup.",
    image: "https://placehold.co/300x200/FCE4EC/7B1FA2?text=Gulab+Jamun",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Khoya", quantity: "200g" },
      { name: "Sugar", quantity: "2 cups" },
      { name: "Cardamom", quantity: "1 tsp" },
      { name: "Flour", quantity: "2 tbsp" },
      { name: "Ghee", quantity: "for frying" },
    ],
  },
  {
    id: 13,
    name: "Rasgulla",
    description: "Soft and spongy cottage cheese balls soaked in sugar syrup.",
    image: "https://placehold.co/300x200/F0F4C3/827717?text=Rasgulla",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Sugar", quantity: "2 cups" },
      { name: "Cardamom Powder", quantity: "1/2 tsp" },
      { name: "Rose Water", quantity: "1 tsp" },
      { name: "Water", quantity: "4 cups" },
    ],
  },

  // ========================== SIDES ==========================
  {
    id: 14,
    name: "Garlic Bread",
    description:
      "Toasted bread with garlic butter and herbs, perfect as a side dish.",
    image: "https://placehold.co/300x200/F8D7DA/721c24?text=Garlic+Bread",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Bread Loaf", quantity: "1" },
      { name: "Butter", quantity: "100g" },
      { name: "Garlic", quantity: "6 cloves" },
      { name: "Parsley", quantity: "2 tbsp" },
      { name: "Olive Oil", quantity: "1 tbsp" },
    ],
  },
  {
    id: 15,
    name: "Papad",
    description:
      "Crispy roasted or fried Indian papads served as an accompaniment.",
    image: "https://placehold.co/300x200/F3E5F5/4A148C?text=Papad",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Urad Dal Flour", quantity: "1 cup" },
      { name: "Salt", quantity: "to taste" },
      { name: "Pepper", quantity: "1 tsp" },
      { name: "Oil", quantity: "for frying" },
    ],
  },

  {
    id: 16,
    name: "Kadhai Paneer",
    description:
      "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image: "https://placehold.co/300x200/F7D0B3/422402?text=Kadhai+Paneer",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Onion", quantity: "2 large" },
      { name: "Capsicum", quantity: "1 large" },
      { name: "Tomato Puree", quantity: "1 cup" },
    ],
  },
  {
    id: 17,
    name: "Butter Chicken",
    description:
      "Tender chicken cooked in a creamy tomato-based gravy with butter and spices.",
    image: "https://placehold.co/300x200/FFCCCB/721c24?text=Butter+Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Butter", quantity: "100g" },
      { name: "Tomato", quantity: "4 medium" },
      { name: "Cream", quantity: "1/2 cup" },
    ],
  },
  {
    id: 18,
    name: "Spring Rolls",
    description:
      "Crispy rolls filled with vegetables, served with sweet chili sauce.",
    image: "https://placehold.co/300x200/D1ECCF/0f5132?text=Spring+Rolls",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Spring Roll Wrappers", quantity: "10 pieces" },
      { name: "Cabbage", quantity: "1 cup" },
      { name: "Carrot", quantity: "1/2 cup" },
      { name: "Bean Sprouts", quantity: "1/2 cup" },
    ],
  },
  {
    id: 19,
    name: "Chicken Tikka",
    description:
      "Marinated chicken pieces grilled to perfection, served with mint chutney.",
    image: "https://placehold.co/300x200/FFE5CC/85390E?text=Chicken+Tikka",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Breast", quantity: "500g" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Ginger Garlic Paste", quantity: "2 tbsp" },
      { name: "Lemon Juice", quantity: "2 tbsp" },
    ],
  },
  {
    id: 20,
    name: "Chocolate Brownie",
    description:
      "Rich chocolate brownies with walnuts, served with vanilla ice cream.",
    image: "https://placehold.co/300x200/6F42C1/FFFFFF?text=Chocolate+Brownie",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Chocolate", quantity: "200g" },
      { name: "Butter", quantity: "150g" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Walnuts", quantity: "1/2 cup" },
    ],
  },
  {
    id: 21,
    name: "Garlic Bread",
    description:
      "Toasted bread with garlic butter and herbs, perfect side for any meal.",
    image: "https://placehold.co/300x200/F8D7DA/721c24?text=Garlic+Bread",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Bread", quantity: "1 loaf" },
      { name: "Butter", quantity: "100g" },
      { name: "Garlic", quantity: "6 cloves" },
      { name: "Parsley", quantity: "2 tbsp" },
    ],
  },
  {
    id: 22,
    name: "Vegetable Biryani",
    description:
      "Fragrant basmati rice cooked with mixed vegetables and aromatic spices.",
    image: "https://placehold.co/300x200/E6F3FF/0A58CA?text=Vegetable+Biryani",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Basmati Rice", quantity: "2 cups" },
      { name: "Mixed Vegetables", quantity: "2 cups" },
      { name: "Biryani Masala", quantity: "2 tbsp" },
      { name: "Saffron", quantity: "pinch" },
    ],
  },
  {
    id: 23,
    name: "Fish Curry",
    description:
      "Fish cooked in a tangy and spicy coconut-based gravy, served with rice.",
    image: "https://placehold.co/300x200/CCE5FF/004085?text=Fish+Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish", quantity: "500g" },
      { name: "Coconut Milk", quantity: "1 cup" },
      { name: "Tamarind", quantity: "1 tbsp" },
      { name: "Curry Leaves", quantity: "sprig" },
    ],
  },
  {
    id: 101,
    name: "Paneer Tikka",
    description:
      "Cubes of paneer marinated with yogurt and spices, grilled until smoky and delicious.",
    image: "https://placehold.co/300x200/FFEDD5/7C2D12?text=Paneer+Tikka",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Lemon Juice", quantity: "2 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
    ],
  },
  {
    id: 102,
    name: "Chicken Seekh Kebab",
    description:
      "Minced chicken mixed with spices, skewered and grilled to perfection.",
    image:
      "https://placehold.co/300x200/FEE2E2/7F1D1D?text=Chicken+Seekh+Kebab",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Minced Chicken", quantity: "500g" },
      { name: "Onions", quantity: "1 finely chopped" },
      { name: "Green Chilies", quantity: "2 finely chopped" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Coriander Leaves", quantity: "2 tbsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
    ],
  },
  {
    id: 103,
    name: "Hara Bhara Kabab",
    description:
      "Spinach and potato patties flavored with spices and shallow fried.",
    image: "https://placehold.co/300x200/EFF6FF/1E3A8A?text=Hara+Bhara+Kabab",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Spinach", quantity: "1 cup blanched" },
      { name: "Potato", quantity: "2 boiled" },
      { name: "Green Peas", quantity: "1/2 cup" },
      { name: "Green Chilies", quantity: "2 finely chopped" },
      { name: "Coriander Leaves", quantity: "2 tbsp" },
    ],
  },
  {
    id: 104,
    name: "Chicken Wings",
    description:
      "Crispy fried chicken wings coated in a spicy sauce, served hot.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Chicken+Wings",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Wings", quantity: "500g" },
      { name: "Flour", quantity: "1 cup" },
      { name: "Garlic Powder", quantity: "1 tsp" },
      { name: "Paprika", quantity: "1 tsp" },
      { name: "Butter", quantity: "50g" },
      { name: "Hot Sauce", quantity: "2 tbsp" },
    ],
  },
  {
    id: 105,
    name: "Crispy Corn",
    description: "Golden fried corn kernels tossed in tangy spices and herbs.",
    image: "https://placehold.co/300x200/F0FDF4/14532D?text=Crispy+Corn",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Sweet Corn", quantity: "2 cups" },
      { name: "Cornflour", quantity: "1/4 cup" },
      { name: "Salt", quantity: "to taste" },
      { name: "Chaat Masala", quantity: "1 tsp" },
      { name: "Coriander Leaves", quantity: "1 tbsp" },
    ],
  },
  {
    id: 106,
    name: "Stuffed Mushrooms",
    description:
      "Mushroom caps stuffed with cheese, garlic, and herbs, baked to perfection.",
    image: "https://placehold.co/300x200/FEF9C3/854D0E?text=Stuffed+Mushrooms",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Button Mushrooms", quantity: "200g" },
      { name: "Cheese", quantity: "1/2 cup grated" },
      { name: "Garlic", quantity: "4 cloves minced" },
      { name: "Olive Oil", quantity: "1 tbsp" },
      { name: "Parsley", quantity: "1 tbsp" },
    ],
  },
  {
    id: 107,
    name: "Mutton Shami Kebab",
    description:
      "Tender and flavorful mutton kebabs made with ground meat and spices.",
    image: "https://placehold.co/300x200/FDE2E4/7F1D1D?text=Mutton+Shami+Kebab",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Mutton Mince", quantity: "500g" },
      { name: "Chana Dal", quantity: "1/2 cup boiled" },
      { name: "Onions", quantity: "2 medium" },
      { name: "Green Chilies", quantity: "3 chopped" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
    ],
  },
  {
    id: 108,
    name: "Dahi Ke Kebab",
    description: "Yogurt-based kebabs with a creamy texture and subtle spices.",
    image: "https://placehold.co/300x200/E0F2FE/1E40AF?text=Dahi+Ke+Kebab",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Hung Curd", quantity: "1 cup" },
      { name: "Paneer", quantity: "100g" },
      { name: "Green Chilies", quantity: "2 chopped" },
      { name: "Coriander Leaves", quantity: "2 tbsp" },
      { name: "Cornflour", quantity: "2 tbsp" },
    ],
  },
  {
    id: 109,
    name: "Chicken Popcorn",
    description:
      "Bite-sized chicken pieces coated in seasoned batter and deep fried.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Chicken+Popcorn",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Breast", quantity: "300g" },
      { name: "Cornflour", quantity: "1/2 cup" },
      { name: "Paprika", quantity: "1 tsp" },
      { name: "Garlic Powder", quantity: "1 tsp" },
      { name: "Salt", quantity: "to taste" },
    ],
  },
  {
    id: 110,
    name: "Paneer Pakora",
    description:
      "Paneer slices coated with spiced gram flour batter and deep fried.",
    image: "https://placehold.co/300x200/FEE2E2/7F1D1D?text=Paneer+Pakora",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Besan (Gram Flour)", quantity: "1 cup" },
      { name: "Salt", quantity: "to taste" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Ajwain", quantity: "1/2 tsp" },
    ],
  },

  // ========================== MAIN COURSE ==========================
  {
    id: 201,
    name: "Hyderabadi Biryani",
    description:
      "Aromatic rice cooked with layers of marinated chicken and fragrant spices.",
    image: "https://placehold.co/300x200/FEF3C7/78350F?text=Hyderabadi+Biryani",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Basmati Rice", quantity: "2 cups" },
      { name: "Chicken", quantity: "500g" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Fried Onions", quantity: "1/2 cup" },
      { name: "Biryani Masala", quantity: "2 tbsp" },
      { name: "Saffron", quantity: "pinch" },
    ],
  },
  {
    id: 202,
    name: "Chole Bhature",
    description:
      "Tangy and spicy chickpeas served with deep-fried fluffy bread.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Chole+Bhature",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Chickpeas", quantity: "1 cup" },
      { name: "Onion", quantity: "1 large" },
      { name: "Tomato", quantity: "2 medium" },
      { name: "Bhature Dough", quantity: "for 6 pieces" },
      { name: "Chole Masala", quantity: "2 tbsp" },
    ],
  },
  {
    id: 203,
    name: "Mutton Rogan Josh",
    description:
      "A rich Kashmiri curry with tender pieces of mutton and aromatic spices.",
    image: "https://placehold.co/300x200/FECACA/7F1D1D?text=Mutton+Rogan+Josh",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Mutton", quantity: "500g" },
      { name: "Onions", quantity: "2 sliced" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Kashmiri Chili Powder", quantity: "1 tbsp" },
      { name: "Whole Spices", quantity: "2 tbsp" },
    ],
  },
  {
    id: 204,
    name: "Paneer Lababdar",
    description:
      "Paneer cooked in a creamy, rich tomato-based gravy with spices.",
    image: "https://placehold.co/300x200/FEE2E2/7C2D12?text=Paneer+Lababdar",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "250g" },
      { name: "Tomato Puree", quantity: "1 cup" },
      { name: "Cream", quantity: "1/2 cup" },
      { name: "Onion", quantity: "1 large" },
      { name: "Cashew Paste", quantity: "3 tbsp" },
    ],
  },
  {
    id: 205,
    name: "Goan Fish Curry",
    description: "A tangy coconut-based curry with fresh fish and Goan spices.",
    image: "https://placehold.co/300x200/CCFBF1/164E63?text=Goan+Fish+Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish", quantity: "500g" },
      { name: "Coconut Milk", quantity: "1 cup" },
      { name: "Tamarind", quantity: "1 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Curry Leaves", quantity: "8-10 leaves" },
    ],
  },

  // ========================== DESSERTS ==========================
  {
    id: 301,
    name: "Rasmalai",
    description:
      "Soft paneer balls soaked in thickened saffron milk with nuts.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Rasmalai",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Milk", quantity: "1 liter" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Cardamom", quantity: "1 tsp" },
      { name: "Saffron", quantity: "few strands" },
    ],
  },
  {
    id: 302,
    name: "Carrot Halwa",
    description:
      "A rich dessert made with grated carrots, milk, ghee, and nuts.",
    image: "https://placehold.co/300x200/FFE4E6/881337?text=Carrot+Halwa",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Carrots", quantity: "500g" },
      { name: "Milk", quantity: "1 liter" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Ghee", quantity: "4 tbsp" },
      { name: "Cashews", quantity: "2 tbsp" },
    ],
  },
  {
    id: 303,
    name: "Cheesecake",
    description:
      "Creamy cheesecake with a buttery biscuit base and berry topping.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Cheesecake",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Cream Cheese", quantity: "300g" },
      { name: "Sugar", quantity: "1/2 cup" },
      { name: "Butter", quantity: "100g" },
      { name: "Biscuits", quantity: "200g" },
      { name: "Berry Compote", quantity: "1/2 cup" },
    ],
  },

  // ========================== SIDES ==========================
  {
    id: 401,
    name: "Masala Papad",
    description:
      "Crispy papad topped with onions, tomatoes, and spicy masala mix.",
    image: "https://placehold.co/300x200/FEE2E2/7F1D1D?text=Masala+Papad",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Papad", quantity: "2 pieces" },
      { name: "Onion", quantity: "1 small" },
      { name: "Tomato", quantity: "1 small" },
      { name: "Chaat Masala", quantity: "1 tsp" },
      { name: "Coriander Leaves", quantity: "1 tbsp" },
    ],
  },
  {
    id: 402,
    name: "French Fries",
    description:
      "Crispy golden fries seasoned with salt and pepper, a universal favorite.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=French+Fries",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Potatoes", quantity: "4 medium" },
      { name: "Salt", quantity: "to taste" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Oil", quantity: "for frying" },
    ],
  },
  {
    id: 501,
    name: "Tandoori Chicken",
    description:
      "Classic Indian starter with chicken marinated in yogurt and spices, roasted in a tandoor.",
    image: "https://placehold.co/300x200/FEE2E2/7F1D1D?text=Tandoori+Chicken",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Legs", quantity: "4 pieces" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Ginger Garlic Paste", quantity: "2 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tbsp" },
      { name: "Lemon Juice", quantity: "2 tbsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
    ],
  },
  {
    id: 502,
    name: "Fish Amritsari",
    description:
      "Crispy, deep-fried fish fritters coated with gram flour and Indian spices.",
    image: "https://placehold.co/300x200/FEF9C3/854D0E?text=Fish+Amritsari",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish Fillets", quantity: "300g" },
      { name: "Gram Flour", quantity: "1/2 cup" },
      { name: "Carom Seeds", quantity: "1 tsp" },
      { name: "Lemon Juice", quantity: "2 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Salt", quantity: "to taste" },
    ],
  },
  {
    id: 503,
    name: "Prawn Tempura",
    description:
      "Crispy fried prawns coated with a light Japanese tempura batter.",
    image: "https://placehold.co/300x200/E0F2FE/1E40AF?text=Prawn+Tempura",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Prawns", quantity: "250g" },
      { name: "Tempura Flour", quantity: "1 cup" },
      { name: "Cold Water", quantity: "1/2 cup" },
      { name: "Soy Sauce", quantity: "1 tbsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Oil", quantity: "for frying" },
    ],
  },
  {
    id: 504,
    name: "Chicken Malai Tikka",
    description:
      "Soft and creamy chicken pieces marinated with cream and mild spices.",
    image:
      "https://placehold.co/300x200/FDE68A/78350F?text=Chicken+Malai+Tikka",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Breast", quantity: "500g" },
      { name: "Fresh Cream", quantity: "1/2 cup" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Green Chili Paste", quantity: "1 tsp" },
      { name: "Lemon Juice", quantity: "2 tbsp" },
      { name: "Salt", quantity: "to taste" },
    ],
  },
  {
    id: 505,
    name: "Mutton Galouti Kebab",
    description:
      "Delicate, melt-in-the-mouth kebabs made from minced mutton and aromatic spices.",
    image:
      "https://placehold.co/300x200/FECACA/7F1D1D?text=Mutton+Galouti+Kebab",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Minced Mutton", quantity: "500g" },
      { name: "Ginger Garlic Paste", quantity: "2 tbsp" },
      { name: "Clove Powder", quantity: "1/4 tsp" },
      { name: "Cardamom Powder", quantity: "1/2 tsp" },
      { name: "Ghee", quantity: "2 tbsp" },
      { name: "Fried Onions", quantity: "1/4 cup" },
    ],
  },

  // ========================== MAIN COURSE ==========================
  {
    id: 601,
    name: "Butter Chicken",
    description:
      "Chicken cooked in a creamy tomato-based sauce with butter and aromatic spices.",
    image: "https://placehold.co/300x200/FEE2E2/7C2D12?text=Butter+Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Tomato Puree", quantity: "1 cup" },
      { name: "Butter", quantity: "100g" },
      { name: "Cream", quantity: "1/2 cup" },
      { name: "Garam Masala", quantity: "1 tsp" },
      { name: "Kasuri Methi", quantity: "1 tbsp" },
    ],
  },
  {
    id: 602,
    name: "Kerala Fish Curry",
    description:
      "A spicy, tangy curry with fresh fish cooked in coconut milk and curry leaves.",
    image: "https://placehold.co/300x200/CCFBF1/164E63?text=Kerala+Fish+Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish", quantity: "500g" },
      { name: "Coconut Milk", quantity: "1 cup" },
      { name: "Curry Leaves", quantity: "10 leaves" },
      { name: "Green Chilies", quantity: "3 sliced" },
      { name: "Tamarind Paste", quantity: "1 tbsp" },
      { name: "Mustard Seeds", quantity: "1 tsp" },
    ],
  },
  {
    id: 603,
    name: "Mutton Korma",
    description:
      "Slow-cooked mutton curry made with yogurt and a blend of traditional spices.",
    image: "https://placehold.co/300x200/FECACA/7F1D1D?text=Mutton+Korma",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Mutton", quantity: "500g" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Onion", quantity: "2 large sliced" },
      { name: "Ginger Garlic Paste", quantity: "2 tbsp" },
      { name: "Cinnamon", quantity: "1 stick" },
      { name: "Cardamom", quantity: "2 pods" },
    ],
  },
  {
    id: 604,
    name: "Chicken Chettinad",
    description:
      "A fiery South Indian chicken curry with roasted spices and coconut.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Chicken+Chettinad",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Onion", quantity: "2 medium" },
      { name: "Tomato", quantity: "2 medium" },
      { name: "Coconut", quantity: "1/2 cup grated" },
      { name: "Red Chilies", quantity: "3 dried" },
      { name: "Curry Leaves", quantity: "10 leaves" },
    ],
  },
  {
    id: 605,
    name: "Prawn Masala",
    description:
      "Juicy prawns cooked in a rich masala gravy with onions and spices.",
    image: "https://placehold.co/300x200/E0F2FE/1E40AF?text=Prawn+Masala",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Prawns", quantity: "400g" },
      { name: "Onions", quantity: "2 finely chopped" },
      { name: "Tomatoes", quantity: "2 pureed" },
      { name: "Ginger Garlic Paste", quantity: "1 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
    ],
  },
  {
    id: 606,
    name: "Egg Curry",
    description:
      "Boiled eggs simmered in a spicy and tangy onion-tomato gravy.",
    image: "https://placehold.co/300x200/FEF3C7/78350F?text=Egg+Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Boiled Eggs", quantity: "6 pieces" },
      { name: "Onions", quantity: "2 sliced" },
      { name: "Tomatoes", quantity: "2 pureed" },
      { name: "Curry Powder", quantity: "1 tsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Coriander Leaves", quantity: "2 tbsp" },
    ],
  },

  // ========================== SIDES ==========================
  {
    id: 701,
    name: "Chicken Fried Rice",
    description:
      "Stir-fried rice with chicken, veggies, and soy sauce for a flavorful side dish.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Chicken+Fried+Rice",
    mealType: "SIDES",
    type: "NON-VEG",
    ingredients: [
      { name: "Cooked Rice", quantity: "3 cups" },
      { name: "Chicken", quantity: "200g diced" },
      { name: "Carrots", quantity: "1/2 cup diced" },
      { name: "Spring Onions", quantity: "1/4 cup chopped" },
      { name: "Soy Sauce", quantity: "2 tbsp" },
      { name: "Egg", quantity: "1 beaten" },
    ],
  },
  {
    id: 702,
    name: "Prawn Fried Rice",
    description: "Fragrant rice stir-fried with prawns and Asian spices.",
    image: "https://placehold.co/300x200/E0F2FE/1E40AF?text=Prawn+Fried+Rice",
    mealType: "SIDES",
    type: "NON-VEG",
    ingredients: [
      { name: "Cooked Rice", quantity: "3 cups" },
      { name: "Prawns", quantity: "200g" },
      { name: "Green Beans", quantity: "1/4 cup" },
      { name: "Garlic", quantity: "3 cloves minced" },
      { name: "Soy Sauce", quantity: "2 tbsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
    ],
  },
  {
    id: 703,
    name: "Chicken Lollipop",
    description:
      "Frenched chicken wings coated in a spicy batter and deep fried.",
    image: "https://placehold.co/300x200/FECACA/7F1D1D?text=Chicken+Lollipop",
    mealType: "SIDES",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Drumettes", quantity: "10 pieces" },
      { name: "Cornflour", quantity: "1/2 cup" },
      { name: "Red Chili Paste", quantity: "1 tbsp" },
      { name: "Garlic", quantity: "1 tbsp minced" },
      { name: "Soy Sauce", quantity: "1 tbsp" },
      { name: "Salt", quantity: "to taste" },
    ],
  },
  {
    id: 704,
    name: "Keema Samosa",
    description: "Crispy samosas filled with spicy minced mutton filling.",
    image: "https://placehold.co/300x200/FDE68A/78350F?text=Keema+Samosa",
    mealType: "SIDES",
    type: "NON-VEG",
    ingredients: [
      { name: "Mutton Keema", quantity: "300g" },
      { name: "Onions", quantity: "1 finely chopped" },
      { name: "Green Chilies", quantity: "2 finely chopped" },
      { name: "Coriander Leaves", quantity: "2 tbsp" },
      { name: "Samosa Wrappers", quantity: "10 pieces" },
      { name: "Oil", quantity: "for frying" },
    ],
  },
];
export default mockDishes;
