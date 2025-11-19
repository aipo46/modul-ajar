import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { LessonPlanRequest, LoadingState } from './types';
import { generateLessonPlan } from './services/geminiService';
import { Cpu, AlertCircle } from './components/Icons';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [formData, setFormData] = useState<LessonPlanRequest>({
    subject: '',
    phase: '',
    grade: '',
    topic: '',
    duration: '',
    learningModel: '',
    characteristics: '',
  });

  const handleSubmit = async () => {
    setLoadingState(LoadingState.LOADING);
    setErrorMsg('');
    setGeneratedContent('');

    try {
      const result = await generateLessonPlan(formData);
      setGeneratedContent(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error: any) {
      setErrorMsg(error.message || "Terjadi kesalahan yang tidak diketahui.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-brand-200 selection:text-brand-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Modul Ajar AI</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Permendikbudristek 12/2024 & CP BSKAP 046/H/KR/2025</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
            <InputForm 
              formData={formData} 
              setFormData={setFormData} 
              onSubmit={handleSubmit}
              isLoading={loadingState === LoadingState.LOADING}
            />
            
            {/* Info Box */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 text-sm text-blue-800">
              <h4 className="font-semibold mb-1 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Tips Generasi
              </h4>
              <p>
                Semakin spesifik "Karakteristik Siswa" yang Anda masukkan (misal: gaya belajar visual, butuh remedial matematika dasar), semakin relevan modul yang dihasilkan.
              </p>
            </div>
          </div>

          {/* Right Column: Result */}
          <div className="lg:col-span-7 xl:col-span-8 h-[600px] lg:h-[calc(100vh-8rem)] min-h-[500px]">
            {loadingState === LoadingState.IDLE && (
              <div className="h-full bg-white rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-center p-8 text-slate-400">
                <Cpu className="w-16 h-16 mb-4 text-slate-200" />
                <h3 className="text-lg font-medium text-slate-600">Belum ada Modul Ajar</h3>
                <p>Isi formulir di sebelah kiri dan klik "Buat Modul Ajar" untuk memulai.</p>
              </div>
            )}

            {loadingState === LoadingState.LOADING && (
              <div className="h-full bg-white rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center p-8 animate-pulse">
                 <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4" />
                 <h3 className="text-lg font-medium text-slate-700">Sedang Menganalisis CP...</h3>
                 <p className="text-slate-500 max-w-md">AI sedang menyusun tujuan pembelajaran, kegiatan inti, dan asesmen sesuai regulasi terbaru.</p>
              </div>
            )}

            {loadingState === LoadingState.ERROR && (
              <div className="h-full bg-red-50 rounded-2xl border border-red-100 flex flex-col items-center justify-center text-center p-8">
                <AlertCircle className="w-16 h-16 text-red-400 mb-4" />
                <h3 className="text-lg font-medium text-red-800">Gagal Membuat Modul</h3>
                <p className="text-red-600 max-w-md mt-2">{errorMsg}</p>
                <button 
                  onClick={() => setLoadingState(LoadingState.IDLE)}
                  className="mt-4 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium"
                >
                  Coba Lagi
                </button>
              </div>
            )}

            {loadingState === LoadingState.SUCCESS && (
              <ResultDisplay content={generatedContent} />
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;