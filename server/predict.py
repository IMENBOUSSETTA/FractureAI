import sys
import json
import pickle
import numpy as np
from PIL import Image
import warnings
warnings.filterwarnings('ignore')

def preprocess_image(image_path, target_size=(224, 224)):
    """
    Preprocess the image for model prediction
    """
    try:
        # Load and resize image
        img = Image.open(image_path).convert('RGB')
        img = img.resize(target_size)
        
        # Convert to array and normalize
        img_array = np.array(img)
        img_array = img_array / 255.0
        
        # Flatten for traditional ML models (Random Forest expects 1D input)
        img_flattened = img_array.flatten()
        
        return img_flattened.reshape(1, -1)
    except Exception as e:
        raise Exception(f"Error preprocessing image: {str(e)}")

def predict(image_path, model_path):
    """
    Make prediction using the trained model
    """
    try:
        # Load the trained model
        with open(model_path, 'rb') as f:
            model = pickle.load(f)
        
        # Preprocess the image
        processed_image = preprocess_image(image_path)
        
        # Make prediction
        prediction = model.predict(processed_image)[0]
        
        # Get prediction probabilities
        if hasattr(model, 'predict_proba'):
            probabilities = model.predict_proba(processed_image)[0]
            confidence = float(max(probabilities))
        else:
            confidence = 0.95  # Default confidence if model doesn't support probabilities
        
        # Map prediction to class name
        class_names = {0: 'Non-Fractured', 1: 'Fractured'}
        predicted_class = class_names.get(prediction, 'Unknown')
        
        return {
            'class': predicted_class,
            'confidence': round(confidence, 4)
        }
    except Exception as e:
        raise Exception(f"Error making prediction: {str(e)}")

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print(json.dumps({'error': 'Usage: python predict.py <image_path> <model_path>'}))
        sys.exit(1)
    
    image_path = sys.argv[1]
    model_path = sys.argv[2]
    
    try:
        result = predict(image_path, model_path)
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
