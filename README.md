# SmartSpend AI 🧠💸

**English | [ภาษาไทย](README.th.md)**

> **Automated Thai/English NLP Expense Categorization & Dual ML/Rule-Based Impulse Buying Risk Scoring Engine for First Jobbers — featuring an Interactive Web Dashboard, FastAPI Backend, Docker, and CI**

[![Python Version](https://img.shields.io/badge/python-3.11%2B-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.112.2-009688.svg?logo=fastapi)](https://fastapi.tiangolo.com)
[![Scikit-Learn](https://img.shields.io/badge/scikit--learn-1.5.1-F7931E.svg?logo=scikit-learn)](https://scikit-learn.org/)
[![LightGBM](https://img.shields.io/badge/LightGBM-4.5.0-brightgreen.svg)](https://lightgbm.readthedocs.io/)
[![CI](https://github.com/puttibenz/smart-spend/actions/workflows/ci.yml/badge.svg)](https://github.com/puttibenz/smart-spend/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/tests-34%2F34%20passed%20(100%25)-success.svg)](tests/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 📌 Executive Summary

**SmartSpend AI** is an end-to-end applied NLP and behavioral analytics portfolio project built for **First Jobbers** (young professionals starting their first full-time roles), addressing manual expense-tracking friction and impulse spending spikes late at night or right after payday.

The system integrates three core components with **zero train-serve skew**:

1. **Bilingual Expense Categorization (Thai/English NLP):** Classifies mixed Thai/English merchant names and memos into 6 categories (`food`, `transport`, `shopping`, `bills`, `entertainment`, `other`) using PyThaiNLP (`newmm`), TF-IDF vectorization, and supervised classifiers benchmarked against a keyword baseline and 20% unseen merchants.
2. **Needs vs Wants & Dual Impulse Risk Engine:**
   - **Transaction-Level Needs/Wants Tagging:** Uses category defaults combined with a leakage-free expanding historical median override (`amount > 1.5x category median`), avoiding feature double-counting.
   - **Dual Impulse Scoring:** Combines an interpretable **v1 Rule-Based Score (0–100)** (with 30-day cold-start rescaling) and a **v2 ML Risk Probability Model (Logistic Regression)** validated via **5-Fold Stratified Cross-Validation**.
3. **Interactive Dashboard & Production-Ready API:** FastAPI REST backend serving an accessible **Swiss Modernism 2.0** Single Page Application (`Tailwind CSS` + `Chart.js` + CSS design tokens) structured as a **Left-Sidebar 5-Tab Workspace** (`Overview`, `Spending Heatmap`, `Live Predictor`, `Transactions`, `Model Benchmarks`) on a flat hairline canvas — featuring **EN / TH** language switching, **Light / Dark** themes, interactive Category drilldown, keyboard-accessible **7×24 spending heatmap with inline telemetry inspector**, and Live AI Simulator, packaged in a non-root Docker container with automated CI smoke tests.

---

## 🖥️ Interactive Dashboard Preview

> *Note: Screenshots show the default **English Crisp Editorial Light** view (switchable to **Thai** or **Dark Mode** via the sidebar footer). Live transaction records reflect realistic bilingual Thai/English First-Jobber spending data.*

### 1. KPI Summary, Needs vs Wants, Monthly Trends & Category Breakdown
![Dashboard Overview](docs/assets/dashboard-overview.png)

### 2. 7×24 Accessible Spending Heatmap & Live Cell Inspector
![Spending Heatmap Matrix](docs/assets/spending-heatmap.png)

### 3. Live AI Predictor & Inference Breakdown
![Live AI Predictor](docs/assets/live-predictor.png)

---

## 🧩 System Architecture

```mermaid
flowchart LR
    A["Raw / Live Transaction\n(Thai + EN Merchant, Memo, Amount, Date/Time)"] --> B["PyThaiNLP (newmm)\n& TF-IDF Vectorizer"]
    B --> C["Phase 1: NLP Classifier\n(Logistic Regression — 94.56% Acc)"]
    C --> D["Phase 2A: Needs vs Wants\n(Expanding Category Median > 1.5x)"]
    D --> E["Phase 2B: v1 Rule-Based Scorer\n(0-100 Score + 30d Cold-Start Rescale)"]
    D --> F["Phase 2B: v2 ML Risk Model\n(Logistic Regression — 5-Fold CV)"]
    E --> G["FastAPI REST Backend\n(/health, /api/summary, /api/heatmap, /api/predict)"]
    F --> G
    G --> H["Interactive Web Dashboard\n(Tailwind CSS + Chart.js + 7x24 Heatmap)"]
```

---

## 📊 Key Evaluation & Benchmark Results

### 1. Phase 1 — Expense Categorization Performance
Evaluated on a 662-transaction held-out test split (from 1,646 total transactions) with realistic noise (15% ambiguous memos, 10% typos) and **20% unseen merchants (zero-shot generalization)**:

| Model | Accuracy | Macro-F1 | Weighted-F1 | Status vs Baseline |
|---|---|---|---|---|
| **Keyword Baseline** | 77.95% | **0.7319** | 81.45% | *Baseline Reference* |
| **Logistic Regression (Selected)** | **94.56%** | **0.9396** | **94.61%** | **PASS (+20.77% Macro-F1 Gain)** |
| **LightGBM** | 88.07% | 0.8909 | 88.20% | **PASS** |

* **Seen Merchant Accuracy:** 98.79% (244 / 247 tx)
* **Unseen Merchant Accuracy:** **92.05%** (382 / 415 tx) *(Floor ≥ 60.00%)*
* **Generalization Gap:** **6.74%** *(Threshold ≤ 20.00%)*

---

### 2. Phase 2 — Needs vs Wants & Dual Impulse Risk Scoring
* **Needs vs Wants Classifier vs Ground Truth:** **83.48% Accuracy** (Precision: 78.41%, Recall: 92.34%, F1: 84.80%)
* **Impulse Risk Scoring Comparison (5-Fold Stratified CV on v2 ML):**

| Model / Engine | Test Precision | Test Recall | Test F1-Score | ROC-AUC | PR-AUC | 5-Fold CV Mean F1 | Status |
|---|---|---|---|---|---|---|---|
| **v1 Rule-Based (Baseline)** | **82.54%** | 29.38% | **0.4333** | 0.9708 | 0.7198 | — | *Baseline* |
| **v2 ML (Logistic Regression)** | 67.31% | **100.00%** | **0.8046** | **0.9832** | **0.8258** | **0.7963 ± 0.0236** | **PASS (+37.13% F1 Gain)** |
| **v2 ML (LightGBM)** | 71.11% | 91.43% | 0.8000 | 0.9794 | 0.7901 | — | *Runner-up* |

* **5-Fold Stratified CV Summary (Logistic Regression):** Mean F1 `0.7963 ± 0.0236`, Mean ROC-AUC `0.9763 ± 0.0043`, Mean PR-AUC `0.7707 ± 0.0516`.

---

### 3. Phase 3 — Backend, Dashboard & CI Verification
* **100% Data Consistency:** Dashboard KPIs, heatmap aggregates, and live predictions use identical preprocessing and dynamic prediction modules with zero train-serve skew.
* **Automated Test Suite:** **34/34 unit & integration tests passing (100%)** covering schema integrity, zero-shot unseen merchant floors, temporal expanding-window integrity, API validation (`422`), `/health` readiness, and deterministic filename-based artifact loading.
* **Containerized CI Smoke Tests:** GitHub Actions verifies clean builds on `python:3.11-slim` with `libgomp1`, non-root execution (`appuser`, UID `1000`), LightGBM imports, and live HTTP `200` checks on `/health` and `/api/summary`.

---

## 🚀 Quickstart

### Option 1: Local Setup (Python 3.11+)

```powershell
# Clone the repository
git clone https://github.com/puttibenz/smart-spend.git
cd smart-spend

# Create and activate a Python 3.11 virtual environment
py -3.11 -m venv .venv
.\.venv\Scripts\activate

# Install pinned dependencies
pip install -r requirements.txt

# Run the automated test suite (34 tests)
pytest

# Start the FastAPI server and interactive dashboard
uvicorn src.api.main:app --host 127.0.0.1 --port 8000 --reload
```

Open **`http://127.0.0.1:8000`** in your browser to explore the dashboard and Live AI Simulator.

### Option 2: Docker (Ready for Hugging Face Spaces & Render)

```bash
# Build the non-root container image
docker build -t smartspend-ai .

# Run on default port 7860 (Hugging Face Spaces compatible)
docker run -p 7860:7860 smartspend-ai

# Or override PORT dynamically (e.g., Render / local port 8000)
docker run -e PORT=8000 -p 8000:8000 smartspend-ai
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Serves the Interactive Web Dashboard SPA |
| `GET` | `/health` | Readiness/liveness check (`status`, `artifacts_loaded`, `dataset_rows`, `models_loaded`) for Docker `HEALTHCHECK`, Render, and HF Spaces |
| `GET` | `/api/summary` | High-level KPIs, Needs vs Wants split, impulse spending stats, category breakdown, and monthly trends |
| `GET` | `/api/transactions` | Paginated transaction explorer with `limit`, `skip`, `category`, `search`, and `is_nudge_only` filters |
| `GET` | `/api/heatmap` | 2D Spending & Impulse Risk Matrix (`7 Days × 24 Hours`) |
| `GET` | `/api/metrics` | Phase 1 & Phase 2 evaluation benchmarks and config thresholds |
| `POST` | `/api/predict` | Real-time NLP categorization + Needs/Wants tagging + Dual Impulse Risk scoring (`v1` & `v2`) |

---

## 🏗️ Project Structure

```text
smart-spend/
├── .github/workflows/
│   └── ci.yml                        # GitHub Actions CI (Pytest + Docker smoke test)
├── config.yaml                       # Centralized configuration & model hyper-parameters
├── Dockerfile                        # Non-root python:3.11-slim image (libgomp1 + HEALTHCHECK)
├── .dockerignore                     # Docker build context exclusions
├── LICENSE                           # MIT License
├── pyproject.toml                    # Pytest configuration (pythonpath = ["."])
├── requirements.txt                  # Pinned dependencies (Python 3.11+)
├── docs/
│   └── assets/                       # Dashboard, Heatmap, and Live Predictor screenshots
├── data/
│   ├── raw/                          # Synthetic transaction dataset (1,646 rows)
│   └── processed/                    # Custom 2-stage train/test splits (unseen merchant split)
├── src/
│   ├── data_generation/              # Decoupled-pool synthetic data generator
│   ├── nlp/                          # PyThaiNLP tokenization & TF-IDF vectorization
│   ├── models/                       # Phase 1 categorization training & evaluation
│   ├── needs_wants/                  # Expanding-median Needs vs Wants classifier
│   ├── scoring/                      # v1 rule-based engine & v2 ML risk classifier
│   ├── api/                          # FastAPI backend, Pydantic schemas & artifact loader
│   └── frontend/                     # Swiss Minimalist SPA (styles.css, index.html, dashboard.js)
├── tests/                            # 34 automated unit & integration tests
├── models_artifacts/                 # Serialized joblib models (*_20260829.joblib)
├── outputs/
│   ├── metrics/                      # JSON evaluation benchmarks & error analysis CSV
│   └── phase_summaries/              # Phase 1–3 development evaluation summaries
├── README.md                         # English documentation (this file)
└── README.th.md                      # Thai documentation
```

---

## ⚠️ Known Limitations & Methodological Rigor

1. **Synthetic Data Disclaimer:** All 1,646 transactions are synthetically generated to simulate First-Jobber spending habits with injected behavioral signals (such as late-night delivery and payday splurge patterns). High offline scores (e.g., v2 ML ROC-AUC `0.9832` and Recall `100.00%`) demonstrate that the pipeline reliably recovers those behavioral signals as a **proof-of-concept baseline**, rather than predicting real-world human psychology without domain adaptation.
2. **Cold-Start Rescaling:** During a user's first 30 days of transaction history, expanding-window Z-score anomalies are omitted and the remaining 3 rule factors (70 max points) are rescaled to a 0–100 scale so nudges remain functional immediately upon onboarding.

---

## 👨‍💻 Author & License

* **Developer:** Puttibenz ([github.com/puttibenz](https://github.com/puttibenz))
* **Tech Stack:** Python 3.11, FastAPI, Scikit-Learn, LightGBM, PyThaiNLP, Chart.js, Tailwind CSS, Docker, GitHub Actions
* **License:** Released under the [MIT License](LICENSE).
