# Flask ML API (school project)

This repository exposes a simple Flask API that loads a saved logistic regression model, a TF-IDF vectorizer, and a label encoder to predict labels for input text.

Files of interest:

- `app.py` - Flask application and `/predict` endpoint.
- `logistic_regression_model (2).joblib` - trained model (already in repo).
- `tfidf_vectorizer (1).joblib` - vectorizer used to transform input text.
- `label_encoder (2).joblib` - encoder to map numeric labels to readable labels.

Run locally:

```bash
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
python app.py
```

API:

- `POST /predict` with JSON body `{ "text": "your text here" }` returns JSON with `prediction`, `probability`, and `class_probabilities`.

If the frontend from `v4.5-main/v5.0` exists, the server will serve its `index.html` at the root path `/`.
