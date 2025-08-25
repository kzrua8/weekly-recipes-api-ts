import express from "express";

type Unit = "GRAM" | "ML" | "PIECE";
type Ingredient = { name: string; quantity: number; unit: Unit };
type Recipe = {
  id: number;
  name: string;
  steps?: string;
  ingredients: Ingredient[];
};

const app = express();
app.use(express.json());

// Mock data
const recipes: Recipe[] = [
  {
    id: 1,
    name: "Chicken Curry",
    ingredients: [
      { name: "chicken", quantity: 500, unit: "GRAM" },
      { name: "onion", quantity: 1, unit: "PIECE" },
      { name: "curry paste", quantity: 100, unit: "GRAM" },
    ],
  },
  {
    id: 2,
    name: "Tomato Pasta",
    steps: "Boil, sauce, mix",
    ingredients: [
      { name: "pasta", quantity: 200, unit: "GRAM" },
      { name: "tomato", quantity: 2, unit: "PIECE" },
    ],
  },
];

// Routes
app.get("/api/recipes", (_req, res) => res.json(recipes));

app.post("/api/recipes", (req, res) => {
  const body = req.body as Omit<Recipe, "id">;
  const id = recipes.length ? Math.max(...recipes.map((r) => r.id)) + 1 : 1;
  const newRecipe = { id, ...body };
  recipes.push(newRecipe);
  res.status(201).json(newRecipe);
});

app.get("/api/weeks/:date/plan", (req, res) => {
  const picked = recipes.slice(0, 7).map((r) => r.id);
  const map = new Map<string, number>();
  recipes.slice(0, 7).forEach((r) => {
    r.ingredients.forEach((i) => {
      const key = `${i.name.toLowerCase()}|${i.unit}`;
      map.set(key, (map.get(key) || 0) + i.quantity);
    });
  });
  const combined = Array.from(map.entries()).map(([key, qty]) => {
    const [name, unit] = key.split("|");
    return { name, quantity: qty, unit };
  });
  res.json({
    weekStart: req.params.date,
    recipeIds: picked,
    combinedIngredients: combined,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
