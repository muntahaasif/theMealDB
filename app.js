const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipeDetailsContent = document.querySelector('.recipe-detail-container');
const closeBtn = document.querySelector('.recipe-close-btn');

// Ingredients helper
function getIngredients(meal){
    let ingredients = "";
    for(let i=1; i<=20; i++){
        if(meal[`strIngredient${i}`]){
            ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
        }
    }
    return ingredients;
}

// Fetch recipes from API
const fetchRecipes = async (query)=>{
    recipeContainer.innerHTML = "<h2>Fetching recipes...</h2>";
    try{
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
        const response = await data.json();
        recipeContainer.innerHTML = "";

        if(!response.meals){
            recipeContainer.innerHTML = "<h3>No recipes found</h3>";
            return;
        }

        response.meals.forEach(meal=>{
            const recipeDiv = document.createElement('div');
            recipeDiv.classList.add('recipe');
            recipeDiv.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <p><span>${meal.strArea}</span> Dish</p>
                <p>Belongs to <span>${meal.strCategory}</span> Category</p>
            `;

            const button = document.createElement('button');
            button.textContent = "Get Recipe";
            recipeDiv.appendChild(button);

            button.addEventListener('click', ()=>{
                openRecipePopup(meal);
            });

            recipeContainer.appendChild(recipeDiv);
        });
    }catch(err){
        recipeContainer.innerHTML = "<h3>Error fetching recipes</h3>";
        console.error(err);
    }
}

// Open popup
function openRecipePopup(meal){
    recipeDetailsContent.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>Ingredients:</h3>
        <ul>${getIngredients(meal)}</ul>
        <h3>Instructions:</h3>
        <p>${meal.strInstructions}</p>
        <p><strong>Category:</strong> ${meal.strCategory} | <strong>Origin:</strong> ${meal.strArea}</p>
    `;
    recipeDetailsContent.closest('.recipe-details').style.display = "block";
}

// Close popup
closeBtn.addEventListener('click', ()=>{
    recipeDetailsContent.closest('.recipe-details').style.display = "none";
});

// Search button
searchBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    const query = searchBox.value.trim();
    if(query) fetchRecipes(query);
});
