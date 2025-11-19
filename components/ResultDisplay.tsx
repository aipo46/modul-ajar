import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Download, CheckCircle2, FileText, FileDown, Printer } from './Icons';

interface ResultDisplayProps {
  content: string;
}

declare const html2pdf: any;

const ResultDisplay: React.FC<ResultDisplayProps> = ({ content }) => {
  const [copied, setCopied] = React.useState(false);
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    const element = document.getElementById('module-content');
    
    // Options for html2pdf
    const opt = {
      margin:       [0.5, 0.5, 0.5, 0.5], // top, left, bottom, right
      filename:     'Modul_Ajar_AI.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    if (typeof html2pdf !== 'undefined' && element) {
      html2pdf().set(opt).from(element).save().then(() => {
        setIsDownloading(false);
      });
    } else {
      console.error("html2pdf not loaded");
      setIsDownloading(false);
      // Fallback to window.print
      window.print();
    }
  };

  const handleDownloadDocx = () => {
    setIsDownloading(true);
    try {
      const element = document.getElementById('module-content');
      if (!element) return;

      const preHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Modul Ajar</title>
      <style>
        body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.5; }
        h1, h2, h3, h4, h5, h6 { font-family: 'Arial', sans-serif; color: #000; font-weight: bold; }
        h1 { font-size: 24pt; text-align: center; margin-bottom: 24px; }
        h2 { font-size: 16pt; margin-top: 18px; margin-bottom: 12px; border-bottom: 1px solid #ccc; }
        h3 { font-size: 14pt; margin-top: 14px; margin-bottom: 10px; }
        p { margin-bottom: 12px; text-align: justify; }
        ul, ol { margin-bottom: 12px; }
        li { margin-bottom: 6px; }
        table { border-collapse: collapse; width: 100%; margin-bottom: 18px; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; }
        strong { font-weight: bold; }
      </style>
      </head><body>`;
      const postHtml = "</body></html>";
      
      // Get inner HTML
      const contentHtml = element.innerHTML;
      const html = preHtml + contentHtml + postHtml;

      const blob = new Blob(['\ufeff', html], {
          type: 'application/msword'
      });
      
      // Create download link
      const downloadLink = document.createElement("a");
      document.body.appendChild(downloadLink);
      
      // Create URL
      const url = URL.createObjectURL(blob);
      downloadLink.href = url;
      downloadLink.download = 'Modul_Ajar_AI.doc'; // .doc is more reliable for HTML content than .docx without full XML structure
      
      downloadLink.click();
      
      // Cleanup
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Download failed", e);
    } finally {
      setIsDownloading(false);
    }
  };

  if (!content) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden h-full flex flex-col animate-fade-in-up">
      <div className="bg-slate-50 border-b border-slate-200 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sticky top-0 z-10">
        <div className="flex items-center gap-2 text-slate-700 font-semibold">
          <FileText className="w-5 h-5 text-brand-600" />
          <span>Pratinjau Modul</span>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleDownloadDocx}
            disabled={isDownloading}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors disabled:opacity-50"
            title="Download sebagai File Word"
          >
            <FileDown className="w-4 h-4" />
            Word
          </button>
          
          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors disabled:opacity-50"
            title="Download sebagai PDF"
          >
            <Printer className="w-4 h-4" />
            PDF
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
            title="Salin teks Markdown"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <Download className="w-4 h-4" />}
            {copied ? 'Tersalin' : 'Salin'}
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-white">
        <div id="module-content" className="prose prose-brand prose-slate max-w-none p-2">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;