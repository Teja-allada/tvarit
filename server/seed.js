const { pool } = require('./db');
require('dotenv').config();

// High-Fidelity Recipes with Complete Ingredient Lists & Detailed Steps
const recipes = [
    {
        title: "Butter Chicken (Murgh Makhani)",
        description: "Tender chicken pieces marinated in yogurt and spices, cooked in a rich, creamy tomato sauce with butter and cashews. A North Indian classic.",
        base_servings: 4,
        steps: [
            "Cut chicken breast into 1-inch cubes.",
            "In a bowl, mix yogurt, ginger-garlic paste, red chili powder, salt, and lemon juice.",
            "Add chicken pieces to the marinade and refrigerate for at least 30 minutes (preferably 2 hours).",
            "Heat 1 tbsp oil in a pan and seal the chicken pieces until lightly browned. Set aside.",
            "In the same pan, add butter and sauté whole spices (cardamom, cloves, cinnamon).",
            "Add chopped tomatoes, cashews, and cook until tomatoes are soft and mushy.",
            "Let the mixture cool, then blend into a smooth puree.",
            "Strain the puree back into the pan for a silky texture.",
            "Add cream, sugar, and kasuri methi (fenugreek leaves). Simmer for 5-10 minutes.",
            "Add the cooked chicken pieces and simmer for another 5 minutes.",
            "Garnish with a swirl of fresh cream and chopped coriander."
        ],
        image_url: "/images/butter_chicken.png",
        ingredients: [
            { name: "Chicken Breast", unit: "grams", cost_per_unit: 0.35, quantity: 800, category: "Meat" },
            { name: "Yogurt (Curd)", unit: "cups", cost_per_unit: 10.00, quantity: 0.5, category: "Dairy" },
            { name: "Ginger Garlic Paste", unit: "tbsp", cost_per_unit: 5.00, quantity: 2, category: "Condiment" },
            { name: "Kashmiri Red Chili Powder", unit: "tsp", cost_per_unit: 3.00, quantity: 2, category: "Spice" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 1.5, category: "Spice" },
            { name: "Lemon Juice", unit: "tbsp", cost_per_unit: 2.00, quantity: 1, category: "Vegetable" },
            { name: "Butter", unit: "grams", cost_per_unit: 0.60, quantity: 100, category: "Dairy" },
            { name: "Oil", unit: "tbsp", cost_per_unit: 2.00, quantity: 2, category: "Liquid" },
            { name: "Tomatoes", unit: "pcs", cost_per_unit: 5.00, quantity: 5, category: "Vegetable" },
            { name: "Cashews", unit: "grams", cost_per_unit: 1.20, quantity: 30, category: "Nut" },
            { name: "Green Cardamom", unit: "pcs", cost_per_unit: 2.00, quantity: 3, category: "Spice" },
            { name: "Cloves", unit: "pcs", cost_per_unit: 1.00, quantity: 4, category: "Spice" },
            { name: "Cinnamon Stick", unit: "inch", cost_per_unit: 5.00, quantity: 1, category: "Spice" },
            { name: "Fresh Cream", unit: "tbsp", cost_per_unit: 5.00, quantity: 4, category: "Dairy" },
            { name: "Sugar", unit: "tsp", cost_per_unit: 0.10, quantity: 1, category: "Grocery" },
            { name: "Kasuri Methi (Dried Fenugreek)", unit: "tsp", cost_per_unit: 2.00, quantity: 1, category: "Spice" },
            { name: "Coriander Leaves", unit: "bunch", cost_per_unit: 10.00, quantity: 0.25, category: "Vegetable" }
        ]
    },
    {
        title: "Masala Dosa",
        description: "Thin, crispy fermented rice crepes stuffed with a savory spiced potato filling. Served with coconut chutney and sambar.",
        base_servings: 4,
        steps: [
            "Wash and soak rice and urad dal separately for 4-6 hours.",
            "Grind them into a smooth batter and let it ferment overnight (8-10 hours).",
            "Boil potatoes until soft, peel, and mash them roughly.",
            "Heat oil in a pan. Add mustard seeds, urad dal, and curry leaves.",
            "Add sliced onions and green chilies. Sauté until translucent.",
            "Add turmeric powder and salt.",
            "Add mashed potatoes and mix well. Cook for 2-3 minutes.",
            "Add chopped coriander leaves to the masala.",
            "Heat a tawa (griddle). Pour a ladle of batter and spread it thin in circles.",
            "Drizzle oil or ghee around the edges and cook until golden brown.",
            "Place a portion of potato masala in the center and fold the dosa."
        ],
        image_url: "/images/masala_dosa.png",
        ingredients: [
            { name: "Dosa Rice", unit: "cups", cost_per_unit: 15.00, quantity: 2, category: "Grain" },
            { name: "Urad Dal (Split Black Gram)", unit: "cups", cost_per_unit: 20.00, quantity: 0.5, category: "Grain" },
            { name: "Fenugreek Seeds", unit: "tsp", cost_per_unit: 0.50, quantity: 0.5, category: "Spice" },
            { name: "Potatoes", unit: "grams", cost_per_unit: 0.04, quantity: 500, category: "Vegetable" },
            { name: "Onion", unit: "pcs", cost_per_unit: 5.00, quantity: 3, category: "Vegetable" },
            { name: "Green Chili", unit: "pcs", cost_per_unit: 2.00, quantity: 4, category: "Spice" },
            { name: "Ginger", unit: "inch", cost_per_unit: 2.00, quantity: 1, category: "Vegetable" },
            { name: "Mustard Seeds", unit: "tsp", cost_per_unit: 1.00, quantity: 1, category: "Spice" },
            { name: "Turmeric Powder", unit: "tsp", cost_per_unit: 2.00, quantity: 0.5, category: "Spice" },
            { name: "Curry Leaves", unit: "sprig", cost_per_unit: 2.00, quantity: 2, category: "Spice" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 2, category: "Spice" },
            { name: "Oil", unit: "tbsp", cost_per_unit: 2.00, quantity: 4, category: "Liquid" },
            { name: "Water", unit: "cups", cost_per_unit: 0.00, quantity: 2, category: "Liquid" },
            { name: "Coriander Leaves", unit: "bunch", cost_per_unit: 10.00, quantity: 0.25, category: "Vegetable" }
        ]
    },
    {
        title: "Hyderabadi Chicken Biryani",
        description: "A world-famous rice dish where marinated chicken and aromatic basmati rice are slow-cooked together 'dum' style.",
        base_servings: 6,
        steps: [
            "Wash and soak basmati rice for 30 minutes.",
            "Marinate chicken with yogurt, ginger-garlic paste, biryani masala, red chili powder, turmeric, and salt.",
            "Add fried onions (birista), chopped mint, and coriander to the marinade. Let it sit for 1 hour.",
            "Boil 2 liters of water with whole spices (bay leaf, cloves, cardamom, cinnamon) and salt.",
            "Add rice to boiling water and cook until 70% done. Drain the water.",
            "In a heavy-bottomed pot, layer the marinated chicken at the bottom.",
            "Layer the par-cooked rice over the chicken.",
            "Sprinkle saffron milk, ghee, and remaining fried onions on top.",
            "Seal the pot with dough or a tight lid to trap steam.",
            "Cook on high heat for 5 minutes, then low heat for 20 minutes.",
            "Let it rest for 10 minutes before opening and serving."
        ],
        image_url: "/images/chicken_biryani.png",
        ingredients: [
            { name: "Basmati Rice", unit: "grams", cost_per_unit: 0.12, quantity: 750, category: "Grain" },
            { name: "Chicken", unit: "grams", cost_per_unit: 0.30, quantity: 1000, category: "Meat" },
            { name: "Yogurt", unit: "cups", cost_per_unit: 30.00, quantity: 1.5, category: "Dairy" },
            { name: "Onions (for frying)", unit: "pcs", cost_per_unit: 5.00, quantity: 4, category: "Vegetable" },
            { name: "Ginger Garlic Paste", unit: "tbsp", cost_per_unit: 5.00, quantity: 3, category: "Condiment" },
            { name: "Mint Leaves", unit: "bunch", cost_per_unit: 10.00, quantity: 0.5, category: "Vegetable" },
            { name: "Coriander Leaves", unit: "bunch", cost_per_unit: 10.00, quantity: 0.5, category: "Vegetable" },
            { name: "Green Chili", unit: "pcs", cost_per_unit: 2.00, quantity: 4, category: "Spice" },
            { name: "Biryani Masala", unit: "tbsp", cost_per_unit: 10.00, quantity: 2, category: "Spice" },
            { name: "Red Chili Powder", unit: "tsp", cost_per_unit: 3.00, quantity: 1, category: "Spice" },
            { name: "Turmeric Powder", unit: "tsp", cost_per_unit: 2.00, quantity: 0.5, category: "Spice" },
            { name: "Saffron", unit: "grams", cost_per_unit: 300.00, quantity: 0.25, category: "Spice" },
            { name: "Milk", unit: "cups", cost_per_unit: 10.00, quantity: 0.25, category: "Dairy" },
            { name: "Ghee", unit: "tbsp", cost_per_unit: 15.00, quantity: 4, category: "Dairy" },
            { name: "Oil", unit: "cups", cost_per_unit: 20.00, quantity: 0.5, category: "Liquid" },
            { name: "Salt", unit: "tbsp", cost_per_unit: 1.00, quantity: 2, category: "Spice" },
            { name: "Whole Spices Mix (Bay Leaf, Cinnamon, etc.)", unit: "pack", cost_per_unit: 50.00, quantity: 1, category: "Spice" }
        ]
    },
    {
        title: "Paneer Tikka Masala",
        description: "Smoky grilled paneer cubes simmered in a rich, spicy, and creamy tomato-onion gravy.",
        base_servings: 4,
        steps: [
            "Cut paneer, onions, and capsicum into cubes.",
            "Mix yogurt, gram flour (besan), and spices (chili, turmeric, cumin, coriander) to make a marinade.",
            "Coat paneer and veggies in the marinade and let sit for 30 mins.",
            "Thread onto skewers or place on a baking tray.",
            "Grill in oven or on a tawa until charred marks appear.",
            "For gravy: Heat oil, add cumin seeds and chopped onions. Sauté until brown.",
            "Add ginger-garlic paste and tomato puree. Cook until oil separates.",
            "Add cashew paste, water, salt, and simmering.",
            "Add the grilled paneer and veggies to the gravy.",
            "Finish with fresh cream and dried fenugreek leaves (kasuri methi)."
        ],
        image_url: "/images/paneer_tikka_masala.png",
        ingredients: [
            { name: "Paneer", unit: "grams", cost_per_unit: 0.45, quantity: 500, category: "Dairy" },
            { name: "Yogurt", unit: "cups", cost_per_unit: 20.00, quantity: 1, category: "Dairy" },
            { name: "Capsicum (Green Bell Pepper)", unit: "pcs", cost_per_unit: 10.00, quantity: 2, category: "Vegetable" },
            { name: "Onion", unit: "pcs", cost_per_unit: 5.00, quantity: 3, category: "Vegetable" },
            { name: "Tomato", unit: "pcs", cost_per_unit: 6.00, quantity: 4, category: "Vegetable" },
            { name: "Gram Flour (Besan)", unit: "tbsp", cost_per_unit: 2.00, quantity: 2, category: "Grain" },
            { name: "Ginger Garlic Paste", unit: "tbsp", cost_per_unit: 5.00, quantity: 2, category: "Condiment" },
            { name: "Cashews", unit: "grams", cost_per_unit: 1.20, quantity: 40, category: "Nut" },
            { name: "Red Chili Powder", unit: "tsp", cost_per_unit: 3.00, quantity: 2, category: "Spice" },
            { name: "Coriander Powder", unit: "tsp", cost_per_unit: 2.00, quantity: 1, category: "Spice" },
            { name: "Amchur (Mango Powder)", unit: "tsp", cost_per_unit: 2.00, quantity: 0.5, category: "Spice" },
            { name: "Fresh Cream", unit: "tbsp", cost_per_unit: 5.00, quantity: 3, category: "Dairy" },
            { name: "Kasuri Methi", unit: "tsp", cost_per_unit: 2.00, quantity: 1, category: "Spice" },
            { name: "Oil", unit: "tbsp", cost_per_unit: 2.00, quantity: 4, category: "Liquid" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 1.5, category: "Spice" }
        ]
    },
    {
        title: "Idli Sambar",
        description: "Soft, fluffy steamed rice cakes served with a flavorful lentil and vegetable stew made with tamarind.",
        base_servings: 4,
        steps: [
            "For Idli: Make a fermented batter with rice and urad dal (or use store-bought).",
            "Grease idli molds with oil and pour batter.",
            "Steam for 10-12 minutes until fluffy. Set aside.",
            "For Sambar: Boil toor dal with water and turmeric until mushy.",
            "Soak tamarind in warm water and extract the juice.",
            "In a pot, boil vegetables (drumstick, carrot, pumpkin) with tamarind water and salt.",
            "Add sambar powder and cooked dal. Mix well.",
            "Simmer for 5-10 minutes.",
            "Temper with hot oil, mustard seeds, dry red chilies, and curry leaves.",
            "Pour tempering over the sambar and serve with hot idlis."
        ],
        image_url: "/images/idli_sambar.png",
        ingredients: [
            { name: "Idli Batter", unit: "kg", cost_per_unit: 60.00, quantity: 1, category: "Grain" },
            { name: "Toor Dal", unit: "grams", cost_per_unit: 0.15, quantity: 200, category: "Grain" },
            { name: "Drumstick", unit: "pcs", cost_per_unit: 10.00, quantity: 1, category: "Vegetable" },
            { name: "Carrot", unit: "pcs", cost_per_unit: 5.00, quantity: 1, category: "Vegetable" },
            { name: "Pumpkin/Squash", unit: "grams", cost_per_unit: 0.05, quantity: 100, category: "Vegetable" },
            { name: "Tamarind", unit: "grams", cost_per_unit: 0.20, quantity: 30, category: "Spice" },
            { name: "Sambar Powder", unit: "tbsp", cost_per_unit: 8.00, quantity: 2, category: "Spice" },
            { name: "Mustard Seeds", unit: "tsp", cost_per_unit: 1.00, quantity: 1, category: "Spice" },
            { name: "Dried Red Chili", unit: "pcs", cost_per_unit: 2.00, quantity: 3, category: "Spice" },
            { name: "Curry Leaves", unit: "sprig", cost_per_unit: 2.00, quantity: 2, category: "Spice" },
            { name: "Oil", unit: "tbsp", cost_per_unit: 2.00, quantity: 2, category: "Liquid" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 2, category: "Spice" },
            { name: "Turmeric Powder", unit: "tsp", cost_per_unit: 2.00, quantity: 0.5, category: "Spice" }
        ]
    },
    {
        title: "Palak Paneer",
        description: "A nutritious and delicious dish consisting of paneer (cottage cheese) in a thick paste made from puréed spinach.",
        base_servings: 4,
        steps: [
            "Blanch spinach leaves in boiling water for 2 minutes, then transfer to ice water (to keep color green).",
            "Blend spinach with green chilies into a smooth paste.",
            "Heat oil/ghee in a pan. Add cumin seeds and chopped garlic.",
            "Add chopped onions and sauté until translucent.",
            "Add chopped tomatoes and cook until soft.",
            "Add turmeric, red chili powder, and coriander powder.",
            "Pour in the spinach puree and cook for 2-3 minutes.",
            "Stir in the paneer cubes and fresh cream.",
            "Simmer for 2 minutes. Sprinkle garam masala.",
            "Serve hot with roti or naan."
        ],
        image_url: "/images/palak_paneer.png",
        ingredients: [
            { name: "Spinach (Palak)", unit: "bunch", cost_per_unit: 20.00, quantity: 3, category: "Vegetable" },
            { name: "Paneer", unit: "grams", cost_per_unit: 0.45, quantity: 400, category: "Dairy" },
            { name: "Onion", unit: "pcs", cost_per_unit: 5.00, quantity: 2, category: "Vegetable" },
            { name: "Tomato", unit: "pcs", cost_per_unit: 6.00, quantity: 2, category: "Vegetable" },
            { name: "Garlic", unit: "clove", cost_per_unit: 1.00, quantity: 6, category: "Vegetable" },
            { name: "Green Chili", unit: "pcs", cost_per_unit: 2.00, quantity: 3, category: "Spice" },
            { name: "Ginger", unit: "inch", cost_per_unit: 2.00, quantity: 1, category: "Vegetable" },
            { name: "Cumin Seeds", unit: "tsp", cost_per_unit: 1.50, quantity: 1, category: "Spice" },
            { name: "Fresh Cream", unit: "tbsp", cost_per_unit: 5.00, quantity: 3, category: "Dairy" },
            { name: "Garam Masala", unit: "tsp", cost_per_unit: 4.00, quantity: 0.5, category: "Spice" },
            { name: "Oil", unit: "tbsp", cost_per_unit: 2.00, quantity: 2, category: "Liquid" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 1.5, category: "Spice" }
        ]
    },
    {
        title: "Chole Bhature",
        description: "A popular Punjabi dish featuring spicy chickpea curry (Chole) and fried leavened bread (Bhature).",
        base_servings: 2,
        steps: [
            "Soak chickpeas overnight.",
            "Pressure cook chickpeas with tea bags (for color) and whole spices until soft.",
            "Heat oil in a pan. Sauté chopped onions until golden brown.",
            "Add ginger-garlic paste and tomato puree. Cook until oil separates.",
            "Add chole masala, red chili powder, and salt.",
            "Add boiled chickpeas and some water using a masher to thicken gravy.",
            "Simmer for 15 minutes.",
            "For Bhature: Knead maida, yogurt, salt, and baking powder into a soft dough. Rest for 2 hours.",
            "Roll into oval shapes and deep fry in hot oil until puffed.",
            "Serve hot with pickled onions."
        ],
        image_url: "/images/chole_bhature.png",
        ingredients: [
            { name: "Chickpeas (Kabuli Chana)", unit: "grams", cost_per_unit: 0.12, quantity: 250, category: "Grain" },
            { name: "Maida (Refined Flour)", unit: "grams", cost_per_unit: 0.05, quantity: 300, category: "Grain" },
            { name: "Yogurt", unit: "cups", cost_per_unit: 20.00, quantity: 0.25, category: "Dairy" },
            { name: "Onion", unit: "pcs", cost_per_unit: 5.00, quantity: 3, category: "Vegetable" },
            { name: "Tomato", unit: "pcs", cost_per_unit: 6.00, quantity: 3, category: "Vegetable" },
            { name: "Ginger Garlic Paste", unit: "tbsp", cost_per_unit: 5.00, quantity: 2, category: "Condiment" },
            { name: "Chole Masala", unit: "tbsp", cost_per_unit: 10.00, quantity: 2, category: "Spice" },
            { name: "Tea Bags (for color - optional)", unit: "pcs", cost_per_unit: 5.00, quantity: 1, category: "Grocery" },
            { name: "Oil", unit: "cups", cost_per_unit: 40.00, quantity: 2, category: "Liquid" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 2, category: "Spice" },
            { name: "Baking Powder", unit: "tsp", cost_per_unit: 5.00, quantity: 0.5, category: "Grocery" }
        ]
    },
    {
        title: "Dal Makhani",
        description: "Whole black lentils and kidney beans cooked overnight with butter and cream for a rich, velvety texture.",
        base_servings: 4,
        steps: [
            "Wash and soak whole urad dal and kidney beans (rajma) overnight.",
            "Pressure cook them with water and salt until very soft.",
            "Heat butter in a large pot. Add ginger-garlic paste and sauté.",
            "Add tomato puree and cook until butter separates.",
            "Add red chili powder and the cooked lentils.",
            "Add water and simmer on low heat for at least 45 minutes (mash slightly against the pot).",
            "Add cream and butter generously.",
            "Simmer for another 15 minutes.",
            "Garnish with more cream and serve with naan."
        ],
        image_url: "/images/dal_makhani.png",
        ingredients: [
            { name: "Whole Black Urad Dal", unit: "grams", cost_per_unit: 0.15, quantity: 250, category: "Grain" },
            { name: "Kidney Beans (Rajma)", unit: "grams", cost_per_unit: 0.15, quantity: 50, category: "Grain" },
            { name: "Butter", unit: "grams", cost_per_unit: 0.60, quantity: 150, category: "Dairy" },
            { name: "Fresh Cream", unit: "cups", cost_per_unit: 60.00, quantity: 0.5, category: "Dairy" },
            { name: "Tomato Puree", unit: "cups", cost_per_unit: 40.00, quantity: 1, category: "Liquid" },
            { name: "Ginger Garlic Paste", unit: "tbsp", cost_per_unit: 5.00, quantity: 2, category: "Condiment" },
            { name: "Kashmiri Red Chili Powder", unit: "tsp", cost_per_unit: 3.00, quantity: 1, category: "Spice" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 1.5, category: "Spice" }
        ]
    },
    {
        title: "Kerala Fish Curry",
        description: "A fiery red fish curry made with kudampuli (Goraka/Kokum) and coconut oil. A signature dish from Kerala.",
        base_servings: 4,
        steps: [
            "Clean fish pieces and keep aside.",
            "Soak kudampuli in ½ cup warm water.",
            "Make a paste of ginger and garlic.",
            "Heat coconut oil in a clay pot (manchatti).",
            "Add mustard seeds, fenugreek seeds, and curry leaves.",
            "Add sliced onions, ginger-garlic paste, and green chilies. Sauté until onions brown.",
            "Lower heat, add turmeric, coriander, and plenty of red chili powder.",
            "Add water and the soaked kudampuli. Bring to a boil.",
            "Add fish pieces. Swirl the pot (do not stir with spoon to avoid breaking fish).",
            "Cover and cook for 15 minutes until fish is done.",
            "Drizzle raw coconut oil on top and let it rest for 1 hour before serving."
        ],
        image_url: "/images/fish_curry.png",
        ingredients: [
            { name: "Seer Fish (or King Fish)", unit: "grams", cost_per_unit: 0.70, quantity: 500, category: "Meat" },
            { name: "Kudampuli (Kokum)", unit: "pcs", cost_per_unit: 5.00, quantity: 3, category: "Spice" },
            { name: "Coconut Oil", unit: "tbsp", cost_per_unit: 10.00, quantity: 3, category: "Liquid" },
            { name: "Small Onions (Shallots)", unit: "grams", cost_per_unit: 0.10, quantity: 100, category: "Vegetable" },
            { name: "Ginger", unit: "inch", cost_per_unit: 2.00, quantity: 1, category: "Vegetable" },
            { name: "Garlic", unit: "clove", cost_per_unit: 1.00, quantity: 6, category: "Vegetable" },
            { name: "Kashmiri Red Chili Powder", unit: "tbsp", cost_per_unit: 3.00, quantity: 2, category: "Spice" },
            { name: "Turmeric Powder", unit: "tsp", cost_per_unit: 2.00, quantity: 0.5, category: "Spice" },
            { name: "Fenugreek Seeds", unit: "tsp", cost_per_unit: 1.00, quantity: 0.25, category: "Spice" },
            { name: "Curry Leaves", unit: "sprig", cost_per_unit: 2.00, quantity: 2, category: "Spice" },
            { name: "Mustard Seeds", unit: "tsp", cost_per_unit: 1.00, quantity: 1, category: "Spice" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 1.5, category: "Spice" }
        ]
    },
    {
        title: "Gulab Jamun",
        description: "Soft, melt-in-the-mouth fried dumplings made of thickened milk, soaked in rose-flavored sugar syrup.",
        base_servings: 4,
        steps: [
            "Prepare Syrup: Boil water and sugar with cardamom pods until sticky (one-string consistency). Add rose water and keep warm.",
            "In a bowl, mix khoya (milk solids) and maida gently. Don't knead hard.",
            "Add a pinch of baking powder and milk to form a soft dough.",
            "Grease palms with ghee and make small, crack-free balls.",
            "Heat ghee in a pan on LOW heat. Slide the balls in.",
            "Fry slowly, turning often until they are uniformly golden brown.",
            "Drain and immediately drop into the warm syrup.",
            "Let them soak for at least 2 hours before serving."
        ],
        image_url: "/images/gulab_jamun.png",
        ingredients: [
            { name: "Khoya (Mawa)", unit: "grams", cost_per_unit: 0.40, quantity: 200, category: "Dairy" },
            { name: "Maida (All Purpose Flour)", unit: "tbsp", cost_per_unit: 1.00, quantity: 3, category: "Grain" },
            { name: "Sugar", unit: "cups", cost_per_unit: 20.00, quantity: 2, category: "Grocery" },
            { name: "Water", unit: "cups", cost_per_unit: 0.00, quantity: 2, category: "Liquid" },
            { name: "Green Cardamom", unit: "pcs", cost_per_unit: 2.00, quantity: 4, category: "Spice" },
            { name: "Rose Water", unit: "tsp", cost_per_unit: 5.00, quantity: 1, category: "Essence" },
            { name: "Ghee (for frying)", unit: "cups", cost_per_unit: 60.00, quantity: 2, category: "Dairy" },
            { name: "Baking Powder", unit: "pinch", cost_per_unit: 0.50, quantity: 1, category: "Grocery" }
        ]
    },
    {
        title: "Pav Bhaji",
        description: "A Mumbai street food favorite. A spicy mash of mixed vegetables served with butter-toasted bread rolls.",
        base_servings: 4,
        steps: [
            "Boil potatoes, cauliflower, carrots, and peas until very soft.",
            "Mash the vegetables completely.",
            "Heat butter in a large pan. Sauté chopped onions and capsicum.",
            "Add ginger-garlic paste and tomatoes. Cook until mushy.",
            "Add Pav Bhaji Masala, red chili powder, and salt.",
            "Add the mashed vegetables and mix well. Add water to adjust consistency.",
            "Mash everything together in the pan with a potato masher.",
            "Add a large dollop of butter and simmer for 10 minutes.",
            "Slice Pav bread, apply butter, and toast on a tawa.",
            "Serve hot garnished with chopped onions, coriander, and lemon juice."
        ],
        image_url: "/images/pav_bhaji.png",
        ingredients: [
            { name: "Potatoes", unit: "grams", cost_per_unit: 0.04, quantity: 300, category: "Vegetable" },
            { name: "Cauliflower", unit: "grams", cost_per_unit: 0.05, quantity: 200, category: "Vegetable" },
            { name: "Green Peas", unit: "grams", cost_per_unit: 0.08, quantity: 100, category: "Vegetable" },
            { name: "Carrot", unit: "pcs", cost_per_unit: 5.00, quantity: 1, category: "Vegetable" },
            { name: "Capsicum", unit: "pcs", cost_per_unit: 10.00, quantity: 1, category: "Vegetable" },
            { name: "Onion", unit: "pcs", cost_per_unit: 5.00, quantity: 3, category: "Vegetable" },
            { name: "Tomato", unit: "pcs", cost_per_unit: 6.00, quantity: 4, category: "Vegetable" },
            { name: "Butter", unit: "grams", cost_per_unit: 0.60, quantity: 150, category: "Dairy" },
            { name: "Pav Bhaji Masala", unit: "tbsp", cost_per_unit: 10.00, quantity: 2, category: "Spice" },
            { name: "Kashmiri Red Chili Powder", unit: "tsp", cost_per_unit: 3.00, quantity: 1, category: "Spice" },
            { name: "Lemon", unit: "pcs", cost_per_unit: 5.00, quantity: 2, category: "Vegetable" },
            { name: "Coriander Leaves", unit: "bunch", cost_per_unit: 10.00, quantity: 0.25, category: "Vegetable" },
            { name: "Ladi Pav (Bread Rolls)", unit: "pack", cost_per_unit: 40.00, quantity: 2, category: "Bakery" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 2, category: "Spice" }
        ]
    },
    {
        title: "Rasam Rice",
        description: "A comforting meal of steamed rice served with Rasam, a tangy, spicy, tamarind-based soup. Great for digestion.",
        base_servings: 3,
        steps: [
            "Cook rice until soft and mushy.",
            "Soak tamarind in hot water and extract 2 cups of juice.",
            "In a pot, add tamarind water, chopped tomatoes, turmeric, and salt. Boil for 10 minutes until raw smell goes.",
            "Crush garlic, black pepper, and cumin seeds coarsely.",
            "Add crushed spices and Rasam powder to the boiling pot.",
            "Boil for another 5 minutes until frothy. Don't overboil.",
            "Turn off heat. Add chopped coriander leaves.",
            "Heat ghee. Add mustard seeds, dry red chilies, and curry leaves.",
            "Pour tempting into the Rasam. Serve hot with rice and papad."
        ],
        image_url: "/images/rasam_rice.png",
        ingredients: [
            { name: "Rice", unit: "grams", cost_per_unit: 0.06, quantity: 300, category: "Grain" },
            { name: "Tamarind", unit: "grams", cost_per_unit: 0.20, quantity: 20, category: "Spice" },
            { name: "Tomato", unit: "pcs", cost_per_unit: 6.00, quantity: 2, category: "Vegetable" },
            { name: "Garlic", unit: "clove", cost_per_unit: 1.00, quantity: 6, category: "Vegetable" },
            { name: "Black Peppercorns", unit: "tsp", cost_per_unit: 3.00, quantity: 1, category: "Spice" },
            { name: "Cumin Seeds", unit: "tsp", cost_per_unit: 1.50, quantity: 1, category: "Spice" },
            { name: "Rasam Powder", unit: "tbsp", cost_per_unit: 8.00, quantity: 1, category: "Spice" },
            { name: "Mustard Seeds", unit: "tsp", cost_per_unit: 1.00, quantity: 0.5, category: "Spice" },
            { name: "Ghee", unit: "tsp", cost_per_unit: 5.00, quantity: 2, category: "Dairy" },
            { name: "Curry Leaves", unit: "sprig", cost_per_unit: 2.00, quantity: 1, category: "Spice" },
            { name: "Coriander Leaves", unit: "bunch", cost_per_unit: 10.00, quantity: 0.25, category: "Vegetable" },
            { name: "Water", unit: "cups", cost_per_unit: 0.00, quantity: 3, category: "Liquid" },
            { name: "Salt", unit: "tsp", cost_per_unit: 0.10, quantity: 1.5, category: "Spice" }
        ]
    }
];

