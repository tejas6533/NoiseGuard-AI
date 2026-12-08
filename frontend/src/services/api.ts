
import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});

// IMAGE ANALYSIS

export interface NoiseAnalysis {
    noise_mean: number;
    noise_std: number;
    noise_variance: number;
    sharpness: number;
    high_frequency: number;
}

export interface AnalysisResponse {
    message: string;
    status: string;
    image_name: string;
    analysis: NoiseAnalysis;
    heatmap_url: string;
}

export interface HistoryRecord extends NoiseAnalysis {
    id: number;
    image_name: string;
    created_at: string;
}

export const analyzeImage = async (
    image: File
): Promise<AnalysisResponse> => {
    const formData = new FormData();
    formData.append("image", image);

    const response = await API.post<AnalysisResponse>(
        "analyze/",
        formData
    );

    return response.data;
};

export const checkBackend = async () => {
    const response = await API.get("");
    return response.data;
};

export const getAnalysisHistory = async (): Promise<HistoryRecord[]> => {
    const response = await API.get<HistoryRecord[]>("history/");
    return response.data;
};

// AUDIO DEEPFAKE DETECTION

export interface AudioAnalysisResponse {
    message: string;
    status: string;
    file_name: string;
    prediction: "real" | "fake";
    result: string;
    confidence: number;
    duration: number;
    sample_rate: number;
    model_accuracy: number;
    note: string;
}

export const analyzeAudio = async (
    audio: File
): Promise<AudioAnalysisResponse> => {
    const formData = new FormData();
    formData.append("audio", audio);

    const response = await API.post<AudioAnalysisResponse>(
        "audio-analyze/",
        formData
    );

    return response.data;
};
