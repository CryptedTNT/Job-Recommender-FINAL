from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os

base_dir = os.path.dirname(os.path.abspath(__file__))

# Filenames as they exist in the workspace
MODEL_FILES = {
	'model': 'logistic_regression_model (3).joblib',
	'vectorizer': 'tfidf_vectorizer (2).joblib',
	'label_encoder': 'label_encoder (3).joblib'
}


def load_artifacts():
	artifacts = {}
	for key, fname in MODEL_FILES.items():
		path = os.path.join(base_dir, fname)
		if not os.path.exists(path):
			raise FileNotFoundError(f"Required file not found: {path}")
		artifacts[key] = joblib.load(path)
	return artifacts


app = Flask(__name__, static_folder=os.path.join(base_dir, 'v4.5-main', 'v5.0'))
CORS(app)

try:
	artifacts = load_artifacts()
	model = artifacts['model']
	vectorizer = artifacts['vectorizer']
	label_encoder = artifacts['label_encoder']
	print('Loaded model, vectorizer, and label encoder successfully.')
except Exception as e:
	model = None
	vectorizer = None
	label_encoder = None
	print('Warning loading artifacts:', e)


@app.route('/')
def index():
	# Serve the frontend index if present, otherwise a small JSON hint
	index_path = os.path.join(app.static_folder or '', 'index.html')
	if app.static_folder and os.path.exists(index_path):
		return app.send_static_file('index.html')
	return jsonify({
		'message': 'Flask ML API running. POST /predict with JSON {"text":"..."}.'
	})


@app.route('/predict', methods=['POST'])
def predict():
	if model is None or vectorizer is None or label_encoder is None:
		return jsonify({'error': 'Model or artifacts not loaded on server.'}), 500

	data = request.get_json(silent=True) or {}
	text = data.get('text') if isinstance(data, dict) else None
	if not text:
		return jsonify({'error': 'No "text" provided in JSON body.'}), 400

	X = vectorizer.transform([text])
	try:
		pred_encoded = model.predict(X)[0]
	except Exception as e:
		return jsonify({'error': f'Model prediction error: {e}'}), 500

	try:
		pred_label = label_encoder.inverse_transform([pred_encoded])[0]
	except Exception:
		# If label encoder can't inverse-transform (e.g., model already returns labels), fall back
		pred_label = str(pred_encoded)

	probs = None
	try:
		proba = model.predict_proba(X)[0]
		# map model.classes_ through label encoder if possible
		try:
			classes = model.classes_
			readable = label_encoder.inverse_transform(classes)
		except Exception:
			# fallback: use classes if available, else numeric indices
			try:
				readable = [str(c) for c in model.classes_]
			except Exception:
				readable = [str(i) for i in range(len(proba))]

		probs = {str(label): float(p) for label, p in zip(readable, proba)}
		top_prob = float(proba.max())
	except Exception:
		probs = None
		top_prob = None

	response = {
		'prediction': pred_label,
		'probability': top_prob,
		'class_probabilities': probs
	}
	return jsonify(response)


if __name__ == '__main__':
	# Default host/port for local development
	app.run(host='0.0.0.0', port=5000, debug=True)
