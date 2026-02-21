from flask import Flask, jsonify, request
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

SERVICE_VERSION = "2.0.0"

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy",
        "service": "ML Service",
        "version": SERVICE_VERSION
    })

@app.route('/predict/revenue', methods=['POST'])
def predict_revenue():
    data = request.json or {}
    base = float(data.get('input', 0) or 0)
    # Linear trend simulation with slight randomness
    trend_factor = 1.08 + np.random.uniform(-0.03, 0.05)
    predicted = int((base * trend_factor) if base > 0 else np.random.randint(50000, 85000))
    confidence = round(float(np.random.uniform(0.82, 0.95)), 2)
    return jsonify({"prediction": predicted, "confidence": confidence})

@app.route('/forecast/monthly', methods=['GET'])
def forecast_monthly():
    """Generate a 6-month forward revenue forecast using linear extrapolation."""
    # Historical base values (simulating existing months Jan-Jun)
    historical = [42000, 38000, 51000, 47000, 55000, 60000]
    months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    # Compute trend using least-squares linear regression
    x = np.arange(len(historical))
    coeffs = np.polyfit(x, historical, 1)
    slope, intercept = coeffs

    forecast = []
    for i, month in enumerate(months):
        future_x = len(historical) + i
        base_val = slope * future_x + intercept
        # Add seasonal noise
        noise = np.random.uniform(-0.04, 0.06) * base_val
        predicted = int(base_val + noise)
        forecast.append({"month": month, "predicted": max(0, predicted)})

    return jsonify({"forecast": forecast, "trend": "upward" if slope > 0 else "downward"})

@app.route('/detect/anomalies', methods=['POST'])
def detect_anomalies():
    data = request.json or {}
    points = data.get('data_points', [])
    anomalies = []

    if len(points) < 3:
        return jsonify({"anomalies": anomalies})

    try:
        from sklearn.ensemble import IsolationForest
        arr = np.array(points).reshape(-1, 1)
        model = IsolationForest(contamination=0.2, random_state=42)
        preds = model.fit_predict(arr)
        scores = model.decision_function(arr)
        mean_val = np.mean(points)

        for i, (p, pred, score) in enumerate(zip(points, preds, scores)):
            if pred == -1:
                deviation = abs(p - mean_val)
                # Classify severity by deviation magnitude
                if deviation > 2.5 * np.std(points):
                    severity = "high"
                elif deviation > 1.5 * np.std(points):
                    severity = "medium"
                else:
                    severity = "low"
                anomalies.append({
                    "index": i,
                    "value": p,
                    "severity": severity,
                    "score": round(float(score), 4)
                })
    except ImportError:
        # Fallback: simple 2-sigma rule
        mean = np.mean(points)
        std = np.std(points)
        for i, p in enumerate(points):
            if abs(p - mean) > 2 * std:
                anomalies.append({"index": i, "value": p, "severity": "high", "score": 0.0})

    return jsonify({"anomalies": anomalies, "total_points": len(points)})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
