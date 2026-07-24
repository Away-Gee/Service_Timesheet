import React from 'react';
import { Settings2, Trash2, Camera, PlusCircle, Clock, Image as ImageIconLucide } from 'lucide-react';
import { Label, FormInput, CustomNativeSelect } from './SharedUI';
import { lists } from '../constants';

export const Section3 = ({ formData, setFormData, setStep, validateStep, handleMachineChange, removeMachine, addMachine, handleNameplateUpload }: any) => {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl shadow-sm border border-blue-100 font-['Kanit']">
        <Settings2 size={28} className="text-blue-600" />
        <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight">Section 3 <br/><span className="text-[13px] font-medium text-blue-600 block mt-0.5 tracking-wide">รายละเอียดเครื่องจักร<br/>(Machine details)</span></h2>
      </div>
      {formData.machines.map((m: any, i: number) => { 
        const yrErr = m.year && (parseInt(m.year) >= 2500 || !/^\d{4}$/.test(m.year)); 
        return (
          <div key={m.id} className="bg-white rounded-[24px] p-6 shadow-xl mb-6 relative border border-gray-100 animate-in slide-in-from-bottom-2">
            {i > 0 && <button type="button" onClick={() => removeMachine(i)} className="absolute top-4 right-4 text-red-500 bg-red-50 p-2 rounded-full active:scale-90"><Trash2 size={20} /></button>}
            <h3 className="font-bold mb-4 border-b pb-1 text-blue-800 uppercase text-[14px]">Machine {i + 1}</h3>
            <Label required>1. แบรนด์ (Principal)</Label>
            <CustomNativeSelect value={m.principal} onChange={(e: any) => handleMachineChange(i, 'principal', e.target.value)}><option value="">-- เลือกแบรนด์ --</option>{lists.principals.map(p => <option key={p}>{p}</option>)}</CustomNativeSelect>
            {m.principal === 'อื่นๆ' && <FormInput type="text" placeholder="ระบุแบรนด์อื่นๆ *" value={m.principalOther || ''} onChange={(e: any) => handleMachineChange(i, 'principalOther', e.target.value)} />}
            <Label required>2. รุ่น (Model)</Label><FormInput type="text" value={m.model} onChange={(e: any) => handleMachineChange(i, 'model', e.target.value)} />
            <Label required>3. หมายเลขเครื่อง (SerialNo)</Label><FormInput type="text" value={m.serialNo} onChange={(e: any) => handleMachineChange(i, 'serialNo', e.target.value)} />
            <Label required>4. ปี (Year) - ค.ศ. เท่านั้น</Label><FormInput type="number" placeholder="เช่น 2024" value={m.year} onChange={(e: any) => handleMachineChange(i, 'year', e.target.value)} className={yrErr ? "border-red-500 bg-red-50 mb-1" : ""} />
            {yrErr && <p className="text-red-600 text-[12px] font-bold mb-3">ห้ามใส่ปี พ.ศ. (ระบุเป็น ค.ศ. 4 หลัก เช่น 2024)</p>}
            <Label required>5. สถานะการรับประกัน (Warranty Status)</Label>
            <CustomNativeSelect value={m.warrantyStatus} onChange={(e: any) => handleMachineChange(i, 'warrantyStatus', e.target.value)}>
              <option value="">-- เลือกสถานะ --</option><option>In Warranty (อยู่ในประกัน)</option><option>Out of Warranty (หมดประกัน)</option><option>Unknown (ไม่ทราบ)</option>
            </CustomNativeSelect>
            <Label required>6. รูปเนมเพลท (Nameplate Photo)</Label>
            <div className="relative w-full h-40 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden transition-all hover:bg-gray-100">
               {m.nameplatePhoto ? (
                 <>
                   <img src={m.nameplatePhoto} className="w-full h-full object-cover" alt="NP" />
                   <button type="button" onClick={() => handleMachineChange(i, 'nameplatePhoto', null)} className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-lg active:scale-90 shadow-xl z-20"><Trash2 size={20}/></button>
                 </>
               ) : (
                 <div className="flex w-full h-full">
                     <div className="flex-1 relative flex flex-col items-center justify-center hover:bg-gray-100 border-r border-dashed border-gray-300">
                         <Camera size={36} className="text-gray-400" />
                         <span className="text-[11px] mt-2 font-medium text-gray-500">ถ่ายรูป (Camera)</span>
                         <input type="file" accept="image/*" capture="environment" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={(e) => handleNameplateUpload(i, e)} />
                     </div>
                     <div className="flex-1 relative flex flex-col items-center justify-center hover:bg-gray-100">
                         <ImageIconLucide size={36} className="text-gray-400" />
                         <span className="text-[11px] mt-2 font-medium text-gray-500">เลือกรูป (Gallery)</span>
                         <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={(e) => handleNameplateUpload(i, e)} />
                     </div>
                 </div>
               )}
            </div>
            <p className="text-red-500 text-[13px] font-bold mt-2 text-center">แนวนอนอย่างเดียว / อัตราส่วน 4:3 หรือ 16:9 ได้หมด</p>
          </div>
       ); })}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-red-100 mb-6">
        <p className="text-red-600 text-[13px] font-black text-center mb-4 leading-snug tracking-tight">หากใน 1 งาน ตรวจเช็คมากกว่า 1 เครื่อง <br/>กรุณากดปุ่มเพิ่มข้อมูลเครื่องจักรด้านล่าง</p>
        <button type="button" onClick={addMachine} className="w-full py-5 bg-blue-50 text-blue-700 border-2 border-dashed border-blue-200 rounded-2xl font-black text-[16px] flex items-center justify-center gap-3 transition-all active:scale-95 active:bg-blue-100 shadow-sm"><PlusCircle size={24} /> เพิ่มข้อมูลเครื่องจักรเครื่องต่อไป</button>
      </div>
      <div className="flex gap-3 mt-6"><button type="button" onClick={() => setStep(2)} className="flex-1 bg-white border py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-sm">กลับ</button><button type="button" disabled={!validateStep()} onClick={() => setStep(4)} className={`flex-[2] py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${validateStep() ? 'bg-blue-600 active:scale-95 shadow-blue-200' : 'bg-gray-300'}`}>ถัดไป (Next)</button></div>
    </div>
  );
};

