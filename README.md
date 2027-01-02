# 🎬 CineMood — Movie Review Sentiment Analysis

> Supervised **TF-IDF + Calibrated Logistic Regression** sentiment classifier (`91.04%` holdout accuracy, `0.9691` ROC-AUC) with a warm editorial **Streamlit** web app, **FastAPI + HTML** backend, **Tanglish + English** text normalization, and **Voice Input**.

[![Live App](https://img.shields.io/badge/Live%20Demo-Streamlit%20Cloud-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)](https://moviereviewgit-auuzi46zrvxjqrp2c8zs8b.streamlit.app/)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.9.1-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.170.4-009688?style=for-the-badge&logo=fastapi&logoColor=white)

🔗 **Live Streamlit App:** https://moviereviewgit-auuzi46zrvxjqrp2c8zs8b.streamlit.app/

---

## 🎥 Demo Video

> Add your recorded walkthrough (`docs/demo/cinemood-demo.mp4`) or drag-and-drop an `.mp4` directly into GitHub's README editor to render the inline player:
>
> **[CineMood Walkthrough (`docs/demo/cinemood-demo.mp4`)](docs/demo/cinemood-demo.mp4)**

---

## 📸 Screenshots

| Overview (Cinema Hero & KPIs) | Review Analyzer (Editor & Voice Input) |
| :---: | :---: |
| ![Overview](docs/images/overview.jpg) | ![Review Analyzer](docs/images/analyzer.png) |

| Review History & CSV Export |
| :---: |
| ![Review History](docs/images/history.png) |

---

## ✨ Key Features

- **Calibrated Sentiment Verdict:** Classifies reviews as **POSITIVE** or **NEGATIVE** with a circular confidence gauge, probability split, and millisecond latency.
- **Tanglish + English Normalization:** Preserves negations (`not`, `no`, `never`, `n't`) and maps common Tanglish review terms (`semma`, `nalla`, `padam`, `mokkai`, `kavalama`, `pidichiruku`, `pidikala`, etc.) in [`backend/text_utils.py`](backend/text_utils.py).
- **Voice Input:**
  - **Streamlit:** Built-in `st.audio_input()` + `SpeechRecognition` (`Tanglish / English (IN)` and `Tamil (IN)`).
  - **FastAPI HTML:** Browser 16 kHz PCM WAV capture + `POST /transcribe`.
- **Review History & CSV Export:** Search, filter by sentiment, and export analyzed reviews to CSV.
- **Model Insights:** Live holdout metrics, confusion matrix, and per-class precision/recall/F1.

---

## 📁 Repository Structure

```text
moviereview/
├── .streamlit/
│   └── config.toml                  # Warm editorial cream light theme (#F5F3EE / #EAB54A)
├── backend/
│   ├── data/
│   │   ├── raw/                     # Raw IMDB Dataset CSV (gitignored)
│   │   └── processed/               # cleaned_reviews.csv (gitignored)
│   ├── model/
│   │   ├── sentiment_pipeline.pkl   # Calibrated TF-IDF + LogisticRegression model
│   │   ├── explain_pipeline.pkl     # Feature + linear coefficient pipeline
│   │   └── metrics.json             # Held-out evaluation metrics
│   ├── notebooks/
│   │   └── sentiment_analysis.ipynb # Exploration & training notebook
│   ├── reports/                     # Project PDF report
│   ├── static/
│   │   ├── css/cinemood.css         # Editorial cream stylesheet
│   │   ├── images/                  # hero-cinema.jpg, cinema-facade.jpg, film-loupe.jpg
│   │   └── js/cinemood.js           # Client history & CSV export helpers
│   ├── templates/
│   │   ├── base.html                # Shared header & footer layout
│   │   ├── overview.html            # Landing page (GET /)
│   │   ├── analyzer.html            # Review analyzer + voice input (GET /analyzer)
│   │   ├── history.html             # Session history table (GET /history)
│   │   └── insights.html            # Model evaluation metrics (GET /insights)
│   ├── tests/
│   │   └── test_api.py              # pytest + httpx API contract & edge-case tests
│   ├── main.py                      # FastAPI web & inference server
│   ├── process_data.py              # Deduplication & conflicting-label cleanup
│   ├── train_model.py               # Stratified 80/20 split, GridSearchCV, Platt calibration
│   ├── text_utils.py                # English + Tanglish text normalization
│   └── requirements.txt             # FastAPI server dependencies
├── docs/
│   ├── demo/                        # Place cinemood-demo.mp4 here
│   └── images/                      # README screenshots (overview.jpg, analyzer.png, history.png)
├── streamlit_app.py                 # Streamlit Community Cloud production app
├── requirements.txt                 # Streamlit Cloud dependencies
└── README.md
```

---

## 📊 Dataset & Model Performance

Trained on **49,576** unique deduplicated IMDB reviews (`39,660` train / `9,916` held-out test, `0` train-test overlap) using `FeatureUnion(word 1–3, char_wb 3–5)` + `LogisticRegression(C=4.0)` with 2-fold Platt sigmoid calibration:

| Metric | Score |
| :--- | :--- |
| **Accuracy** | **91.04%** |
| **Precision** | **90.49%** |
| **Recall** | **91.80%** |
| **F1 Score** | **91.14%** |
| **ROC-AUC** | **0.9691** |
| **CV ROC-AUC** | **0.9644** |

**Confusion Matrix (`9,916` test reviews):** `TN = 4,459` · `FP = 480` · `FN = 408` · `TP = 4,569`

---

## 🚀 Setup & Run Locally

### Option 1: Run Streamlit App (Recommended)
```powershell
cd D:\movierw\moviereview
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m streamlit run streamlit_app.py
```

### Option 2: Run FastAPI + HTML App
```powershell
cd D:\movierw\moviereview
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```
Open `http://127.0.0.1:8000`.

### Retrain Model & Run Tests
```powershell
.\.venv\Scripts\python.exe backend\process_data.py
.\.venv\Scripts\python.exe backend\train_model.py
.\.venv\Scripts\python.exe -m pytest backend\tests\test_api.py -v
```

---

## ☁️ Deploy on Streamlit Community Cloud

1. Push your code to GitHub (`main` branch).
2. Go to [share.streamlit.io](https://share.streamlit.io) → **Create app**.
3. Select:
   - **Repository:** `dharshinibala025/moviereview`
   - **Branch:** `main`
   - **Main file path:** `streamlit_app.py`
4. Under **Advanced settings**, select **Python `3.11`** and click **Deploy**.
