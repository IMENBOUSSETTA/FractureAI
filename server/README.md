# Bone Fracture Detection API

## Setup Instructions

### 1. Install Node.js Dependencies
\`\`\`bash
cd server
npm install
\`\`\`

### 2. Install Python Dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 3. Add Your Model
Place your trained `rf_fracture.pkl` model file in the `server` directory.

### 4. Start the Server
\`\`\`bash
npm start
\`\`\`

The API will be available at `http://localhost:5000`

## API Endpoints

- `GET /api/metrics` - Get model performance metrics
- `GET /api/training-history` - Get training history data
- `GET /api/class-distribution` - Get class distribution
- `POST /api/predict` - Upload X-ray image for prediction
- `GET /api/predictions` - Get recent predictions

## Environment Variables

Create a `.env` file (optional):
\`\`\`
PORT=5000
