from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from ai_engine import analyze_food_image

app = FastAPI(title="FoodVerse AI Multimodal Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "FoodVerse AI FastAPI Backend is Live!"}

@app.post("/api/scan-food")
async def scan_food(file: UploadFile = File(...), food_name: str = Form("")):
    image_bytes = await file.read()
    result = analyze_food_image(image_bytes, food_name)
    return {"success": True, "analysis": result}

@app.get("/api/recipe")
def get_recipe(ingredients: str = "dal"):
    ing = ingredients.lower()
    if "spinach" in ing or "palak" in ing or "paneer" in ing:
        return {
            "title": "Palak Paneer Power Bowl 🥬🧀",
            "steps": "1. Blanch fresh spinach leaves and blend into a smooth green puree. 2. Sauté cumin, garlic, and chopped tomatoes in 1 tsp olive oil. 3. Add spinach puree and soft paneer cubes; simmer for 5 minutes and serve hot!"
        }
    elif "sprout" in ing or "tomato" in ing:
        return {
            "title": "Zesty Protein Sprout Chaat 🥗🍋",
            "steps": "1. Steam moong sprouts for 3 minutes. 2. Toss with diced tomatoes, cucumber, coriander, and fresh lemon juice. 3. Sprinkle roasted cumin powder for a zero-oil energy boost!"
        }
    return {
        "title": "Nutri-Loaded Veggie Moong Dal Khichdi 🍲🥕",
        "steps": "1. Wash yellow moong dal and rice together thoroughly. 2. Cook with chopped carrots, peas, turmeric, and ginger. 3. Garnish with fresh coriander leaves and serve warm!"
    }
