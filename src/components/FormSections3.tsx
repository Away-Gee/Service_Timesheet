import React from 'react';
import { ClipboardList, ChevronDown, Camera, Trash2, Image as ImageIconLucide } from 'lucide-react';
import { Label, FormInput, FormTextarea } from './SharedUI';
import { lists } from '../constants';

export const Section5 = ({ formData, setFormData, setStep, validateStep, openDropdown, setOpenDropdown, handleMachineChange }: any) => {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 animate-in fade-in duration-300">
      <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl"><ClipboardList size={28} className="text-blue-600" />
        <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight text-center md:text-left">Section 5 <br/><span className="text-[13px] font-medium text-blue-600 block mt-0.5">สรุปผลการปฏิบัติงาน<br/>(Summary of work results)</span></h2>
      </div>
      {formData.machines.map((m: any, i: number) => (
        <div key={m.id} className="mb-10 border-b border-dashed border-gray-200 pb-8 last:border-0 last:pb-0">
          <h3 className="font-black text-blue-700 mb-4 bg-blue-50 p-3 rounded-xl text-center uppercase tracking-tighter">MACHINE {i + 1} ({m.principal === 'อื่นๆ' && m.principalOther ? m.principalOther : m.principal})</h3>
          <Label required>1. หัวข้องาน (Job Subject)</Label>
          <div className="relative mb-4">
            <button type="button" onClick={() => setOpenDropdown(openDropdown === `subj_${i}` ? null : `subj_${i}`)} className="w-full p-4 bg-white border border-gray-300 rounded-xl flex items-center justify-between shadow-sm font-['Kanit']"><span className="text-[13px] text-left leading-tight truncate">{m.jobSubject || '-- เลือกหัวข้องาน --'}</span><ChevronDown size={20} className="text-gray-400 flex-shrink-0" /></button>
            {openDropdown === `subj_${i}` && (<div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-y-auto max-h-60 animate-in zoom-in-95">{[...lists.jobSubjects, "อื่นๆ"].map(j => { const [e, t] = j.split(' ('); return <button key={j} type="button" onClick={() => { handleMachineChange(i, 'jobSubject', j); setOpenDropdown(null); }} className="w-full text-left p-3 hover:bg-blue-50 border-b flex flex-col font-['Kanit'] text-[12px]"><span className="font-bold text-gray-800 text-[14px]">{e}</span>{t && <span className="text-gray-500">({t}</span>}</button> })}</div>)}
          </div>
          {m.jobSubject === "อื่นๆ" && <FormInput type="text" placeholder="ระบุหัวข้องานอื่นๆ *" value={m.jobSubjectOther} onChange={(e:any)=>handleMachineChange(i, 'jobSubjectOther', e.target.value)} />}
          <Label required>2. ปัญหาที่พบ (Problem Found)</Label><FormTextarea value={m.problemFound} onChange={(e:any)=>handleMachineChange(i, 'problemFound', e.target.value)} />
          <Label required>3. สาเหตุและวิธีแก้ไข (Causes and Solutions)</Label><FormTextarea value={m.causesAndSolutions} onChange={(e:any)=>handleMachineChange(i, 'causesAndSolutions', e.target.value)} />
          <Label required>4. ขั้นตอนต่อไป (Next Action)</Label>
          <div className="relative mb-4">
            <button type="button" onClick={() => setOpenDropdown(openDropdown === `next_${i}` ? null : `next_${i}`)} className="w-full p-4 bg-white border border-gray-300 rounded-xl flex items-center justify-between shadow-sm font-['Kanit']"><span className="text-[13px] text-left leading-tight truncate">{m.nextAction || '-- เลือกขั้นตอนต่อไป --'}</span><ChevronDown size={20} className="text-gray-400 flex-shrink-0" /></button>
            {openDropdown === `next_${i}` && (<div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-y-auto max-h-72 animate-in zoom-in-95">{[...lists.nextActions, "อื่นๆ"].map(n => { const [e, t] = n.split(' ('); return <button key={n} type="button" onClick={() => { handleMachineChange(i, 'nextAction', n); setOpenDropdown(null); }} className="w-full text-left p-3 hover:bg-blue-50 border-b flex flex-col font-['Kanit'] text-[12px]"><span className="font-bold text-gray-800 text-[14px]">{e}</span>{t && <span className="text-gray-500">({t}</span>}</button> })}</div>)}
          </div>
          {m.nextAction === "อื่นๆ" && <FormInput type="text" placeholder="ระบุอื่นๆ *" value={m.nextActionOther} onChange={(e:any)=>handleMachineChange(i, 'nextActionOther', e.target.value)} />}
          <Label>5. หมายเหตุเพิ่มเติม (Remark)</Label><FormInput type="text" value={m.remark} onChange={(e:any)=>handleMachineChange(i, 'remark', e.target.value)} />
        </div>
      ))}
      <div className="flex gap-3"><button type="button" onClick={() => setStep(4)} className="flex-1 bg-gray-100 py-4 rounded-2xl font-bold transition-all active:scale-95">กลับ</button><button type="button" disabled={!validateStep()} onClick={() => setStep(6)} className={`flex-[2] py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${validateStep() ? 'bg-blue-600 active:scale-95 shadow-blue-200' : 'bg-gray-300'}`}>ถัดไป (Next)</button></div>
    </div>
  );
};

export const Section6 = ({ formData, setFormData, setStep, validateStep, handleWorkPhotoUpload, deleteWorkPhoto }: any) => {
  return (
    <div className="animate-in fade-in duration-300">
       <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl shadow-sm border border-blue-100 font-['Kanit']">
         <Camera size={28} className="text-blue-600" />
         <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight">Section 6 <br/><span className="text-[13px] font-medium text-blue-600 block mt-0.5 tracking-wide">รูปการทำงาน / ชิ้นส่วนที่เสียหาย<br/>(Work / Damage part photos)</span></h2>
       </div>
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-red-100 mb-6 font-['Kanit']">
        <p className="text-red-600 text-[13px] font-black text-center leading-relaxed">แนวนอน - แนวตั้ง / อัตราส่วน 4:3 หรือ 16:9 ได้หมด <br/>แต่ต้องเหมือนกันทุกรูป!</p>
      </div>
      {formData.machines.map((m: any, mi: number) => (
        <div key={m.id} className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 mb-6 animate-in slide-in-from-bottom-2">
          <h3 className="text-[15px] font-bold text-blue-800 mb-4 border-b pb-2 text-center tracking-tighter uppercase font-['Kanit']">Machine {mi + 1} ({m.principal === 'อื่นๆ' && m.principalOther ? m.principalOther : m.principal})</h3>
          <div className="grid grid-cols-2 gap-3">
            {[0, 1, 2, 3].map(pi => (
              <div key={pi} className="relative h-32 bg-gray-100 rounded-xl border-2 border-dashed border-gray-200 flex overflow-hidden transition-all active:scale-[0.98]">
                {m.workPhotos[pi] ? (
                    <><img src={m.workPhotos[pi]} className="w-full h-full object-cover" alt="WP" /><button type="button" onClick={() => deleteWorkPhoto(mi, pi)} className="absolute top-1 right-1 bg-red-600 text-white p-1.5 rounded-lg active:scale-90 shadow-xl z-20"><Trash2 size={16}/></button></>
                ) : (
                    <div className="flex w-full h-full">
                        <div className="flex-1 relative flex flex-col items-center justify-center hover:bg-gray-200 border-r border-dashed border-gray-200">
                            <Camera size={24} className="text-gray-400"/>
                            <span className="text-[9px] font-black text-gray-400 mt-1 uppercase font-['Kanit']">ถ่ายรูป</span>
                            <input type="file" accept="image/*" capture="environment" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={(e)=>handleWorkPhotoUpload(mi, pi, e)} />
                        </div>
                        <div className="flex-1 relative flex flex-col items-center justify-center hover:bg-gray-200">
                            <ImageIconLucide size={24} className="text-gray-400"/>
                            <span className="text-[9px] font-black text-gray-400 mt-1 uppercase font-['Kanit']">คลังภาพ</span>
                            <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={(e)=>handleWorkPhotoUpload(mi, pi, e)} />
                        </div>
                    </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="flex gap-3 mt-6">
          <button type="button" onClick={() => setStep(5)} className="flex-1 bg-white border py-4 rounded-2xl font-bold active:scale-95 shadow-sm">กลับ</button>
          <button type="button" onClick={() => { 
              const hasEnoughPhotos = formData.machines.every((m:any) => m.workPhotos.filter((p:any) => p !== null).length >= 3);
              if (!hasEnoughPhotos) { alert("โปรดลงรูปให้ครบ อย่างน้อย 3 รูป"); } else { setStep(7); }
          }} className={`flex-[2] py-4 rounded-2xl font-bold text-[18px] text-white bg-blue-600 shadow-xl transition-all active:scale-95`}>ถัดไป (Next)</button>
      </div>
    </div>
  );
};