export const Section4 = ({ formData, setFormData, setStep, validateStep, calculateHours, handleWorkingConditions, handleProjectNoChange, handleCaseNoChange }: any) => {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 animate-in fade-in duration-300">
      <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl"><Clock size={28} className="text-blue-600" />
        <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight">Section 4 <br/><span className="text-[13px] font-medium text-blue-600 block mt-0.5 tracking-wide">ข้อมูลการทำงาน<br/>(Work information)</span></h2>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
          <div><Label required>วันที่เริ่มทำงาน <span className="text-red-500">*</span></Label><FormInput type="date" value={formData.startWorkDate} onChange={(e: any)=>setFormData({...formData, startWorkDate: e.target.value})} /></div>
          <div><Label required>วันที่เสร็จงาน <span className="text-red-500">*</span></Label><FormInput type="date" value={formData.endWorkDate} onChange={(e: any)=>setFormData({...formData, endWorkDate: e.target.value})} /></div>
      </div>
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 space-y-4">
        <div className="flex justify-between items-center"><span className="text-[13px] font-bold">ออกออฟฟิศ (Depart)</span><input type="time" value={formData.departureTime} onChange={(e:any)=>setFormData({...formData, departureTime: e.target.value})} className="p-2 border rounded-lg text-lg font-['Kanit'] shadow-sm"/></div>
        <div className="flex justify-between items-center border-b pb-2">
          <span className="text-[13px] font-bold">ถึงหน้างาน (Arrive)</span>
          <div className="flex flex-col items-end">
            <input type="time" value={formData.arriveTime} onChange={(e:any)=>setFormData({...formData, arriveTime: e.target.value})} className="p-2 border rounded-lg text-lg font-['Kanit'] shadow-sm"/>
            <span className="text-[11px] text-blue-600 font-bold mt-1">รวมเวลาเดินทาง: {calculateHours(formData.departureTime, formData.arriveTime)} ชม.</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center bg-blue-100 p-2 rounded-lg border border-blue-200">
          <span className="text-[13px] font-bold text-blue-800 tracking-tight">เริ่มทำงาน (Work Start) <span className="text-red-500">*</span></span>
          <input type="time" value={formData.workStartTime} onChange={(e:any)=>setFormData({...formData, workStartTime: e.target.value})} className="p-2 border border-blue-300 rounded-lg text-lg font-bold font-['Kanit'] shadow-sm"/>
        </div>
        <div className="flex justify-between items-center bg-blue-100 p-2 rounded-lg border border-blue-200">
          <span className="text-[13px] font-bold text-blue-800 tracking-tight">จบการทำงาน (Work End) <span className="text-red-500">*</span></span>
          <div className="flex flex-col items-end">
            <input type="time" value={formData.workEndTime} onChange={(e:any)=>setFormData({...formData, workEndTime: e.target.value})} className="p-2 border border-blue-300 rounded-lg text-lg font-bold font-['Kanit'] shadow-sm"/>
            <span className="text-[11px] text-blue-600 font-bold mt-1">รวมเวลาทำงาน: {calculateHours(formData.workStartTime, formData.workEndTime)} ชม.</span>
          </div>
        </div>
      </div>

      <Label>ข้อมูลค่าบริการ (Service Fees)</Label>
      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 space-y-4">
         <div><Label>รวมค่าบริการรายชั่วโมง (บาท)</Label><FormInput type="number" placeholder="0" className="mb-0" value={formData.hourlyFee} onChange={(e:any)=>setFormData({...formData, hourlyFee: e.target.value})} /></div>
         <div><Label>ค่าเดินทางไป-กลับ (บาท)</Label><FormInput type="number" placeholder="0" className="mb-0" value={formData.travelFee} onChange={(e:any)=>setFormData({...formData, travelFee: e.target.value})} /></div>
         <div className="flex justify-between items-center bg-green-50 p-4 rounded-xl border border-green-200"><span className="font-bold text-green-800">รวมเป็นเงินทั้งสิ้น</span><span className="font-black text-green-700 text-[18px]">{((Number(formData.hourlyFee) || 0) + (Number(formData.travelFee) || 0)).toLocaleString()} บาท</span></div>
      </div>

      <Label required>สภาวะของการทำงาน (Working conditions) <span className="text-red-500">*</span></Label>
      <div className="grid grid-cols-1 gap-2 mb-8">
          {["มีขยะ", "ค้างคืน", "ไม่มีขยะและไม่ค้างคืน"].map(c => (
              <button key={c} type="button" onClick={() => handleWorkingConditions(c)} className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${formData.workingConditions.includes(c) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-200 text-gray-700'}`}>
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${formData.workingConditions.includes(c) ? 'border-white' : 'border-gray-300'}`}>
                      {formData.workingConditions.includes(c) && <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>}
                  </div>
                  <span className="text-[14px] font-bold">{c}</span>
              </button>
          ))}
      </div>

      <Label required>หมายเลขงาน (Job No.) - ใช้ร่วมกันทุกเครื่อง</Label>
      <CustomNativeSelect value={formData.jobNoType} onChange={(e:any) => setFormData({...formData, jobNoType: e.target.value})}><option value="">-- เลือกประเภท --</option><option value="Project">เลขที่โปรเจค (Project No.)</option><option value="Case">เลขที่เคส (Case No.)</option></CustomNativeSelect>
      
      {formData.jobNoType === "Project" && <FormInput type="tel" placeholder="รูปแบบ: XXXX-XXX" value={formData.projectNo} onChange={handleProjectNoChange} className={formData.projectNo && !/^\d{4}-\d{3}$/.test(formData.projectNo) ? "border-red-500" : ""} />}
      {formData.jobNoType === "Case" && <FormInput type="tel" placeholder="รูปแบบ: CS-XX-XXXXXXX" value={formData.caseNo} onChange={handleCaseNoChange} className={formData.caseNo && !/^[cC][sS]-\d{2}-\d{7}$/.test(formData.caseNo) ? "border-red-500" : ""} />}
      
      <div className="flex gap-3 mt-4"><button type="button" onClick={() => setStep(3)} className="flex-1 bg-gray-100 py-4 rounded-2xl font-bold transition-all active:scale-95">กลับ</button><button type="button" onClick={() => setStep(5)} disabled={!validateStep()} className={`flex-[2] py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${validateStep() ? 'bg-blue-600 active:scale-95 shadow-blue-200' : 'bg-gray-300'}`}>ถัดไป</button></div>
    </div>
  );
};