const seed = async () => {
    try {
        console.log('Seeding started...');

        // Clear existing data to avoid duplicates or piling up
        await pool.query('TRUNCATE recipes, ingredients, recipe_ingredients RESTART IDENTITY CASCADE');

        for (const recipe of recipes) {
            // 1. Insert Recipe
            const recipeRes = await pool.query(
                'INSERT INTO recipes (title, description, steps, base_servings, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING id',
                [recipe.title, recipe.description, JSON.stringify(recipe.steps), recipe.base_servings, recipe.image_url]
            );
            const recipeId = recipeRes.rows[0].id;
            console.log(`Created: ${recipe.title}`);

            // 2. Process Ingredients
            for (const ing of recipe.ingredients) {
                let ingId;

                // Check if ingredient exists
                const existingIng = await pool.query('SELECT id FROM ingredients WHERE name = $1', [ing.name]);

                if (existingIng.rows.length > 0) {
                    ingId = existingIng.rows[0].id;
                    await pool.query('UPDATE ingredients SET category = $1 WHERE id = $2', [ing.category, ingId]);
                } else {
                    // Create ingredient
                    const newIng = await pool.query(
                        'INSERT INTO ingredients (name, unit, cost_per_unit, inventory_count, category) VALUES ($1, $2, $3, $4, $5) RETURNING id',
                        [ing.name, ing.unit, ing.cost_per_unit, 1000, ing.category]
                    );
                    ingId = newIng.rows[0].id;
                }

                // 3. Link Recipe and Ingredient
                await pool.query(
                    'INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity_per_serving) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
                    [recipeId, ingId, ing.quantity / recipe.base_servings]
                );
            }
        }

        console.log('Seeding completed successfully with High-Fidelity Data!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
};

seed();
