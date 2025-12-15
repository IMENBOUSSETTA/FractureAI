# Bone Fracture Detection Dashboard

A comprehensive full-stack application for bone fracture detection using machine learning. Built with Next.js frontend and Express.js backend, featuring real-time predictions, performance metrics visualization, and training history analysis.

## Features

- **AI-Powered Predictions**: Upload X-ray images for instant fracture detection
- **Performance Analytics**: Comprehensive metrics including accuracy, precision, recall, and F1-score
- **Confusion Matrix**: Visual representation of model predictions
- **Training History**: Interactive charts showing loss and accuracy curves
- **Recent Predictions**: Track and review past predictions with confidence scores
- **Modern UI**: Professional medical dashboard with dark mode support

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern styling
- **Recharts** - Data visualization
- **shadcn/ui** - Component library

### Backend
- **Express.js** - REST API server
- **Python** - Model inference
- **Multer** - File upload handling
- **scikit-learn** - ML model loading

## Project Structure

\`\`\`
├── app/                      # Next.js pages
│   ├── page.tsx             # Dashboard homepage
│   ├── performance/         # Model metrics page
│   ├── predict/             # Prediction interface
│   ├── training/            # Training history page
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── metrics-cards.tsx
│   ├── confusion-matrix-chart.tsx
│   ├── class-distribution-chart.tsx
│   ├── training-curves.tsx
│   └── recent-predictions.tsx
├── server/                  # Express backend
│   ├── index.js            # API server
│   ├── predict.py          # Python inference script
│   ├── package.json
│   ├── requirements.txt
│   └── README.md
└── README.md
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Your trained model file: `rf_fracture.pkl`

### Backend Setup

1. **Navigate to server directory**
   \`\`\`bash
   cd server
   \`\`\`

2. **Install Node.js dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Install Python dependencies**
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

4. **Add your model file**
   - Place your trained `rf_fracture.pkl` model in the `server/` directory

5. **Start the backend server**
   \`\`\`bash
   npm start
   \`\`\`
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Install dependencies** (from project root)
   \`\`\`bash
   npm install
   \`\`\`

2. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`
   The dashboard will be available at `http://localhost:3000`

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/metrics` | GET | Get model performance metrics |
| `/api/training-history` | GET | Get training history data |
| `/api/class-distribution` | GET | Get dataset class distribution |
| `/api/predict` | POST | Upload image for prediction |
| `/api/predictions` | GET | Get recent predictions |

## Usage

### Making Predictions

1. Navigate to the **Predict** page
2. Click the upload area or drag and drop an X-ray image
3. Click **Analyze Image**
4. View the prediction result with confidence score

### Viewing Performance

1. Navigate to the **Performance** page
2. Review overall metrics (accuracy, precision, recall, F1-score)
3. Examine the confusion matrix
4. Check class distribution

### Training History

1. Navigate to the **Training** page
2. View loss and accuracy curves
3. Check recent predictions table
4. Review training configuration

## Customization

### Update Sample Data

The backend currently returns sample data. To use real data from your model:

1. **Training History**: Update `/api/training-history` endpoint with your actual training logs
2. **Predictions**: Modify `/api/predictions` to fetch from a database
3. **Metrics**: Replace sample metrics in `/api/metrics` with your model's actual performance

### Styling

The app uses a professional medical theme with blue and teal accents. To customize:

1. Edit `app/globals.css` to change color tokens
2. Modify the `:root` variables for light mode
3. Update `.dark` variables for dark mode

## Model Integration

The Python prediction script (`server/predict.py`) expects:
- Input: X-ray image (JPEG, PNG)
- Preprocessing: Resize to 224x224, normalize, flatten
- Output: Class prediction and confidence score

Update the `preprocess_image()` function to match your model's requirements.

## Production Deployment

### Backend
- Deploy to a Node.js hosting service (Render, Railway, etc.)
- Ensure Python environment is available
- Add `rf_fracture.pkl` to deployment

### Frontend
- Deploy to Vercel (recommended)
- Update API URLs in fetch calls to point to your backend URL
- Set environment variables if needed

## Important Notes

- This is an AI-assisted tool and should NOT replace professional medical diagnosis
- Always consult with qualified healthcare professionals for medical decisions
- Ensure proper data privacy and HIPAA compliance for production use
- The model accuracy depends on training data quality and diversity

## License

MIT License - See LICENSE file for details

## Support

For issues or questions, please open an issue on the repository.
