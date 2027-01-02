<div align="center">

# 🎬 CineMood — Movie Review Sentiment Analysis

**Real-time movie review sentiment classification (`POSITIVE` / `NEGATIVE`) with calibrated probabilities, Tanglish + English normalization, and Voice Input — powered by TF-IDF & Logistic Regression.**

[![Live App](https://img.shields.io/badge/Live%20Demo-Streamlit%20Cloud-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)](https://moviereviewgit-auuzi46zrvxjqrp2c8zs8b.streamlit.app/)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.9.1-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.170.4-009688?style=for-the-badge&logo=fastapi&logoColor=white)

**[🚀 Open Live App](https://moviereviewgit-auuzi46zrvxjqrp2c8zs8b.streamlit.app/)** · **[🎥 Demo Video](docs/demo/cinemood-demo.mp4)** · **[📊 Model Metrics](#-dataset--model-performance)** · **[🛠️ Local Setup](#-setup--run-locally)**

</div>

---

## 📋 Table of Contents

- [Overview & Screenshots](#-screenshots)
- [Architecture](#-architecture)
- [Key Features](#-key-features)
- [Dataset & Model Performance](#-dataset--model-performance)
- [REST API Endpoints](#-rest-api-endpoints)
- [Repository Structure](#-repository-structure)
- [Setup & Run Locally](#-setup--run-locally)
- [Deploy on Streamlit Community Cloud](#-deploy-on-streamlit-community-cloud)

---

## 📸 Screenshots

| Overview (Cinema Hero & KPIs) | Review Analyzer (Voice Input & Verdict) |
| :---: | :---: |
| ![Overview](docs/images/overview.jpg) | ![Review Analyzer](docs/images/analyzer.png) |

| Review History & CSV Export |
| :---: |
| ![Review History](docs/images/history.png) |

> **Demo Video:** Place your walkthrough recording at [`docs/demo/cinemood-demo.mp4`](docs/demo/cinemood-demo.mp4) (or drag-and-drop an `.mp4` directly into GitHub's README editor for inline playback)."D:\movierw\moviereview\docs\demo\Screen Recording 2027-01-02 220225.mp4"

---

## 🧠 Architecture

```mermaid
flowchart LR
    A["Review Text / Voice Input"] --> B["normalize_text() (Negation + Tanglish Map)"]
    B --> C["FeatureUnion: Word 1-3 + Char_wb 3-5"]
    C --> D["LogisticRegression (C=4.0) + Platt Sigmoid"]
    D --> E["Verdict (POSITIVE / NEGATIVE) + Confidence %"]
```

---

## ✨ Key Features

- **Calibrated Sentiment Prediction:** Outputs `POSITIVE` / `NEGATIVE` verdicts with Platt-calibrated confidence percentages, probability splits, and sub-20 ms inference latency.
- **Negation-Preserving + Tanglish Normalization:** Retains negation cues (`not`, `no`, `never`, `n't`) and maps common Tanglish review vocabulary (`semma`, `nalla`, `padam`, `mokkai`, `kavalama`, `pidichiruku`, `pidikala`, etc.) in [`backend/text_utils.py`](backend/text_utils.py).
- **Voice Input:**
  - **Streamlit App:** Uses `st.audio_input()` + `SpeechRecognition` (`Tanglish / English (IN)` and `Tamil (IN)`).
  - **FastAPI HTML App:** Captures 16 kHz PCM WAV in the browser and transcribes via `POST /transcribe`.
- **Session History & Export:** Search, filter by sentiment, and export analyzed reviews to CSV.
- **Model Insights Dashboard:** Displays holdout evaluation metrics, confusion matrix, and per-class precision/recall/F1.

---

## 📊 Dataset & Model Performance

Trained on **49,576** unique deduplicated IMDB movie reviews (`39,660` train / `9,916` held-out test, `0` train-test overlap):

| Metric | Score |
| :--- | :--- |
| **Test Accuracy** | **91.04%** |
| **Precision** | **90.49%** |
| **Recall** | **91.80%** |
| **F1 Score** | **91.14%** |
| **ROC-AUC** | **0.9691** |
| **CV ROC-AUC** | **0.9644** |

<details>
<summary><strong>Confusion Matrix (9,916 Held-Out Reviews)</strong></summary>

| Actual \ Predicted | Predicted Negative | Predicted Positive |
| :--- | :---: | :---: |
| **Negative** | `4,459` (TN) | `480` (FP) |
| **Positive** | `408` (FN) | `4,569` (TP) |

</details>

---

## 🔌 REST API Endpoints

When running the FastAPI server (`backend/main.py`):

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Overview landing page |
| `GET` | `/analyzer` | Review Analyzer UI with Voice Input |
| `GET` | `/history` | Session Review History & CSV export |
| `GET` | `/insights` | Model Insights dashboard |
| `GET` | `/health` | Service & model readiness check |
| `GET` | `/metrics` | JSON evaluation metrics (`metrics.json`) |
| `POST` | `/predict` | Classify a single review |
| `POST` | `/predict/batch` | Classify up to 100 reviews |
| `POST` | `/transcribe` | Transcribe uploaded WAV audio (`en-IN` / `ta-IN`) |

---

## 📁 Repository Structure

```text
moviereview/
├── .streamlit/
│   └── config.toml                  # Editorial cream light theme (#F5F3EE / #EAB54A)
├── backend/
│   ├── data/                        # Raw & processed datasets (gitignored)
│   ├── model/
│   │   ├── sentiment_pipeline.pkl   # Calibrated TF-IDF + LogisticRegression model
│   │   ├── explain_pipeline.pkl     # Feature + linear coefficient pipeline
│   │   └── metrics.json             # Held-out evaluation metrics
│   ├── notebooks/
│   │   └── sentiment_analysis.ipynb # Exploration & training notebook
│   ├── reports/                     # Project PDF report
│   ├── static/                      # CSS, JS, and hero/editorial images
│   ├── templates/                   # Jinja2 HTML pages (overview, analyzer, history, insights)
│   ├── tests/
│   │   └── test_api.py              # pytest + httpx API contract & edge-case tests
│   ├── main.py                      # FastAPI web & inference server
│   ├── process_data.py              # Deduplication & conflicting-label cleanup
│   ├── train_model.py               # Stratified 80/20 split, GridSearchCV, Platt calibration
│   ├── text_utils.py                # English + Tanglish text normalization
│   └── requirements.txt             # FastAPI server dependencies
├── docs/
│   ├── demo/                        # Demo video directory
│   └── images/                      # README screenshots (overview.jpg, analyzer.png, history.png)
├── streamlit_app.py                 # Streamlit Community Cloud production app
├── requirements.txt                 # Streamlit Cloud dependencies
└── README.md
```

---

## 🚀 Setup & Run Locally

### Option 1: Streamlit App (Recommended)
```powershell
cd D:\movierw\moviereview
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m streamlit run streamlit_app.py
```

### Option 2: FastAPI + HTML App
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
2. Open [share.streamlit.io](https://share.streamlit.io) → **Create app**.
3. Set **Repository** to `dharshinibala025/moviereview`, **Branch** to `main`, and **Main file path** to `streamlit_app.py`.
4. Under **Advanced settings**, choose **Python `3.11`** and click **Deploy**.
