# predict_cost.py
import sys
import json
import joblib
import numpy as np

# Load trained model
model = joblib.load('C:/Users/utkar/home-layout-designer/ml-model/cost_model.pkl')

# Get input data from Node.js
data = json.loads(sys.argv[1])

X = np.array([[float(data['plotLength']),
               float(data['plotWidth']),
               float(data['bedrooms']),
               float(data['bathrooms']),
               float(data['budget_level'])]])

# Predict
predicted = model.predict(X)[0]
print(round(predicted, 2))
