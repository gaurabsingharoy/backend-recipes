const {initializeDatabase} = require("./db/db.connect")
const Recipe = require("./models/recipe.models")
initializeDatabase();

const express = require("express")
const app = express()

app.use(express.json())

// Function to add new recipe data into the DB
async function createNewRecipe(newRecipe){
    try{
        const recipe = new Recipe(newRecipe)
        const saveRecipe = await recipe.save()
        return saveRecipe
    }catch(error){
        console.log(error)
    }
}

// API route to add new recipe data into the DB
app.post("/recipes", async (req, res) => {
  try{
    const savedRecipe = await createNewRecipe(req.body)
    res.status(201).json({message: "Recipe added successfully", recipe: savedRecipe})
  }catch(error){
    res.status(500).json({error: "Failed to add recipe"})
  }
})

// Function to get all recipes from the DB
async function getAllRecipes() {
    try {
        const recipes = await Recipe.find();
        return recipes;
    } catch (error) {
        console.log(error);
    }
}

// API route to get all recipes from the DB
app.get("/recipes", async (req, res) => {
    try {
        const recipes = await getAllRecipes();
        if (recipes.length > 0) {
            res.status(200).json(recipes);
        } else {
            res.status(404).json({ error: "No recipes found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
})

// Function to get a recipe by its title
async function getRecipeByTitle(recipeTitle) {
    try {
        const recipe = await Recipe.findOne({ title: recipeTitle });
        return recipe;
    } catch (error) {
        console.log(error);
    }
}

// API route to get recipe by its title
app.get("/recipes/title/:recipeTitle", async (req, res) => {
    try {
        const recipe = await getRecipeByTitle(req.params.recipeTitle);
        if (recipe) {
            res.status(200).json(recipe);
        } else {
            res.status(404).json({ error: "Recipe not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch recipe details" });
    }
})

// Function to get recipes by their difficulty level
async function getRecipesByDifficulty(level) {
    try {
        const recipes = await Recipe.find({ difficulty: level });
        return recipes;
    } catch (error) {
        console.log(error); 
    }
}

// API route to get recipes by their difficulty level
app.get("/recipes/difficulty/:difficultyLevel", async (req, res) => {
    try {
        const recipes = await getRecipesByDifficulty(req.params.difficultyLevel);
        if (recipes.length > 0) {
            res.status(200).json(recipes);
        } else {
            res.status(404).json({ error: `No recipes found for difficulty level: ${req.params.difficultyLevel}` });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
})

const PORT = 8000
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})