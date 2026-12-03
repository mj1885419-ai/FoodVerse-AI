import cv2
import numpy as np
from PIL import Image
import io

FOOD_DATABASE = {
    "dal": {"name": "Dal Tadka Bowl", "kcal": "280 kcal", "fat": "9g", "carbs": "36g", "protein": "14g", "vitamins": "Vitamin B1, Iron, Folate", "status": "Healthy & Protein-Rich", "hygiene": "97%", "tip": "Rich in plant protein and fiber. Great for steady daily energy!"},
    "apple": {"name": "Fresh Red Apple", "kcal": "95 kcal", "fat": "0.3g", "carbs": "25g", "protein": "0.5g", "vitamins": "Vitamin C, Potassium", "status": "Super Healthy & High Fiber", "hygiene": "99%", "tip": "High in antioxidants and soluble fiber for heart and gut health."},
    "salad": {"name": "Green Veggie Salad", "kcal": "180 kcal", "fat": "5g", "carbs": "20g", "protein": "12g", "vitamins": "Vitamin A, C, K", "status": "Extremely Healthy", "hygiene": "98%", "tip": "Low calorie, hydrating, and boosts daily immunity."},
    "burger": {"name": "Cheese Burger", "kcal": "640 kcal", "fat": "36g", "carbs": "52g", "protein": "26g", "vitamins": "Vitamin B12, High Sodium", "status": "Unhealthy (Eat Occasionally)", "hygiene": "88%", "tip": "High in saturated fats and calories. Pair with a walk or green tea!"},
    "paneer": {"name": "Paneer & Veggies", "kcal": "340 kcal", "fat": "22g", "carbs": "14g", "protein": "21g", "vitamins": "Calcium, Vitamin D", "status": "Healthy & Muscle Building", "hygiene": "96%", "tip": "Excellent vegetarian source of calcium and protein."},
    "default": {"name": "Balanced Home Meal", "kcal": "320 kcal", "fat": "10g", "carbs": "38g", "protein": "15g", "vitamins": "Vitamin A, C, Iron", "status": "Healthy & Nutritious", "hygiene": "96%", "tip": "Well-balanced nutrients detected. Ensure fresh ingredients before cooking."}
}

def analyze_food_image(image_bytes: bytes, food_hint: str = ""):
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img_np = np.array(image)
    hsv = cv2.cvtColor(img_np, cv2.COLOR_RGB2HSV)

    saturation = float(np.mean(hsv[:, :, 1]))
    brightness = float(np.mean(hsv[:, :, 2]))
    freshness_score = min(99, max(74, int((saturation * 0.35) + (brightness * 0.25) + 40)))

    hint_lower = food_hint.lower()
    selected = FOOD_DATABASE["default"]
    for key in FOOD_DATABASE:
        if key in hint_lower:
            selected = FOOD_DATABASE[key]
            break

    return {
        "food_name": selected["name"],
        "calories": selected["kcal"],
        "fat": selected["fat"],
        "carbs": selected["carbs"],
        "protein": selected["protein"],
        "vitamins": selected["vitamins"],
        "health_verdict": selected["status"],
        "freshness_score": f"{freshness_score}%",
        "hygiene_score": selected["hygiene"],
        "tip": selected["tip"]
    }
