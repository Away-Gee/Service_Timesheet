import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Wrench } from 'lucide-react';
import { getTodayDate } from './constants';
import { Section1, Section2 } from './components/FormSections1';
import { Section3, Section4 } from './components/FormSections2';
import { Section5, Section6 } from './components/FormSections3';
import { Section7, Section8, Section9 } from './components/FormSections4';

export default function App() {
  const [formData, setFormData] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('service_timesheet_form_data');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error loading state from localStorage:', e);
    }
    return {
      initials: "", responderEmail: "", jobQueue: "", company: "",
      vehicleType: "", coWorkers: [],
      customerCompany: "", contactPerson: "", position: "", mobile: "", customerEmail: "",
      machines: [
        {
          id: 1, principal: "", principalOther: "", model: "", serialNo: "", year: "", warrantyStatus: "", nameplatePhoto: null,
          jobSubject: "", jobSubjectOther: "", 
          problemFound: "", causesAndSolutions: "", 
          nextAction: "", nextActionOther: "", remark: "",
          workPhotos: [null, null, null, null], baseRatio: null, isPortrait: null
        }
      ],
      startWorkDate: getTodayDate(), endWorkDate: getTodayDate(),
      departureTime: "", arriveTime: "", workStartTime: "", workEndTime: "", 
      workingConditions: [], jobNoType: "", projectNo: "", caseNo: "", 
      hourlyFee: "", travelFee: "",
      technicianName: "", techPosition: "", custName: "", custPosition: "",
      workDate: getTodayDate(), custSignatureDate: getTodayDate(),
      techSignature: null, custSignature: null
    };
  });

  const [step, setStep] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('service_timesheet_step');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 1 && parsed <= 9) return parsed;
      }
    } catch (e) {
      console.warn('Error loading step from localStorage:', e);
    }
    return 1;
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null); 

  const techCanvasRef = useRef<HTMLCanvasElement>(null);
  const custCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef({ tech: false, cust: false });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('service_timesheet_form_data', JSON.stringify(formData));
    } catch (e) {
      console.warn('Failed to save formData to localStorage:', e);
    }
  }, [formData]);

  useEffect(() => {
    try {
      localStorage.setItem('service_timesheet_step', String(step));
    } catch (e) {
      console.warn('Failed to save step to localStorage:', e);
    }
  }, [step]);

  const handleReset = () => {
    try {
      localStorage.removeItem('service_timesheet_form_data');
      localStorage.removeItem('service_timesheet_step');
    } catch (e) {
      console.error(e);
    }
    setFormData({
      initials: "", responderEmail: "", jobQueue: "", company: "",
      vehicleType: "", coWorkers: [],
      customerCompany: "", contactPerson: "", position: "", mobile: "", customerEmail: "",
      machines: [
        {
          id: 1, principal: "", principalOther: "", model: "", serialNo: "", year: "", warrantyStatus: "", nameplatePhoto: null,
          jobSubject: "", jobSubjectOther: "", 
          problemFound: "", causesAndSolutions: "", 
          nextAction: "", nextActionOther: "", remark: "",
          workPhotos: [null, null, null, null], baseRatio: null, isPortrait: null
        }
      ],
      startWorkDate: getTodayDate(), endWorkDate: getTodayDate(),
      departureTime: "", arriveTime: "", workStartTime: "", workEndTime: "", 
      workingConditions: [], jobNoType: "", projectNo: "", caseNo: "", 
      hourlyFee: "", travelFee: "",
      technicianName: "", techPosition: "", custName: "", custPosition: "",
      workDate: getTodayDate(), custSignatureDate: getTodayDate(),
      techSignature: null, custSignature: null
    });
    setStep(1);
  };

  useEffect(() => { window.scrollTo(0, 0); }, [step]);

  const handleInitialsChange = (val: string) => {
    const p = val.split('\u00A0\u00A0:\u00A0\u00A0');
    setFormData((prev: any) => ({ ...prev, initials: val, technicianName: p.length > 1 ? p[1] : "" }));
  };

  const handleMachineChange = (idx: number, field: string, val: any) => {
    const next = [...formData.machines]; 
    next[idx][field] = val;
    setFormData((prev: any) => ({ ...prev, machines: next }));
  };

  const addMachine = () => {
    setFormData((prev: any) => ({ ...prev, machines: [...prev.machines, { 
      id: Date.now(), principal: "", principalOther: "", model: "", serialNo: "", year: "", warrantyStatus: "", nameplatePhoto: null, 
      jobSubject: "", problemFound: "", causesAndSolutions: "", nextAction: "", workPhotos: [null, null, null, null], baseRatio: null, isPortrait: null
    }] }));
  };

  const removeMachine = (idx: number) => {
    setFormData((prev: any) => ({ ...prev, machines: prev.machines.filter((_, i) => i !== idx) }));
  };

  const handleCoWorkerToggle = (label: string) => {
    setFormData((prev: any) => {
      let next = [...prev.coWorkers];
      if (label === "คนเดียว") next = ["คนเดียว"];
      else {
        next = next.filter((c: string) => c !== "คนเดียว");
        if (next.includes(label)) next = next.filter((c: string) => c !== label); else next.push(label);
      }
      return { ...prev, coWorkers: next };
    });
  };

  const handleMobileChange = (e: any) => {
      let val = e.target.value.replace(/\D/g, ''); 
      if (val.length > 10) val = val.slice(0, 10);
      let formatted = val;
      if (val.length > 3 && val.length <= 6) formatted = `${val.slice(0, 3)}-${val.slice(3)}`;
      else if (val.length > 6) formatted = `${val.slice(0, 3)}-${val.slice(3, 6)}-${val.slice(6)}`;
      setFormData((prev: any) => ({ ...prev, mobile: formatted }));
  };

  const handleProjectNoChange = (e: any) => {
      let val = e.target.value.replace(/\D/g, ''); 
      if (val.length > 7) val = val.slice(0, 7);
      let formatted = val;
      if (val.length > 4) formatted = `${val.slice(0, 4)}-${val.slice(4)}`;
      setFormData((prev: any) => ({ ...prev, projectNo: formatted }));
  };

  const handleCaseNoChange = (e: any) => {
      let val = e.target.value.toUpperCase();
      if (!val.startsWith('CS-')) val = 'CS-' + val.replace(/^CS-?/, '');
      let raw = val.slice(3).replace(/\D/g, '');
      if (raw.length > 9) raw = raw.slice(0, 9);
      let formatted = 'CS-';
      if (raw.length > 0) formatted += raw.slice(0, 2);
      if (raw.length > 2) formatted += '-' + raw.slice(2);
      setFormData((prev: any) => ({ ...prev, caseNo: formatted }));
  };

  const handleNameplateUpload = async (mIdx: number, e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = ''; 
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const w = img.width;
      const h = img.height;
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const isPortrait = h > w;
      
      if (isPortrait) {
        alert("คำแนะนำ: ตรวจพบว่าเป็นรูปแนวตั้ง เพื่อความสวยงามสูงสุดของเอกสารรายงาน แนะนำให้ถ่ายหรืออัปโหลดเป็น 'รูปแนวนอน' นะครับ");
      }
      
      canvas.width = w;
      canvas.height = h;
      ctx?.drawImage(img, 0, 0, w, h);
      
      const finalData = canvas.toDataURL('image/jpeg', 0.4); // Compress bytes (not width/height) for instant rendering
      handleMachineChange(mIdx, 'nameplatePhoto', finalData);
      URL.revokeObjectURL(objectUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const handleWorkPhotoUpload = async (mIdx: number, pIdx: number, e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = ''; 
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const isPortrait = img.height > img.width;
      const ratio = isPortrait ? (img.height / img.width) : (img.width / img.height);
      const machine = formData.machines[mIdx];
      const hasExistingPhotos = machine.workPhotos.some((p: any) => p !== null);
      const targetRatio = hasExistingPhotos ? machine.baseRatio : null;
      const targetIsPortrait = hasExistingPhotos ? machine.isPortrait : null;

      if (targetRatio !== null) {
          if (isPortrait !== targetIsPortrait || Math.abs(ratio - targetRatio) > 0.25) {
              alert("คำแนะนำ: รูปภาพนี้มีแนวตั้ง/แนวนอน หรืออัตราส่วนต่างจากรูปแรก เพื่อการจัดเรียงหน้ารายงานที่สวยงามเป็นระเบียบ แนะนำให้ใช้รูปถ่ายในแนวเดียวกันทุกรูปนะครับ");
          }
      }

      const w = img.width;
      const h = img.height;
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, w, h);
      const finalData = canvas.toDataURL('image/jpeg', 0.4); // Compress bytes (not width/height) for instant rendering
      
      setFormData((prev: any) => {
        const next = [...prev.machines];
        next[mIdx] = { ...next[mIdx], workPhotos: [...next[mIdx].workPhotos] };
        next[mIdx].workPhotos[pIdx] = finalData;
        if (!hasExistingPhotos) {
            next[mIdx].baseRatio = ratio;
            next[mIdx].isPortrait = isPortrait;
        }
        return { ...prev, machines: next };
      });
      URL.revokeObjectURL(objectUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const deleteWorkPhoto = (mIdx: number, pIdx: number) => {
    setFormData((prev: any) => {
      const next = [...prev.machines];
      next[mIdx] = { ...next[mIdx], workPhotos: [...next[mIdx].workPhotos] };
      next[mIdx].workPhotos[pIdx] = null;
      if (!next[mIdx].workPhotos.some((p: any) => p !== null)) {
          next[mIdx].baseRatio = null;
          next[mIdx].isPortrait = null;
      }
      return { ...prev, machines: next };
    });
  };

  const handleWorkingConditions = (val: string) => {
    setFormData((prev: any) => {
      let curr = [...prev.workingConditions];
      if (val === "ไม่มีขยะและไม่ค้างคืน") curr = ["ไม่มีขยะและไม่ค้างคืน"];
      else {
        curr = curr.filter(c => c !== "ไม่มีขยะและไม่ค้างคืน");
        if (curr.includes(val)) curr = curr.filter(c => c !== val); else curr.push(val);
      }
      return { ...prev, workingConditions: curr };
    });
  };

  const calculateHours = (start: string, end: string) => {
    if (!start || !end) return "-";
    const s = start.split(':'); const e = end.split(':');
    let diff = (parseInt(e[0])*60 + parseInt(e[1])) - (parseInt(s[0])*60 + parseInt(s[1]));
    if (diff < 0) diff += 24 * 60;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hours}.${mins.toString().padStart(2, '0')}`;
  };

  const initCanvas = (canvas: HTMLCanvasElement | null, field: string) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#0000FF'; 
    
    const existingData = formData[field];
    if (existingData) { 
      const img = new Image(); 
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height); 
      img.src = existingData; 
    }
  };

  const getPos = (e: any, canvas: HTMLCanvasElement) => {
      const r = canvas.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      const scaleX = canvas.width / r.width;
      const scaleY = canvas.height / r.height;
      return { x: (clientX - r.left) * scaleX, y: (clientY - r.top) * scaleY };
  };

  const handlePointerDown = (e: any, canvasRef: React.RefObject<HTMLCanvasElement>, type: string) => {
      if(!canvasRef.current) return;
      isDrawingRef.current[type as 'tech' | 'cust'] = true;
      const ctx = canvasRef.current.getContext('2d');
      if(!ctx) return;
      ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#0000FF'; 
      ctx.beginPath();
      const p = getPos(e, canvasRef.current);
      ctx.moveTo(p.x, p.y);
      canvasRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: any, canvasRef: React.RefObject<HTMLCanvasElement>, type: string) => {
      if (!isDrawingRef.current[type as 'tech' | 'cust'] || !canvasRef.current) return;
      if (e.pointerType === 'mouse' && e.buttons !== 1) {
          handlePointerUp(e, canvasRef, type);
          return;
      }
      const ctx = canvasRef.current.getContext('2d');
      if(!ctx) return;
      const p = getPos(e, canvasRef.current);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
  };

  const handlePointerUp = (e: any, canvasRef: React.RefObject<HTMLCanvasElement>, type: string) => {
      if (isDrawingRef.current[type as 'tech' | 'cust'] && canvasRef.current) {
          isDrawingRef.current[type as 'tech' | 'cust'] = false;
          canvasRef.current.releasePointerCapture(e.pointerId);
          setFormData((prev: any) => ({ 
              ...prev, 
              [type === 'tech' ? 'techSignature' : 'custSignature']: canvasRef.current?.toDataURL() 
          }));
      }
  };

  const handleClearSignature = (canvasRef: React.RefObject<HTMLCanvasElement>, field: string) => {
    if(canvasRef.current) {
      const c = canvasRef.current;
      const ctx = c.getContext('2d');
      if(ctx) {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.beginPath(); 
      }
    }
    setFormData((p: any) => ({ ...p, [field]: null }));
  };

  useEffect(() => {
    if (step === 7) {
      setTimeout(() => {
        initCanvas(techCanvasRef.current, 'techSignature');
        initCanvas(custCanvasRef.current, 'custSignature');
        
        let shouldSetupTech = techCanvasRef.current;
        if(techCanvasRef.current) {
          techCanvasRef.current.onpointerdown = (e) => handlePointerDown(e, techCanvasRef, 'tech');
          techCanvasRef.current.onpointermove = (e) => handlePointerMove(e, techCanvasRef, 'tech');
          techCanvasRef.current.onpointerup = (e) => handlePointerUp(e, techCanvasRef, 'tech');
          techCanvasRef.current.onpointercancel = (e) => handlePointerUp(e, techCanvasRef, 'tech');
        }

        if(custCanvasRef.current) {
          custCanvasRef.current.onpointerdown = (e) => handlePointerDown(e, custCanvasRef, 'cust');
          custCanvasRef.current.onpointermove = (e) => handlePointerMove(e, custCanvasRef, 'cust');
          custCanvasRef.current.onpointerup = (e) => handlePointerUp(e, custCanvasRef, 'cust');
          custCanvasRef.current.onpointercancel = (e) => handlePointerUp(e, custCanvasRef, 'cust');
        }

        if (!formData.custName && formData.contactPerson) setFormData((p: any) => ({ ...p, custName: p.contactPerson }));
      }, 300);
    }
  }, [step]);

  const validateStep = () => {
    if (step === 1) return formData.initials && formData.responderEmail && formData.jobQueue && formData.company && formData.vehicleType;
    if (step === 2) return formData.customerCompany && formData.contactPerson && formData.mobile && formData.mobile.length === 12;
    if (step === 3) return formData.machines.every((m: any) => m.principal && (m.principal !== "อื่นๆ" || m.principalOther) && m.model && m.serialNo && /^(19|20)\d{2}$/.test(m.year) && m.warrantyStatus && m.nameplatePhoto);
    if (step === 4) {
      const caseOk = formData.jobNoType === "Case" ? /^[cC][sS]-\d{2}-\d{7}$/.test(formData.caseNo) : (formData.jobNoType === "Project" ? /^\d{4}-\d{3}$/.test(formData.projectNo) : false);
      return formData.workStartTime && formData.workEndTime && formData.jobNoType && caseOk && formData.workingConditions.length > 0;
    }
    if (step === 5) return formData.machines.every((m:any) => m.jobSubject && (m.jobSubject !== "อื่นๆ" || m.jobSubjectOther) && m.problemFound && m.causesAndSolutions && m.nextAction);
    if (step === 6) return formData.machines.every((m:any) => m.workPhotos.filter((p:any) => p !== null).length >= 3);
    if (step === 7) return true;
    return true;
  };

  const timeSheetNo = useMemo(() => {
    const initialsMatch = formData.initials.match(/^([A-Z]{2})/);
    const aa = initialsMatch ? initialsMatch[1] : "XX";
    const d = new Date();
    const ddmmyy = `${String(d.getDate()).padStart(2, '0')}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getFullYear()).slice(-2)}`;
    const xx = formData.jobQueue ? String(formData.jobQueue).padStart(2, '0') : "01";
    return `${aa}-${ddmmyy}-${xx}`;
  }, [formData.initials, formData.jobQueue]);

  return (
    <div>
      {openDropdown && <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />}
      
      {step < 8 && (
        <header className="bg-[#0078d4] text-white p-5 sticky top-0 z-30 shadow-lg print:hidden">
          <div className="max-w-xl mx-auto flex justify-between items-center text-center">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl"><Wrench className="text-[#0078d4]" size={22} /></div>
              <div><h1 className="text-[17px] font-black uppercase tracking-tight leading-none">Service Time Sheet</h1><p className="text-[10px] uppercase font-bold opacity-80 mt-1">Section {step} of 7</p></div>
            </div>
            <div className="text-[14px] font-black">{Math.round((step/7)*100)}%</div>
          </div>
        </header>
      )}

      <main className={`max-w-xl mx-auto ${step >= 8 ? 'max-w-4xl p-2 print:max-w-none print:p-0 print:m-0' : 'p-4 pt-6'}`}>
        {step === 1 && <Section1 formData={formData} setFormData={setFormData} setStep={setStep} validateStep={validateStep} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} handleInitialsChange={handleInitialsChange} handleCoWorkerToggle={handleCoWorkerToggle} />}
        {step === 2 && <Section2 formData={formData} setFormData={setFormData} setStep={setStep} validateStep={validateStep} handleMobileChange={handleMobileChange} />}
        {step === 3 && <Section3 formData={formData} setFormData={setFormData} setStep={setStep} validateStep={validateStep} handleMachineChange={handleMachineChange} removeMachine={removeMachine} addMachine={addMachine} handleNameplateUpload={handleNameplateUpload} />}
        {step === 4 && <Section4 formData={formData} setFormData={setFormData} setStep={setStep} validateStep={validateStep} calculateHours={calculateHours} handleWorkingConditions={handleWorkingConditions} handleProjectNoChange={handleProjectNoChange} handleCaseNoChange={handleCaseNoChange} />}
        {step === 5 && <Section5 formData={formData} setFormData={setFormData} setStep={setStep} validateStep={validateStep} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} handleMachineChange={handleMachineChange} />}
        {step === 6 && <Section6 formData={formData} setFormData={setFormData} setStep={setStep} validateStep={validateStep} handleWorkPhotoUpload={handleWorkPhotoUpload} deleteWorkPhoto={deleteWorkPhoto} />}
        {step === 7 && <Section7 formData={formData} setFormData={setFormData} setStep={setStep} techCanvasRef={techCanvasRef} custCanvasRef={custCanvasRef} handleClearSignature={handleClearSignature} />}
        {step >= 8 && <Section8 formData={formData} setStep={setStep} calculateHours={calculateHours} timeSheetNo={timeSheetNo} handleSubmitToEmail={() => setStep(9)} isSubmit={step === 9} />}
        {step === 9 && <Section9 timeSheetNo={timeSheetNo} onReset={handleReset} />}
      </main>
    </div>
  );
}