import { GoogleGenAI } from "@google/genai";
import { LessonPlanRequest } from "../types";
import { INITIAL_SYSTEM_INSTRUCTION } from "../constants";

// Initialize the Gemini client
// Ensure process.env.API_KEY is available in your environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLessonPlan = async (data: LessonPlanRequest): Promise<string> => {
  const prompt = `
    Buatkan Modul Ajar lengkap berbasis pendekatan **Deep Learning** untuk:
    - Mata Pelajaran: ${data.subject}
    - Fase: ${data.phase}
    - Kelas: ${data.grade}
    - Topik/Materi: ${data.topic}
    - Alokasi Waktu: ${data.duration}
    - Model Pembelajaran: ${data.learningModel}
    - Karakteristik Khusus/Catatan: ${data.characteristics || "Standar"}

    **INSTRUKSI KHUSUS**:
    1. **Profil Pelajar Pancasila**: Integrasikan secara eksplisit. Pada bagian 'Informasi Umum', sebutkan Dimensi dan Elemennya. Pada bagian 'Kegiatan Pembelajaran', tandai kegiatan yang membangun karakter tersebut (contoh: *[Bernalar Kritis]*).
    2. **Deep Learning**: Pastikan kegiatan inti mendorong pemahaman mendalam (making sense) dan transfer pengetahuan, bukan sekadar aktivitas prosedural.
    3. Mengacu pada CP Terbaru (BSKAP 046/H/KR/2025).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: INITIAL_SYSTEM_INSTRUCTION,
        temperature: 0.75, 
        maxOutputTokens: 8192,
      },
    });

    return response.text || "Maaf, terjadi kesalahan dalam menghasilkan konten.";
  } catch (error) {
    console.error("Error generating lesson plan:", error);
    throw new Error("Gagal menghubungi layanan AI. Pastikan koneksi internet stabil dan API Key valid.");
  }
};