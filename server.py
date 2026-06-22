# server.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
import uvicorn

# 1. Initialize API framework instance
app = FastAPI(title="ML Website Backend")

# 2. CRITICAL - Configure Cross-Origin Resource Sharing (CORS)
# Web browsers intentionally block local files from talking to running servers 
# across different environments unless you explicitly white-list permissions.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows any local index.html file instance to request data
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Load the pre-trained model file exported from your notebook pipeline
try:
    xgb_model = joblib.load("house_model.pkl")
    print("-> System Check: 'house_model.pkl' mapped into memory successfully.")
except Exception as e:
    print(f"-> Critical Error: Model map failed to load from workspace: {e}")

# Strict layout arrangement required by your existing model feature map
ORDERED_COLUMNS = ['MedInc', 'HouseAge', 'AveRooms', 'AveBedrms', 'Population', 'AveOccup', 'Latitude', 'Longitude']

# 4. Strict structural template layout mapping incoming Javascript objects
class HouseAttributes(BaseModel):
    MedInc: float
    HouseAge: float
    AveRooms: float
    AveBedrms: float
    Population: float
    AveOccup: float
    Latitude: float
    Longitude: float

# 5. Core Operational Predictive Endpoint Route
@app.post("/predict")
def process_valuation(inputs: HouseAttributes):
    try:
        # Convert user attributes payload into basic dictionary format
        raw_dict = inputs.model_dump()
        
        # Structure payload cleanly into a single row Pandas Dataframe matrix sheet
        processed_row_df = pd.DataFrame([raw_dict], columns=ORDERED_COLUMNS)
        
        # Direct estimation inference via the XGBoost pipeline
        model_output_raw = xgb_model.predict(processed_row_df)[0]
        
        # Translate scale factors back to readable currency ($100k pricing structure conversion)
        calculated_final_usd = float(model_output_raw * 100000)
        
        return {
            "status": "success",
            "estimated_value_usd": round(max(0.0, calculated_final_usd), 2)
        }
    except Exception as runtime_error:
        raise HTTPException(status_code=500, detail=f"Engine operational failure: {str(runtime_error)}")

# Run server loop if script executed directly
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)