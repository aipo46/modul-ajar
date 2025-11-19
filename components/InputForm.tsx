import React from 'react';
import { LessonPlanRequest } from '../types';
import { PHASES, LEARNING_MODELS } from '../constants';
import { Sparkles, Clock, BookOpen, GraduationCap, FileText } from './Icons';

interface InputFormProps {
  formData: LessonPlanRequest;
  setFormData: React.Dispatch<React.SetStateAction<LessonPlanRequest>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ formData, setFormData, onSubmit, isLoading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
      <div className="bg-brand-600 p-6 text-white">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Informasi Modul
        </h2>
        <p className="text-brand-100 text-sm mt-1">
          Lengkapi data di bawah ini untuk menyusun modul ajar sesuai regulasi terbaru.
        </p>
      </div>

      <div className="p-6 space-y-5">
        {/* Subject & Grade Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-brand-500" />
              Mata Pelajaran
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Contoh: Matematika, IPAS"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
              <GraduationCap className="w-4 h-4 text-brand-500" />
              Fase
            </label>
            <select
              name="phase"
              value={formData.phase}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white"
            >
              <option value="" disabled>Pilih Fase</option>
              {PHASES.map(phase => (
                <option key={phase.value} value={phase.value}>{phase.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grade Details & Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Kelas Spesifik</label>
            <input
              type="text"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              placeholder="Contoh: Kelas 4"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
              <Clock className="w-4 h-4 text-brand-500" />
              Alokasi Waktu
            </label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="Contoh: 2 x 35 Menit"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Topic */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">Topik / Materi Pokok</label>
          <input
            type="text"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            placeholder="Contoh: Siklus Air, Pecahan Senilai"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
          />
        </div>

        {/* Learning Model */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">Model Pembelajaran</label>
          <select
            name="learningModel"
            value={formData.learningModel}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white"
          >
            <option value="" disabled>Pilih Model</option>
            {LEARNING_MODELS.map(model => (
              <option key={model.value} value={model.value}>{model.label}</option>
            ))}
          </select>
        </div>

        {/* Specific Needs */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">Karakteristik Siswa / Catatan Khusus (Opsional)</label>
          <textarea
            name="characteristics"
            value={formData.characteristics}
            onChange={handleChange}
            rows={3}
            placeholder="Contoh: 3 siswa slow learner, fokus pada kegiatan kinestetik..."
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all resize-none"
          />
        </div>

        <button
          onClick={onSubmit}
          disabled={isLoading || !formData.subject || !formData.topic || !formData.phase}
          className={`w-full py-3 rounded-lg font-semibold text-white shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95
            ${isLoading || !formData.subject || !formData.topic || !formData.phase 
              ? 'bg-slate-300 cursor-not-allowed shadow-none' 
              : 'bg-brand-600 hover:bg-brand-700'}`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Sedang Menyusun...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Buat Modul Ajar
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputForm;