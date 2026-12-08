# 🛡️ NoiseGuard AI

### AI-Powered Image & Audio Deepfake Detection System

NoiseGuard AI is an AI-powered detection platform designed to analyze images and audio files to identify suspicious noise patterns and detect potentially AI-generated or deepfake audio.

The platform combines image noise analysis with a machine-learning-based audio classification model in one application.

---

## 🚀 Features

### 🖼️ Image Noise Detection

- Upload images for noise analysis.
- Analyze image noise patterns.
- Generate visual analysis results.
- View previous image analysis history.

### 🎧 Audio Deepfake Detection

- Upload audio files for detection.
- Classify audio as Genuine or AI-Generated / Fake.
- Display prediction confidence.
- Show audio duration and sample rate.
- Uses a trained Random Forest machine learning model.

### 📊 Dashboard & Analytics

- View image and audio detection features.
- Access analysis history.
- View analytics and detection results.
- Generate reports where supported by the application.

---

## 🗺️ Project Architecture Map

```mermaid
flowchart TD
    A["User"] --> B["React + TypeScript Frontend"]

    B --> C["Dashboard"]
    B --> D["Image Detection"]
    B --> E["Audio Detection"]
    B --> F["History & Analytics"]

    D --> G["Django REST Backend"]
    E --> G
    F --> G

    G --> H["Image Noise Analysis"]
    G --> I["Audio Prediction"]

    I --> J["Librosa Feature Extraction"]
    J --> K["Random Forest Model"]

    H --> L["Image Analysis Results"]
    K --> M["Genuine / AI-Generated Result"]

    L --> N["Frontend Results"]
    M --> N
```

---

## 🛠️ Technology Stack

| Category             | Technologies            |
| -------------------- | ----------------------- |
| Frontend             | React, TypeScript, Vite |
| Backend              | Python, Django          |
| Machine Learning     | Scikit-learn            |
| Audio Processing     | Librosa                 |
| Audio Classification | Random Forest           |
| Data Processing      | NumPy                   |
| Version Control      | Git, GitHub             |

---

## 📂 Project Structure

```text
NoiseGuard-AI/
│
├── backend/
│   ├── venv/
│   └── config/
│       ├── manage.py
│       ├── config/
│       ├── detector/
│       │   ├── models.py
│       │   ├── views.py
│       │   ├── urls.py
│       │   ├── noise_analysis.py
│       │   └── audio_prediction.py
│       │
│       ├── download_dataset.py
│       └── train_audio_model.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── App.css
│   └── package.json
│
├── ml_models/
│   └── audio_deepfake_model.pkl
│
└── README.md
```

*Note: The trained model and audio dataset are excluded from GitHub to avoid uploading large files. Generate the model locally using the training script before using audio prediction.*

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tejas6533/NoiseGuard-AI.git
cd NoiseGuard-AI
```

### 2. Backend Setup

Open PowerShell:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1

cd config
```

Install the backend dependencies listed in your project's requirements file.

### 3. Prepare the Audio Dataset and Model

From the `backend/config` directory, download the dataset and train the model:

```powershell
python download_dataset.py
python train_audio_model.py
```

The trained model should be available at:

```text
ml_models/audio_deepfake_model.pkl
```

Ensure the model is saved at the project-root `ml_models` directory expected by the prediction code.

### 4. Run Django Backend

From `backend/config`:

```powershell
python manage.py migrate
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 5. Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

---

## 🔗 API Endpoints

| Method | Endpoint              | Description              |
| ------ | --------------------- | ------------------------ |
| GET    | `/api/`               | Backend home             |
| POST   | `/api/analyze/`       | Image analysis           |
| GET    | `/api/history/`       | Image analysis history   |
| POST   | `/api/audio-analyze/` | Audio deepfake detection |

---

## 🧠 Audio Detection Model

The audio detection system uses a supervised Random Forest classifier.

**Feature extraction includes:**

- MFCC mean and standard deviation.
- Spectral centroid.
- Spectral bandwidth.
- Spectral rolloff.
- Zero-crossing rate.
- RMS energy.

**Dataset used:** SecureAudio Corpus Standardized.

**Dataset split:**

- Training: 1,492 audio files.
- Testing: 374 audio files.
- Genuine and fake audio samples.

### Model Evaluation

\<details> \<summary>View test results\</summary>

| Metric    | Genuine Audio | Fake Audio |
| --------- | ------------: | ---------: |
| Precision |           96% |        98% |
| Recall    |           98% |        96% |
| F1-score  |           97% |        97% |

**Test accuracy: 97.06%**

These results are from the held-out test split of the selected dataset. Performance may differ on unfamiliar AI voice generators and real-world recordings.

\</details>

---

## ⚠️ Disclaimer

NoiseGuard AI is an experimental detection and analysis tool. Its predictions are not definitive proof that an image or audio recording is authentic or manipulated. Results may vary depending on file quality, recording conditions, and unfamiliar generation methods.

---

## 👨‍💻 Developer

**Tejas Tagde**

GitHub: [https://github.com/tejas6533](https://github.com/tejas6533)

---

⭐ If you find this project useful, consider giving the repository a star!


---

**Built with Django, React, TypeScript, and OpenCV.**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/27a1ead9-782a-4f7d-b95c-a2deaee8275c" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d03915ad-1270-4054-bfef-f93ad87b9643" />


