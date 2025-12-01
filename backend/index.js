// ✅ Backend connected to Python ML model for cost prediction

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🧠 Function to run Python ML model
function predictCost(inputData) {
  return new Promise((resolve, reject) => {
    const python = spawn("python", [
      path.join(__dirname, "../ml-model/predict_cost.py"), // Python script path
      JSON.stringify(inputData),
    ]);

    let result = "";
    python.stdout.on("data", (data) => {
      result += data.toString();
    });

    python.stderr.on("data", (data) => {
      console.error(`❌ Python error: ${data}`);
    });

    python.on("close", () => {
      resolve(result.trim());
    });
  });
}

// 🧩 API route
app.post("/generate-layout", async (req, res) => {
  const { plotLength, plotWidth, bedrooms, bathrooms, kitchen, budget } = req.body;

  // Convert budget text to number for ML model
  const budget_level = budget === "low" ? 1 : budget === "medium" ? 2 : 3;

  // Call Python ML model
  const inputData = {
    plotLength,
    plotWidth,
    bedrooms,
    bathrooms,
    budget_level,
  };

  let predicted_cost = await predictCost(inputData);

  // 🏠 Generate layout
  const scaleFactor = 8;
  const layoutWidth = plotWidth * scaleFactor;
  const layoutHeight = plotLength * scaleFactor;
  const totalRooms = Number(bedrooms) + Number(bathrooms) + (kitchen ? 1 : 0);
  const roomWidth = layoutWidth / 3;
  const roomHeight = layoutHeight / Math.ceil(totalRooms / 3);
  const margin = 10;

  let rooms = [];
  let currentX = 0;
  let currentY = 0;
  let count = 0;

  const addRoom = (type) => {
    rooms.push({
      type,
      x: currentX,
      y: currentY,
      width: roomWidth - margin,
      height: roomHeight - margin,
    });
    count++;
    if (count % 3 === 0) {
      currentX = 0;
      currentY += roomHeight + margin;
    } else {
      currentX += roomWidth + margin;
    }
  };

  for (let i = 0; i < bedrooms; i++) addRoom("Bedroom");
  for (let i = 0; i < bathrooms; i++) addRoom("Bathroom");
  if (kitchen) addRoom("Kitchen");

  // Furniture suggestions
  const furniture_suggestions = [
    `${bedrooms} Beds`,
    `${bathrooms} Bathroom Sets`,
    kitchen ? "Kitchen Setup" : null,
    "Sofa Set",
    "Dining Table",
  ].filter(Boolean);

  // AI layout tip
  let ai_suggestion = "";
  if (budget === "low") ai_suggestion = "💡 Keep design simple and use multipurpose furniture.";
  else if (budget === "medium") ai_suggestion = "💡 Try open layouts for a modern aesthetic.";
  else ai_suggestion = "💡 Add premium finishes and optimize lighting.";

  const response = {
    rooms,
    estimated_cost: `₹${predicted_cost} Lakhs`,
    furniture_suggestions,
    ai_suggestion,
  };

  res.json(response);
});

// ✅ Start server
app.listen(3001, () => console.log("✅ Backend running on port 3001 with ML integration"));
