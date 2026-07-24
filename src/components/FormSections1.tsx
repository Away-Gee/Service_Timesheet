import React, { useMemo } from 'react';
import { Camera, Wrench, CheckCircle, Building, ChevronDown, PlusCircle, Trash2, Clock, ClipboardList, PenTool, Download, Image as ImageIconLucide, Printer, User, Settings2 } from 'lucide-react';
import { Label, FormInput, FormTextarea, CustomNativeSelect } from './SharedUI';
import { initialsList, coworkerList, sortedEmails, lists } from '../constants';

export const Section1 = ({ formData, setFormData, setStep, validateStep, openDropdown, setOpenDropdown, handleInitialsChange, handleCoWorkerToggle }: any) => {
  const selectedComp = lists.companies.find(c => c.id === formData.company);
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl"><User size={28} className="text-blue-600" />
        <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight">Section 1 <br/>
          <span className="text-[13px] font-medium text-blue-600 block mt-0.5 tracking-wide">ข้อมูลผู้ปฏิบัติงาน<br/>(Technician information)</span>
        </h2>
      </div>
      
      <Label required>1. ชื่อผู้ปฏิบัติงาน (Technician Name)</Label>
      <CustomNativeSelect value={formData.initials} onChange={(e: any) => handleInitialsChange(e.target.value)}>
        <option value="">-- เลือกผู้ปฏิบัติงาน --</option>
        {initialsList.map(i => {
          const parts = i.split('\u00A0\u00A0:\u00A0\u00A0');
          const initialsPart = (parts[0] + "\u00A0".repeat(4)).slice(0, 4);
          return <option key={i} value={i} style={{ whiteSpace: 'pre' }}>{initialsPart}  :  {parts[1]}</option>
        })}
      </CustomNativeSelect>

      <Label required>2. อีเมลคิวงาน (Responder Email)</Label>
      <div className="relative mb-6">
        <button type="button" onClick={() => setOpenDropdown(openDropdown === 'email' ? null : 'email')} className="w-full p-4 bg-white border border-gray-300 rounded-xl flex items-center justify-between shadow-sm">
          <span className="text-[14px] truncate font-mono text-left">{formData.responderEmail || '-- เลือกอีเมล --'}</span><ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
        </button>
        {openDropdown === 'email' && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-y-auto max-h-72 animate-in zoom-in-95">
            {sortedEmails.map(e => {
              const [u, d] = e.split('@');
              return (
                <button key={e} type="button" onClick={() => { setFormData({...formData, responderEmail: e}); setOpenDropdown(null); }} className="w-full text-left p-3 hover:bg-blue-50 border-b border-gray-100 flex flex-col font-mono text-[12px] leading-tight">
                  <span className="text-blue-600 text-[15px] font-bold">{u}</span>
                  <span className="text-gray-800 text-[12px]">@{d}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      <Label required>3. หากวันที่ทำงาน ไปมากกว่า 1 งาน งานนี้เป็นงานที่ (Job Queue)</Label>
      <CustomNativeSelect value={formData.jobQueue} onChange={(e: any) => setFormData({...formData, jobQueue: e.target.value})}>
        <option value="">-- เลือกคิวงาน --</option>{lists.jobQueue.map(q => <option key={q} value={q}>{q}</option>)}
      </CustomNativeSelect>

      <Label required>4. ในนามบริษัท (Company)</Label>
      <div className="relative mb-6">
        <button type="button" onClick={() => setOpenDropdown(openDropdown === 'company' ? null : 'company')} className="w-full p-4 bg-white border border-gray-300 rounded-xl flex items-center justify-between shadow-sm">
          {selectedComp ? (
            <div className="flex items-center gap-3"><div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[13px] text-white font-black`} style={{backgroundColor: selectedComp.short === 'MF' ? '#57C2C7' : (selectedComp.short === 'PAP' ? '#ea580c' : (selectedComp.short === 'US' ? '#2563eb' : '#16a34a'))}}>{selectedComp.short}</div><span className="text-[16px] font-bold">{selectedComp.id}</span></div>
          ) : <span className="text-gray-500">-- เลือกบริษัท --</span>}<ChevronDown size={20} className="text-gray-400" />
        </button>
        {openDropdown === 'company' && (
          <div className="absolute z-50 w-full mt-1 bg-white border rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95">
            {lists.companies.map(c => (
              <button key={c.id} type="button" onClick={() => { setFormData({...formData, company: c.id}); setOpenDropdown(null); }} className="w-full text-left p-4 hover:bg-blue-50 border-b border-gray-100 flex items-center gap-4">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-white font-black`} style={{backgroundColor: c.short === 'MF' ? '#57C2C7' : (c.short === 'PAP' ? '#ea580c' : (c.short === 'US' ? '#2563eb' : '#16a34a'))}}>{c.short}</div><span className="font-bold text-gray-800">{c.id}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <Label required>5. ยานพาหนะ (Vehicle)</Label>
      <div className="flex gap-3 mb-6">
        {["รถส่วนตัว", "รถบริษัท"].map(v => (
          <button key={v} type="button" onClick={() => setFormData({...formData, vehicleType: v})} className={`flex-1 py-4 rounded-xl font-black border-2 transition-all ${formData.vehicleType === v ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>{v}</button>
        ))}
      </div>

      <Label>6. ผู้ร่วมปฏิบัติงาน (Co-workers)</Label>
      <div className="grid grid-cols-3 gap-2 mb-8">
        {["คนเดียว", "Sales", "แผนกอื่น"].map(l => (
          <button key={l} type="button" onClick={() => handleCoWorkerToggle(l)} className={`h-[54px] rounded-xl font-black border-2 text-[13px] ${formData.coWorkers.includes(l) ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-gray-200 text-gray-500'}`}>{l}</button>
        ))}
        {coworkerList.map(c => {
          const label = c.name ? `${c.code} - ${c.name}` : c.code;
          return (
            <button key={c.code} type="button" onClick={() => handleCoWorkerToggle(label)} className={`h-[54px] rounded-xl border-2 flex flex-col items-center justify-center leading-tight ${formData.coWorkers.includes(label) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-200 text-gray-500'}`}>
              <span className="text-[14px] font-black uppercase leading-none">{c.code}</span>
              {c.name && <span className="text-[10px] font-medium opacity-80 mt-1 leading-none">({c.name})</span>}
            </button>
          );
        })}
      </div>

      <button type="button" disabled={!validateStep()} onClick={() => setStep(2)} className={`w-full py-5 rounded-2xl font-black text-[18px] text-white shadow-xl transition-all ${validateStep() ? 'bg-blue-600 active:scale-95 shadow-blue-200' : 'bg-gray-300'}`}>ถัดไป (Next)</button>
    </div>
  );
};

export const Section2 = ({ formData, setFormData, setStep, validateStep, handleMobileChange }: any) => {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 animate-in fade-in duration-300">
      <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl"><Building size={28} className="text-blue-600" />
        <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight">Section 2 <br/><span className="text-[13px] font-medium text-blue-600 block mt-0.5 tracking-wide">ข้อมูลลูกค้า<br/>(Customer information)</span></h2>
      </div>
      <Label required>1. ชื่อบริษัทลูกค้า (Customer Company)</Label><FormInput type="text" value={formData.customerCompany} onChange={(e: any) => setFormData({...formData, customerCompany: e.target.value})} />
      <Label required>2. ชื่อลูกค้าที่ติดต่อ (Contact Person)</Label>
      <FormInput 
        type="text" 
        value={formData.contactPerson} 
        onChange={(e: any) => {
          let val = e.target.value;
          if (val && !val.startsWith("คุณ ")) {
            val = "คุณ " + val.replace(/^คุณ\s*/, "");
          }
          setFormData({...formData, contactPerson: val});
        }} 
        onFocus={(e: any) => {
          if (!formData.contactPerson) setFormData({...formData, contactPerson: "คุณ "});
        }}
      />
      <Label>3. ตำแหน่ง (Position)</Label><FormInput type="text" value={formData.position} onChange={(e: any) => setFormData({...formData, position: e.target.value})} />
      <Label required>4. เบอร์ติดต่อ (Mobile)</Label><FormInput type="tel" value={formData.mobile} onChange={handleMobileChange} className={formData.mobile && formData.mobile.length !== 12 ? "border-red-500" : ""} />
      <Label>5. อีเมล (Customer Email)</Label><FormInput type="email" value={formData.customerEmail} onChange={(e: any) => setFormData({...formData, customerEmail: e.target.value})} />
      <div className="flex gap-3 mt-6"><button type="button" onClick={() => setStep(1)} className="flex-1 bg-gray-100 py-4 rounded-2xl font-bold transition-all active:scale-95">กลับ</button><button type="button" disabled={!validateStep()} onClick={() => setStep(3)} className={`flex-[2] py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${validateStep() ? 'bg-blue-600 active:scale-95' : 'bg-gray-300'}`}>ถัดไป</button></div>
    </div>
  );
};