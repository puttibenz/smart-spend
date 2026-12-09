# SmartSpend AI 🧠💸

**🌐 [English](README.md) | ภาษาไทย**

> **ระบบจำแนกหมวดหมู่รายจ่ายอัตโนมัติด้วย NLP (ไทย/อังกฤษ) + ระบบประเมินความเสี่ยงพฤติกรรมใช้จ่ายตามอารมณ์ (Impulse Buying Risk Scoring) สำหรับ First Jobber พร้อม Interactive Web Dashboard, REST API, Docker และ CI**

[![Python Version](https://img.shields.io/badge/python-3.11%2B-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.112.2-009688.svg?logo=fastapi)](https://fastapi.tiangolo.com)
[![Scikit-Learn](https://img.shields.io/badge/scikit--learn-1.5.1-F7931E.svg?logo=scikit-learn)](https://scikit-learn.org/)
[![LightGBM](https://img.shields.io/badge/LightGBM-4.5.0-brightgreen.svg)](https://lightgbm.readthedocs.io/)
[![CI](https://github.com/puttibenz/smart-spend/actions/workflows/ci.yml/badge.svg)](https://github.com/puttibenz/smart-spend/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/tests-34%2F34%20passed%20(100%25)-success.svg)](tests/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 📌 ภาพรวมโครงการ (Executive Summary)

**SmartSpend AI** เป็น Solo Portfolio Project ที่พัฒนาขึ้นเพื่อตอบโจทย์ปัญหาทางการเงินของกลุ่ม **First Jobber (คนเริ่มทำงาน)** ซึ่งมักประสบปัญหาการซื้อของตามอารมณ์ (Impulse Buying) ในช่วงดึกหรือช่วงหลังเงินเดือนออก โดยระบบประกอบด้วย 3 ส่วนหลัก:

1. **Expense Categorization (NLP):** จำแนกหมวดหมู่รายจ่ายภาษาไทย/อังกฤษ 6 หมวดหมู่อัตโนมัติ (`food`, `transport`, `shopping`, `bills`, `entertainment`, `other`) ด้วย PyThaiNLP (`newmm`) + TF-IDF + Machine Learning
2. **Impulse Risk Scoring & Needs/Wants Engine:**
   - **Needs vs Wants Tagging:** จำแนกระดับ Transaction ด้วย Expanding Category Median (`Amount > 1.5x Median`) ปราศจาก Feature Double-Counting
   - **Dual Impulse Scoring:** ประเมินความเสี่ยงด้วย **v1 Rule-Based Score (0–100)** พร้อม Cold-Start Rescaling (30 วันแรก) และ **v2 Machine Learning Model (Logistic Regression)** ที่ผ่านการพิสูจน์ด้วย **5-Fold Stratified Cross-Validation**
3. **Interactive Dashboard & REST API:** พัฒนาด้วย FastAPI + SPA ดีไซน์ **Swiss Modernism 2.0** (Tailwind CSS + Chart.js + CSS Design Tokens) ในโครงสร้าง **Left Sidebar 5 แท็บ** (`Overview`, `Spending Heatmap`, `Live Predictor`, `Transactions`, `Model Benchmarks`) บนพื้นเรียบเส้นคั่นบาง `1px` รองรับ **สลับภาษา EN / ไทย**, **Light / Dark Mode**, ตารางหมวดหมู่ที่คลิกกรองธุรกรรมได้ทันที, **Spending Heatmap 7×24 พร้อม Inline Inspector** และ Live AI Predictor พร้อม `Dockerfile` และ GitHub Actions CI

---

## 🖥️ ตัวอย่างหน้าจอการใช้งาน (Interactive Dashboard Preview)

> *หมายเหตุ: ภาพตัวอย่างแสดงโหมดเริ่มต้น **English Crisp Editorial Light** (ผู้ใช้สามารถสลับเป็น **ภาษาไทย** หรือ **Dark Mode** ได้จากมุมล่างของ Sidebar ทันที)*

### 1. KPI Summary, Needs vs Wants, Monthly Trends & Category Breakdown
![Dashboard Overview](docs/assets/dashboard-overview.png)

### 2. 7×24 Accessible Spending Heatmap & Live Cell Inspector
![Spending Heatmap Matrix](docs/assets/spending-heatmap.png)

### 3. Live AI Predictor & Inference Breakdown
![Live AI Predictor](docs/assets/live-predictor.png)

---

## 🧩 สถาปัตยกรรมระบบ (System Architecture)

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

## 📊 ผลลัพธ์การประเมินและ Benchmark (Evaluation Results)

### 1. Phase 1 — Expense Categorization Performance
ทดสอบบน Test Set 662 รายการ (จาก 1,646 รายการ) ที่มี Realistic Noise (Ambiguous Memos, Typos) และ **20% Unseen Merchants (Zero-Shot Generalization)**:

| Model | Accuracy | Macro-F1 | Weighted-F1 | Status vs Baseline |
|---|---|---|---|---|
| **Keyword Baseline** | 77.95% | **0.7319** | 81.45% | *Baseline Reference* |
| **Logistic Regression (Best Model)** | **94.56%** | **0.9396** | **94.61%** | **PASS (+20.77% Macro-F1 Gain)** |
| **LightGBM** | 88.07% | 0.8909 | 88.20% | **PASS** |

* **Seen Merchant Accuracy:** 98.79% (244/247 tx)
* **Unseen Merchant Accuracy:** 92.05% (382/415 tx) *(Floor ≥ 60.00%)*
* **Generalization Gap:** 6.74% *(Threshold ≤ 20.00%)*

---

### 2. Phase 2 — Needs/Wants & Impulse Scoring Performance
* **Needs vs Wants Accuracy เทียบ Ground Truth:** **83.48%** (Precision: 78.41%, Recall: 92.34%, F1: 84.80%)
* **Impulse Risk Scoring Comparison:**

| Model / Engine | Test Precision | Test Recall | Test F1-Score | ROC-AUC | PR-AUC | 5-Fold CV Mean F1 | Status |
|---|---|---|---|---|---|---|---|
| **v1 Rule-Based (Baseline)** | **82.54%** | 29.38% | **0.4333** | 0.9708 | 0.7198 | - | *Baseline* |
| **v2 ML (Logistic Regression)** | 67.31% | **100.00%** | **0.8046** | **0.9832** | **0.8258** | **0.7963 ± 0.0236** | **PASS (+37.13% Gain)** |
| **v2 ML (LightGBM)** | 71.11% | 91.43% | 0.8000 | 0.9794 | 0.7901 | - | *Runner-up* |

---

### 3. Phase 3 — Dashboard, API & CI Verification
* **Data Consistency:** ตัวเลขสถิติบน Dashboard ตรงกับชุดข้อมูลจริง 1,646 รายการ 100%
* **Zero Train-Serve Skew:** การทำนายสดผ่าน `POST /api/predict` เรียกใช้โมดูล Preprocessing และ Feature Extraction เดียวกันกับการเทรนโดยตรง
* **Automated Test Coverage:** Unit & Integration Tests **ผ่านครบ 34/34 Tests (100%)** บน Python 3.11 พร้อม CI pipeline ที่รันทั้ง pytest และ Docker smoke tests

---

## 🏗️ โครงสร้างโปรเจกต์ (Project Structure)

```text
smart-spend/
├── .github/workflows/
│   └── ci.yml                        # GitHub Actions CI (Pytest + Docker smoke test)
├── config.yaml                       # Centralized configuration & hyper-parameters
├── Dockerfile                        # Non-root python:3.11-slim container (libgomp1 + HEALTHCHECK)
├── .dockerignore                     # Docker build context exclusions
├── LICENSE                           # MIT License
├── pyproject.toml                    # Pytest configuration (pythonpath = ["."])
├── requirements.txt                  # Pinned dependencies (Python 3.11+)
├── docs/
│   └── assets/                       # Dashboard, Heatmap, and Live Predictor screenshots
├── data/
│   ├── raw/                          # Synthetic transaction dataset (transactions.csv)
│   └── processed/                    # Preprocessed train/test splits (Custom 2-Stage Split)
├── src/
│   ├── data_generation/              # Decoupled pools synthetic data generator
│   ├── nlp/                          # PyThaiNLP cleaning, tokenization, TF-IDF vectorizer
│   ├── models/                       # Categorization training and evaluation
│   ├── needs_wants/                  # Needs vs Wants classifier with expanding median override
│   ├── scoring/                      # v1 Rule-based impulse engine & v2 ML classifier
│   ├── api/                          # FastAPI Backend, Pydantic Schemas & Artifact Loader
│   └── frontend/                     # Swiss Minimalist SPA (styles.css, index.html, dashboard.js)
├── tests/                            # 34 Automated Unit & Integration Tests
├── models_artifacts/                 # Serialized joblib pipelines (*_20260829.joblib)
├── outputs/
│   ├── metrics/                      # JSON evaluation metrics & error analysis CSV
│   └── phase_summaries/              # Phase 1–3 evaluation review summaries
├── README.md                         # English Portfolio README
└── README.th.md                      # Thai README (this file)
```

---

## 🚀 คู่มือการติดตั้งและใช้งาน (Quickstart)

### วิธีที่ 1: รันบนเครื่อง (Local Setup — Python 3.11+)

```powershell
# Clone repository
git clone https://github.com/puttibenz/smart-spend.git
cd smart-spend

# Create Virtual Environment (Python 3.11)
py -3.11 -m venv .venv
.\.venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run automated test suite (34 tests)
pytest

# Launch Interactive Web Dashboard & API
uvicorn src.api.main:app --host 127.0.0.1 --port 8000 --reload
```

เปิดเว็บเบราว์เซอร์ไปที่ **`http://127.0.0.1:8000`** เพื่อใช้งาน Dashboard

### วิธีที่ 2: รันด้วย Docker (พร้อม Deploy บน Hugging Face Spaces / Render)

```bash
# Build image
docker build -t smartspend-ai .

# Run with default port 7860 (Hugging Face Spaces compatible)
docker run -p 7860:7860 smartspend-ai

# Or override PORT (e.g., Render / local port 8000)
docker run -e PORT=8000 -p 8000:8000 smartspend-ai
```

---

## 📡 เอกสาร REST API (Endpoints)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | เสิร์ฟ Interactive Dashboard SPA |
| `GET` | `/health` | ตรวจสถานะความพร้อมของ API, Artifacts และ Dataset (สำหรับ Docker `HEALTHCHECK` / Render / HF Spaces) |
| `GET` | `/api/summary` | สรุปภาพรวม KPIs, Needs vs Wants, Impulse stats, Monthly Trend |
| `GET` | `/api/transactions` | รายการธุรกรรมทั้งหมด (รองรับ `limit`, `skip`, `category`, `search`, `is_nudge_only`) |
| `GET` | `/api/heatmap` | ข้อมูลตาราง 2 มิติ (Day of Week 7 วัน × Hour 24 ชม.) |
| `GET` | `/api/metrics` | ข้อมูล Performance Metrics จาก Phase 1 & 2 และ Config Thresholds |
| `POST` | `/api/predict` | ทำนายหมวดหมู่ NLP + Needs/Wants + Dual Impulse Risk Score แบบ Real-Time |

---

## ⚠️ ข้อจำกัดและหลักการทางระเบียบวิธี (Known Limitations & Methodological Rigor)

1. **Synthetic Data Disclaimer:** ข้อมูลทั้งหมด 1,646 รายการเป็น Synthetic Data ที่จำลองพฤติกรรม First Jobber โดยมีการฝังรูปแบบความเสี่ยง (เช่น การสั่งอาหารรอบดึกและช่วงเงินเดือนออก) ไว้ในชุดข้อมูล ค่าประสิทธิภาพโมเดลที่สูง (เช่น ROC-AUC 0.9832 และ Recall 100%) สะท้อนถึงความสามารถในการจับสัญญาณที่ฝังไว้ในข้อมูลจำลองเป็นหลัก และทำหน้าที่เป็น Proof-of-Concept Baseline ก่อนนำไปใช้กับข้อมูลผู้ใช้จริงที่มีบริบททางอารมณ์ซับซ้อนกว่า
2. **Cold-Start Rescaling:** ในช่วง 30 วันแรก การคำนวณ Z-score จะถูกข้าม และ Rescale คะแนนจาก 3 ปัจจัยที่เหลือ (70 คะแนน) เป็น 100 คะแนนเต็ม เพื่อให้ระบบยังทำงานได้แม้ไม่มีประวัติในอดีต

---

## 👨‍💻 Author & License

* **Developer:** Puttibenz
* **Tech Stack:** Python 3.11, FastAPI, Scikit-Learn, LightGBM, PyThaiNLP, Chart.js, Tailwind CSS, Docker, GitHub Actions
* **License:** เผยแพร่ภายใต้สัญญาอนุญาต [MIT License](LICENSE)
