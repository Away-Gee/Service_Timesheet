import { useState } from 'react';
import html2pdf from 'html2pdf.js';

export const useReportActions = (timeSheetNo: string) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDownload = async (elementId: string) => {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    setIsProcessing(true);
    
    // Temporarily hide elements marked with .pdf-hide before capturing
    const hideEls = element.querySelectorAll('.pdf-hide');
    hideEls.forEach((el: any) => { el.style.opacity = '0'; });
    
    try {
      const filename = `Service Time Sheet_${timeSheetNo}.pdf`;
      const opt = {
        margin:       0,
        filename:     filename,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 1.5, useCORS: true },
        pagebreak:    { mode: ['css', 'legacy'] },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      const blob = await html2pdf().set(opt as any).from(element).output('blob');
      fallbackDownload(blob, filename);
    } catch (err) {
      console.error(err);
      alert('Could not generate PDF. Please use the Print Report button.');
    } finally {
      // Restore hidden elements
      hideEls.forEach((el: any) => { el.style.opacity = '1'; });
      setIsProcessing(false);
    }
  };

  const fallbackDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 100);
  };

  const handlePrint = () => {
    document.title = `Service Time Sheet_${timeSheetNo}`;
    window.print();
  };

  return {
    isProcessing,
    handleDownload,
    handlePrint
  };
};
