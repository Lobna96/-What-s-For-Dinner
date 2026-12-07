var recipes = [
  {
    id: 1,
    title: "Creamy Spaghetti Carbonara",
    subtitle: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "images/photo-1621996346565-e3dbc646d9a9.jpg",
    rating: 4.8,
    reviews: 234,
    difficulty: "Easy",
    cuisine: "Italian",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
      "1 tbsp extra virgin olive oil",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately transfer to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately topped with extra grated cheese, cracked black pepper, and fresh parsley."
    ],
    nutrition: {
      Calories: "520 kcal",
      Protein: "24g",
      Carbohydrates: "62g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "630mg"
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency.",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling.",
      "Reserve extra pasta water—it's the secret to perfect creaminess.",
      "Freshly grated cheese makes all the difference in flavor.",
      "Never add cream—authentic carbonara is made with eggs only."
    ]
  },
  {
    id: 2,
    title: "Vegetable Curry",
    subtitle: "Hearty vegetarian curry with coconut milk",
    image: "images/2.jpg",
    rating: 4.6,
    reviews: 189,
    difficulty: "Easy",
    cuisine: "Asian",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Sauté diced onion and minced garlic in oil until soft and fragrant.",
      "Stir in curry powder and cook for 1 minute until aromatic.",
      "Add potatoes, carrots, cauliflower, and chickpeas, tossing well to coat with spices.",
      "Pour in coconut milk and simmer gently until vegetables are tender and sauce thickens.",
      "Fold in fresh spinach during the last 2 minutes until wilted, then serve warm."
    ],
    nutrition: {
      Calories: "440 kcal",
      Protein: "15g",
      Carbohydrates: "54g",
      Fat: "19g",
      Fiber: "9g",
      Sodium: "540mg"
    },
    tips: [
      "Add vegetables in order of cooking time needed.",
      "Adjust curry powder amount to taste.",
      "Use full-fat coconut milk for creamier curry.",
      "Add protein like tofu or paneer if desired."
    ]
  },
  {
    id: 3,
    title: "Chicken Tikka Masala",
    subtitle: "Tender spiced chicken chunks in a rich tomato cream sauce",
    image: "images/3.jpg",
    rating: 4.8,
    reviews: 512,
    difficulty: "Intermediate",
    cuisine: "Indian",
    prepTime: 30,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "500g boneless chicken breast or thighs, cubed",
      "1/2 cup plain yogurt",
      "2 tbsp tikka masala spice blend",
      "1 cup tomato puree",
      "1/2 cup heavy cream",
      "3 cloves garlic, minced & 1 tbsp ginger",
      "Fresh cilantro and cooked basmati rice"
    ],
    instructions: [
      "Marinate chicken cubes with yogurt, half the spices, garlic, and ginger for at least 20 minutes.",
      "Sear the chicken in a hot pan until browned on the outside, then set aside.",
      "In the same pan, sauté remaining spices and add tomato puree; simmer for 10 minutes.",
      "Stir in heavy cream and return chicken to simmer gently until tender.",
      "Garnish with cilantro and serve hot with basmati rice or naan."
    ],
    nutrition: {
      Calories: "610 kcal",
      Protein: "41g",
      Carbohydrates: "24g",
      Fat: "36g",
      Fiber: "5g",
      Sodium: "890mg"
    },
    tips: [
      "Letting the chicken marinate longer gives much deeper flavor and juiciness.",
      "Lower the heat before adding heavy cream so the sauce stays smooth."
    ]
  },
  {
    id: 4,
    title: "Classic Caesar Salad",
    subtitle: "Crisp romaine lettuce with creamy dressing, parmesan, and croutons",
    image: "images/4.jpg",
    rating: 4.5,
    reviews: 218,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    prepTime: 15,
    cookTime: 5,
    servings: 2,
    ingredients: [
      "2 heads crisp romaine lettuce, chopped",
      "1/2 cup grated parmesan cheese",
      "1 cup toasted bread croutons",
      "3 tbsp mayonnaise or Greek yogurt",
      "1 tbsp lemon juice & 1 tsp Dijon mustard",
      "1 clove garlic, finely grated & black pepper"
    ],
    instructions: [
      "Wash and thoroughly dry the romaine leaves so the dressing clings well.",
      "Whisk together dressing ingredients, lemon juice, mustard, garlic, and pepper.",
      "Toss lettuce with enough dressing to lightly coat every leaf.",
      "Top with parmesan cheese and crispy croutons just before serving."
    ],
    nutrition: {
      Calories: "360 kcal",
      Protein: "12g",
      Carbohydrates: "19g",
      Fat: "26g",
      Fiber: "4g",
      Sodium: "640mg"
    },
    tips: [
      "Dry the lettuce completely with a towel or salad spinner so the salad isn't watery.",
      "Add croutons at the very last second so they stay crunchy."
    ]
  }
];

var nutritionMeta = {
  Calories: { icon: "fa-solid fa-fire", colorClass: "nut-calories" },
  Protein: { icon: "fa-solid fa-dumbbell", colorClass: "nut-protein" },
  Carbohydrates: { icon: "fa-solid fa-wheat-awn", colorClass: "nut-carbs" },
  Fat: { icon: "fa-solid fa-droplet", colorClass: "nut-fat" },
  Fiber: { icon: "fa-solid fa-seedling", colorClass: "nut-fiber" },
  Sodium: { icon: "fa-solid fa-cube", colorClass: "nut-sodium" }
};

