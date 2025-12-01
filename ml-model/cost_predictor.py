# cost_predictor.py
import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

# 🧩 Step 1: Sample training data (we’ll improve this later)
data = {
    'plotLength': [20, 30, 40, 50, 60],
    'plotWidth': [20, 30, 40, 50, 60],
    'bedrooms': [1, 2, 3, 4, 5],
    'bathrooms': [1, 2, 2, 3, 3],
    'budget_level': [1, 2, 2, 3, 3],  # low=1, medium=2, high=3
    'cost_lakhs': [8, 12, 18, 25, 30]
}

# 🧩 Step 2: Convert to DataFrame
df = pd.DataFrame(data)

# 🧩 Step 3: Features & target
X = df[['plotLength', 'plotWidth', 'bedrooms', 'bathrooms', 'budget_level']]
y = df['cost_lakhs']

# 🧩 Step 4: Train model
model = LinearRegression()
model.fit(X, y)

# 🧩 Step 5: Save model
joblib.dump(model, 'cost_model.pkl')
print("✅ Model trained and saved as cost_model.pkl")
