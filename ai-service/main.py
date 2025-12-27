from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import pandas as pd
from sklearn.linear_model import LinearRegression
import numpy as np

app = FastAPI(title="SupplyChain AI Prediction Engine")

class SalesHistory(BaseModel):
    product_id: int
    past_sales: List[float]

@app.post("/predict")
async def predict_demand(data: SalesHistory):
    if len(data.past_sales) < 2:
        return {"product_id": data.product_id, "predicted_demand": data.past_sales[-1] if data.past_sales else 0, "confidence": 0.5}

    # Simple Linear Regression for forecasting
    X = np.array(range(len(data.past_sales))).reshape(-1, 1)
    y = np.array(data.past_sales)
    
    model = LinearRegression()
    model.fit(X, y)
    
    next_month = np.array([[len(data.past_sales)]])
    prediction = model.predict(next_month)[0]
    
    return {
        "product_id": data.product_id,
        "predicted_demand": float(max(0, prediction)),
        "confidence": 0.85
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
