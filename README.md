# NoiseGuard AI – Image Noise Forensic Analysis

NoiseGuard AI is a web-based image noise analysis system built using Django, React, and TypeScript. It analyzes image noise patterns and generates a noise residual heatmap to help users inspect image characteristics.

## Features

- Upload JPG, JPEG, and PNG images
- Analyze image noise patterns
- Calculate noise mean, standard deviation, and variance
- Measure image sharpness and high-frequency details
- Generate a noise residual heatmap
- View previous analysis records
- Dashboard with analysis statistics
- Download analysis reports in CSV and PDF formats

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Axios
- Chart.js
- Lucide React
- jsPDF

**Backend**
- Python
- Django
- Django REST Framework
- OpenCV
- NumPy
- SQLite

## Project Structure

```text
DeepfakeNoiseDetection/
│
├── backend/
│   ├── config/
│   │   ├── config/
│   │   └── detector/
│   └── venv/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tejas6533/NoiseGuard-AI.git
cd NoiseGuard-AI
```

### 2. Backend Setup

Open a terminal:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install django djangorestframework django-cors-headers opencv-python numpy pillow scikit-learn joblib
```

Go to the Django project folder:

```powershell
cd config
python manage.py migrate
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

API endpoint:

`http://127.0.0.1:8000/api/`

### 3. Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173/`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/` | Backend status |
| POST | `/api/analyze/` | Analyze uploaded image |
| GET | `/api/history/` | Retrieve analysis history |

## Analysis Metrics

| Metric | Description |
|---|---|
| Noise Mean | Average intensity of the residual image |
| Noise Standard Deviation | Variation in residual intensity |
| Noise Variance | Statistical variance of residual values |
| Sharpness | Measures image detail using Laplacian variance |
| High Frequency | Average magnitude of high-frequency image details |

## Important Note

NoiseGuard AI is an image noise forensic analysis tool. Noise patterns and heatmaps can help inspect image characteristics, but they cannot independently prove whether an image is real, fake, or manipulated.

## Future Improvements

- Advanced image forensic analysis
- More noise analysis techniques
- Improved analytics and visual reports
- Cloud deployment

## Author

**Tejas Tagde**

GitHub: https://github.com/tejas6533

---

**Built with Django, React, TypeScript, and OpenCV.**