var currentIndex = 0;
var activeTab = "ingredients";

var recipeImg = document.getElementById("recipe-img");
var recipeRating = document.getElementById("recipe-rating");
var recipeReviews = document.getElementById("recipe-reviews");
var prepTimeEl = document.getElementById("prep-time");
var cookTimeEl = document.getElementById("cook-time");
var servingsEl = document.getElementById("servings");
var difficultyEl = document.getElementById("recipe-difficulty");
var cuisineEl = document.getElementById("recipe-cuisine");
var titleEl = document.getElementById("recipe-title");
var subtitleEl = document.getElementById("recipe-subtitle");
var prepWarningEl = document.getElementById("prep-warning");
var tabContentEl = document.getElementById("tab-content");
var tryAnotherBtn = document.getElementById("try-another-btn");
var tabButtons = document.querySelectorAll("#recipeTabs .nav-link");

function getTabHTML(recipe, tabName) {
  if (tabName === "ingredients") {
    var itemsHTML = "";
    for (var i = 0; i < recipe.ingredients.length; i++) {
      itemsHTML +=
        '<div class="d-flex align-items-center gap-2 mb-10">' +
        '<span class="step-circle">' + (i + 1) + "</span>" +
        "<span>" + recipe.ingredients[i] + "</span>" +
        "</div>";
    }
    return itemsHTML;
  }

  if (tabName === "instructions") {
    var stepsHTML = "";
    for (var j = 0; j < recipe.instructions.length; j++) {
      stepsHTML +=
        '<div class="instruction-item d-flex align-items-center gap-3 ">' +
        '<span class="step-badge-lg">' + (j + 1) + "</span>" +
        '<span class="small">' + recipe.instructions[j] + "</span>" +
        "</div>";
    }
    return stepsHTML;
  }

  if (tabName === "nutrition") {
    var nutritionHTML = '<div class="row g-3">';
    var keys = Object.keys(recipe.nutrition);
    for (var k = 0; k < keys.length; k++) {
      var keyName = keys[k];
      var meta = nutritionMeta[keyName] || {
        icon: "fa-solid fa-bolt",
        colorClass: "nut-calories"
      };
      nutritionHTML +=
        '<div class="col-6">' +
        '<div class="nutrition-card d-flex align-items-center justify-content-between">' +
        '<div class="d-flex align-items-center gap-2">' +
        '<span class="nutrition-icon-box ' + meta.colorClass + '">' +
        '<i class="' + meta.icon + '"></i>' +
        "</span>" +
        '<span class="text-secondary small fw-medium">' + keyName + "</span>" +
        "</div>" +
        '<strong class="text-dark fw-bold">' + recipe.nutrition[keyName] + "</strong>" +
        "</div>" +
        "</div>";
    }
    nutritionHTML += "</div>";
    return nutritionHTML;
  }

  var tipsHTML = "";
  for (var t = 0; t < recipe.tips.length; t++) {
    tipsHTML +=
      '<div class="tip-item d-flex align-items-center gap-2">' +
      '<i class="fa-solid fa-check-circle icon-prep"></i>' +
      '<span class="small">' + recipe.tips[t] + "</span>" +
      "</div>";
  }
  return tipsHTML;
}

function renderRecipe(index) {
  var recipe = recipes[index];

  recipeImg.src = recipe.image;
  recipeImg.alt = recipe.title;
  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = "(" + recipe.reviews + " reviews)";

  prepTimeEl.textContent = recipe.prepTime + " min";
  cookTimeEl.textContent = recipe.cookTime + " min";
  servingsEl.textContent = recipe.servings + " people";

  difficultyEl.textContent = recipe.difficulty;
  cuisineEl.textContent = recipe.cuisine;
  titleEl.textContent = recipe.title;
  subtitleEl.textContent = recipe.subtitle;

  if (recipe.prepTime + recipe.cookTime > 45) {
    prepWarningEl.classList.remove("d-none");
    prepWarningEl.classList.add("d-flex");
  } else {
    prepWarningEl.classList.add("d-none");
    prepWarningEl.classList.remove("d-flex");
  }

  tabContentEl.innerHTML = getTabHTML(recipe, activeTab);
  tabContentEl.scrollTop = 0;
}

function getRandomRecipeIndex() {
  if (recipes.length <= 1) {
    return 0;
  }
  var nextIndex = Math.floor(Math.random() * recipes.length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * recipes.length);
  }
  return nextIndex;
}

for (var b = 0; b < tabButtons.length; b++) {
  tabButtons[b].addEventListener("click", function () {
    for (var x = 0; x < tabButtons.length; x++) {
      tabButtons[x].classList.remove("active");
    }
    this.classList.add("active");
    activeTab = this.getAttribute("data-tab");
    tabContentEl.innerHTML = getTabHTML(recipes[currentIndex], activeTab);
    tabContentEl.scrollTop = 0;
  });
}

tryAnotherBtn.addEventListener("click", function () {
  currentIndex = getRandomRecipeIndex();
  renderRecipe(currentIndex);
});

renderRecipe(currentIndex);