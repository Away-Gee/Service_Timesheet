import React from 'react';
import { PenTool, CheckCircle, Download, Printer } from 'lucide-react';
import { Label, FormInput } from './SharedUI';
import { lists } from '../constants';
import { useReportActions } from '../hooks/useReportActions';

// Standalone Components for PDF/Print
const getCompLogoBg = (id: string) => {
  if (id === 'MT') return '#16a34a';
  if (id === 'US') return '#2563eb';
  if (id === 'PAP') return '#ea580c';
  if (id === 'MF') return '#57C2C7';
  return '#16a34a'; // default MT
};

const PrintHeader = ({ selectedComp }: any) => {
  const logoBg = getCompLogoBg(selectedComp?.short);
  return (
    <div className="report-header">
      <div className="header-top">
        <div className="company-logo" style={{ backgroundColor: logoBg }}>{selectedComp?.short || 'MT'}</div>
        <div className="company-details">
          <div className="company-name">
             {selectedComp?.nameEn || 'Milestones Technology Co.,Ltd.'} <span style={{fontWeight:400,fontSize:'11px',color:'#666'}}>| {selectedComp?.nameTh || 'บริษัท ไมล์สโตนส์ เทคโนโลยี จำกัด'}</span>
          </div>
          <div className="company-address">{selectedComp?.address || '126/53 Soi Phahonyothin 32, Senanikhom, Chatuchak, BKK, TH 10900'}</div>
        </div>
      </div>
    </div>
  );
};

const PrintFooter = ({ selectedComp, style }: any) => {
  const footer1 = selectedComp?.footer1 || 'Tel: 02-942-9502 | Email: productco@milestones.co.th';
  const footer2 = (selectedComp?.footer2 || 'LineID: @mt_milestones | Website: www.milestones.co.th').replace('Website: ', '');
  return (
    <div className="footer-wrapper" style={style}>
      <div className="footer-inner footer-block">
        <div className="footer-line footer-line-1">
          <span className="company-name-footer">{selectedComp?.nameEn || 'Milestones Technology Co.,Ltd.'}</span> | {selectedComp?.address || '126/53 Soi Phahonyothin 32, Senanikhom, Chatuchak, BKK, TH 10900'}
        </div>
        <div className="footer-line footer-line-2">
          {footer1} | {footer2}
        </div>
      </div>
    </div>
  );
};

const CustomerInfo = ({ formData, timeSheetNo, selectedComp }: any) => {
  const logoBg = getCompLogoBg(selectedComp?.short || formData.company);
  return (
    <>
      <div className="report-title">TIME SHEET REPORT</div>
      <div className="customer-section">
        <div className="customer-row">
          <div className="customer-name-group">
            <div className="customer-label">Customer</div>
            <div className="customer-name">{formData.customerCompany}</div>
          </div>
          <div className="time-sheet-badge" style={{ backgroundColor: logoBg }}>
            Time Sheet No. <span>{timeSheetNo}</span>
          </div>
        </div>
        <div className="customer-contact-details">
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'6px',fontSize:'10px'}}>
            <div><strong>Contact:</strong> {formData.contactPerson}</div>
            <div><strong>Position:</strong> {formData.position || '-'}</div>
            <div><strong>Mobile:</strong> {formData.mobile}</div>
            <div><strong>Email:</strong> {formData.customerEmail || '-'}</div>
          </div>
        </div>
      </div>
    </>
  );
};

const WorkSummary = ({ formData, calculateHours }: any) => {
  const formatWDate = (dStr: string) => {
    if (!dStr) return '';
    const parts = dStr.split('-');
    if (parts.length !== 3) return dStr;
    return `${parts[2]}/${parts[1]}/${parts[0].substring(2)}`;
  };

  const primaryTech = formData.initials?.match(/^([A-Za-z]{2})/)?.[1] || formData.technicianName || '';
  const actualCoWorkers = (formData.coWorkers || []).filter((c: string) => c !== "คนเดียว");
  const hasCoWorkers = actualCoWorkers.length > 0;
  const coWorkersStr = hasCoWorkers ? actualCoWorkers.map((c: string) => c.split(' ')[0]).join(', ') : '';
  const techDisplay = coWorkersStr ? `${primaryTech} : ${coWorkersStr}` : primaryTech;
  const techCount = hasCoWorkers ? actualCoWorkers.length + 1 : 1;

  return (
    <>
      <div className="job-details">
        <div className="job-grid">
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Job No./Case No.</strong></div><div>{formData.jobNoType === "Project" ? formData.projectNo : formData.caseNo}</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Work Conditions</strong></div><div>{formData.workingConditions.join(', ') || '-'}</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Vehicle</strong></div><div>{formData.vehicleType || '-'}</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'block'}}><strong>Technicians</strong> <span style={{fontWeight:'normal'}}>({techCount} คน)</span></div><div>{techDisplay}</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Work Date</strong></div><div>{formatWDate(formData.startWorkDate)} - {formatWDate(formData.endWorkDate)}</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Work Day</strong></div><div>{Math.round((Math.abs(new Date(formData.endWorkDate).getTime() - new Date(formData.startWorkDate).getTime())/(1000*60*60*24))+1) || 1} วัน</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Work Travel Time</strong></div><div>{calculateHours(formData.departureTime, formData.arriveTime)} ชม.</div></div>
          <div className="job-item"><div style={{textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><strong>Work Time</strong></div><div>{calculateHours(formData.workStartTime, formData.workEndTime)} ชม.</div></div>
        </div>
      </div>
      <div className="costs-section">
        <span>ค่าบริการ: <strong className="cost-value">{Number(formData.hourlyFee || 0).toLocaleString()} บาท</strong></span>
        <span>ค่าเดินทาง: <strong className="cost-value">{Number(formData.travelFee || 0).toLocaleString()} บาท</strong></span>
        <span>รวมทั้งสิ้น: <strong className="cost-value">{((Number(formData.hourlyFee)||0) + (Number(formData.travelFee)||0)).toLocaleString()} บาท</strong></span>
      </div>
    </>
  );
};

const MachineList = ({ machines }: any) => {
  return (
    <>
      {machines.map((m: any, i: number) => {
        const subjectDisplay = m.jobSubject === "อื่นๆ" && m.jobSubjectOther ? m.jobSubjectOther : (m.jobSubject ? m.jobSubject.split(' (')[0] : '');
        const nextDisplay = m.nextAction === "อื่นๆ" && m.nextActionOther ? m.nextActionOther : (m.nextAction ? m.nextAction.split(' (')[0] : '');
        const principalDisplay = m.principal === "อื่นๆ" && m.principalOther ? m.principalOther : m.principal;
        
        return (
          <div key={`ml-${i}`} className="machine-section">
            <div className="machine-header">Machine {i + 1}</div>
            <div className="machine-specs">
              <div className="spec-box"><strong style={{textAlign: 'center', display: 'block', width: '100%'}}>Brand</strong><div style={{textAlign: 'center', width: '100%'}}>{principalDisplay}</div></div>
              <div className="spec-box"><strong style={{textAlign: 'center', display: 'block', width: '100%'}}>Model</strong><div style={{textAlign: 'center', width: '100%'}}>{m.model}</div></div>
              <div className="spec-box"><strong style={{textAlign: 'center', display: 'block', width: '100%'}}>Serial No.</strong><div style={{textAlign: 'center', width: '100%'}}>{m.serialNo}</div></div>
              <div className="spec-box"><strong style={{textAlign: 'center', display: 'block', width: '100%'}}>Year</strong><div style={{textAlign: 'center', width: '100%'}}>{m.warrantyYear || '-'}</div></div>
              <div className="spec-box"><strong style={{textAlign: 'center', display: 'block', width: '100%'}}>Warranty</strong><div style={{textAlign: 'center', width: '100%'}}>{m.warrantyStatus ? m.warrantyStatus.split('(')[0].trim() : '-'}</div></div>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:'6px',marginTop:'12px'}}>
              <div className="detail-row">
                <span className="detail-item-label">Subject (หัวข้องาน):</span>
                <span className="detail-item-value">{subjectDisplay}</span>
              </div>
              <div className="detail-item-stacked"><div className="detail-item-label">Problem (ปัญหาที่พบ):</div><div className="detail-item-value" style={{textIndent: '2em'}}>{m.problemFound}</div></div>
              <div className="detail-item-stacked"><div className="detail-item-label">Causes & Solutions (สาเหตุและการแก้ไข):</div><div className="detail-item-value" style={{textIndent: '2em'}}>{m.causesAndSolutions}</div></div>
              <div className="detail-row">
                <span className="detail-item-label">Next Action (ขั้นตอนต่อไป):</span>
                <span className="detail-item-value">{nextDisplay}</span>
              </div>
              <div className="detail-row">
                <span className="detail-item-label">Remark (หมายเหตุ):</span>
                <span className="detail-item-value">{m.remark || '-'}</span>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

const Signatures = ({ formData, selectedComp }: any) => {
  const formatThaiDate = (dateStr: string) => {
    if (!dateStr) return '';
    const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
    const p = dateStr.split('-');
    if (p.length !== 3) return dateStr;
    const d = parseInt(p[2], 10);
    const m = parseInt(p[1], 10) - 1;
    const y = parseInt(p[0], 10) + 543;
    return `${d} ${months[m]} ${y}`;
  };

  return (
  <div className="signature-section">
    <div className="signature-block">
      <div className="signature-title">TECHNICIAN SIGNATURE</div>
      <div className="signature-space" style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '4px'}}>
        {formData.techSignature && <img src={formData.techSignature} style={{height: '60px', mixBlendMode: 'multiply'}} alt="ts" />}
      </div>
      <div className="signature-line"></div>
      <div className="signer-name">{formData.technicianName}</div>
      <div className="signer-company">{selectedComp?.nameEn || 'Company'}</div>
      <div className="signer-detail">ตำแหน่ง : {formData.techPosition || 'Technician'}</div>
      <div className="signer-detail">วันที่ : {formatThaiDate(formData.workDate)}</div>
    </div>
    <div className="signature-block">
      <div className="signature-title">CUSTOMER SIGNATURE</div>
      <div className="signature-space" style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '4px'}}>
        {formData.custSignature && <img src={formData.custSignature} style={{height: '60px', mixBlendMode: 'multiply'}} alt="cs" />}
      </div>
      <div className="signature-line"></div>
      <div className="signer-name">{formData.custName || '____________________'}</div>
      <div className="signer-company">{formData.customerCompany || 'Customer Company'}</div>
      <div className="signer-detail">ตำแหน่ง : {formData.custPosition || 'Authorized Person'}</div>
      <div className="signer-detail">วันที่ : {formatThaiDate(formData.custSignatureDate)}</div>
    </div>
  </div>
  );
};

export const Section7 = ({ formData, setFormData, setStep, techCanvasRef, custCanvasRef, handleClearSignature }: any) => {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="bg-white p-5 rounded-[24px] shadow-sm mb-6 flex items-center gap-3 border border-gray-100 font-['Kanit']"><PenTool size={28} className="text-blue-600" />
        <h2 className="text-[18px] font-extrabold text-blue-900 leading-tight tracking-tight">Section 7 <br/><span className="text-[13px] font-medium text-blue-600 block mt-0.5 tracking-wide">ลายเซ็น<br/>(Signatures)</span></h2>
      </div>
      <div className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 mb-6 border-b-4 border-blue-600 animate-in slide-in-from-bottom-2 font-['Kanit']">
        <h3 className="font-bold mb-4 bg-blue-50 p-2 rounded text-center text-blue-800 uppercase tracking-tighter">Technician Signature</h3>
       <Label>Name</Label><FormInput type="text" value={formData.technicianName} readOnly className="bg-gray-50 text-gray-500 font-bold" />
        <Label>Position (ไม่บังคับ)</Label><FormInput type="text" value={formData.techPosition} onChange={(e:any)=>setFormData({...formData, techPosition: e.target.value})} placeholder="ระบุตำแหน่ง..." />
       <Label>Date</Label><FormInput type="date" value={formData.workDate} readOnly className="bg-gray-50 text-gray-500 font-bold" />
        <div className="border-2 rounded-xl bg-gray-50 overflow-hidden touch-none shadow-inner h-40 relative">
          <canvas ref={techCanvasRef} className="w-full h-full cursor-crosshair absolute inset-0"></canvas>
        </div>
        <button type="button" onClick={() => handleClearSignature(techCanvasRef, 'techSignature')} className="mt-2 text-[12px] text-red-500 font-bold underline w-full text-right px-2 active:scale-95 transition-all">ลบลายเซ็น (Clear)</button>
      </div>
      <div className="bg-white rounded-[24px] p-6 shadow-xl border border-gray-100 mb-6 border-b-4 border-blue-600 animate-in slide-in-from-bottom-2 font-['Kanit']">
        <h3 className="font-bold mb-4 bg-blue-50 p-2 rounded text-center text-blue-800 uppercase tracking-tighter">Customer Signature</h3>
       <Label>Name</Label><FormInput type="text" value={formData.custName} onChange={(e:any)=>setFormData({...formData, custName: e.target.value})} />
        <Label>Position (ไม่บังคับ)</Label><FormInput type="text" value={formData.custPosition} onChange={(e:any)=>setFormData({...formData, custPosition: e.target.value})} />
       <Label>Date</Label><FormInput type="date" value={formData.custSignatureDate} onChange={(e:any)=>setFormData({...formData, custSignatureDate: e.target.value})} />
        <div className="border-2 rounded-xl bg-gray-50 overflow-hidden touch-none shadow-inner h-40 relative">
          <canvas ref={custCanvasRef} className="w-full h-full cursor-crosshair absolute inset-0"></canvas>
        </div>
        <button type="button" onClick={() => handleClearSignature(custCanvasRef, 'custSignature')} className="mt-2 text-[12px] text-red-500 font-bold underline w-full text-right px-2 active:scale-95 transition-all">ลบลายเซ็น (Clear)</button>
      </div>
      
      <div className="flex gap-3 mt-6">
          <button type="button" onClick={() => setStep(6)} className="flex-1 bg-white border py-4 rounded-2xl font-bold active:scale-95 transition-all font-['Kanit']">กลับ</button>
          <button type="button" onClick={() => setStep(8)} className="flex-[2] py-4 rounded-2xl font-bold text-white bg-[#2563eb] shadow-xl active:scale-95 font-['Kanit']">กดเพื่อตรวจสอบข้อมูล</button>
      </div>
    </div>
  );
};

export const Section8 = ({ formData, setStep, calculateHours, timeSheetNo, isSubmit }: any) => {
  const { isProcessing, handleDownload, handlePrint } = useReportActions(timeSheetNo);
  const selectedComp = lists.companies.find(c => c.id === formData.company);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const targetWidth = 794; // approx 210mm in pixels at 96dpi
        const newScale = Math.min(1, containerWidth / targetWidth);
        setScale(newScale);
      }
    };
    updateScale();
    const obs = new ResizeObserver(updateScale);
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="animate-in fade-in duration-500 px-0 pb-10 flex flex-col items-center">
      <style dangerouslySetInnerHTML={{ __html: `
        .print-preview-container *{box-sizing:border-box;}
        
        /* BASE PAGE STYLING - Preview Mode */
        .print-preview-container .report-page { 
          width: 210mm; 
          max-width: 100%; 
          background: #fff; 
          margin: 0 auto 18px; 
          padding: 7.5mm 8mm 7mm;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1); 
          box-sizing: border-box; 
        }
        .print-preview-container .report-table{width:100%;border-collapse:collapse;}
        
        .print-preview-container .company-logo{position:absolute;left:0;width:36px;height:36px;color:#fff;display:flex;align-items:center;justify-content:center;border-radius:3px;font-weight:700;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
        .print-preview-container .report-header{border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:10px;}
        .print-preview-container .header-top{position:relative;display:flex;justify-content:center;align-items:center;min-height:36px;}
        .print-preview-container .company-details{text-align:center;}
        .print-preview-container .company-name{font-weight:700;font-size:13px}
        .print-preview-container .company-address{font-size:9px;color:#666}
        .print-preview-container .time-sheet-badge{color:#fff;padding:4px 12px;border-radius:4px;font-size:11px;font-weight:normal;white-space:nowrap;margin-left:auto;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
        .print-preview-container .report-title{text-align:center;font-weight:800;font-size:14px;margin:10px 0}
        .print-preview-container .customer-section{border:1px solid #e5e7eb;padding:0;border-radius:4px;margin-bottom:10px;background:#fff}
        .print-preview-container .customer-row{display:flex;flex-wrap:wrap-reverse;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:8px;border-bottom:1px solid #e5e7eb;border-radius:3px 3px 0 0}
        .print-preview-container .customer-name-group{display:flex;align-items:baseline;gap:8px;flex:1 1 auto;min-width:0;}
        .print-preview-container .customer-label{font-size:10px;color:#000;font-weight:600}
        .print-preview-container .customer-name{font-size:16px;font-weight:700;color:#1A56DB}
        .print-preview-container .customer-contact-details{padding:8px}
        .print-preview-container .job-details{border:1px solid #e5e7eb;padding:8px;border-radius:6px 6px 0 0;margin-bottom:0;background:#fff;border-bottom:none}
        .print-preview-container .job-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font-size:11px}
        .print-preview-container .job-item{border:1px solid #e6e9ef;padding:6px;border-radius:4px;background:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:2px;line-height:1.25;}
        .print-preview-container .job-item div { text-align: center; width: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; }
        .print-preview-container .costs-section{display:flex;justify-content:space-between;padding:8px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 6px 6px;margin-bottom:10px;font-size:11px;}
        .print-preview-container .cost-value{font-weight:700;color:#1A56DB;}
        .print-preview-container .machine-section{border:1px solid #e6e9ef;padding:8px;border-radius:6px;margin-bottom:10px;background:#fff;}
        .print-preview-container .machine-header{background:#f8fafc;padding:6px;font-weight:700;font-size:11px;border-bottom:1px solid #e6e9ef;margin:-8px -8px 8px -8px;text-align:center;text-transform:uppercase;color:#000;}
        .print-preview-container .machine-specs{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;font-size:9px;margin-bottom:8px;word-break:break-word;overflow-wrap:break-word;}
        .print-preview-container .spec-box{border:1px solid #e6e9ef;padding:4px;background:#fafbfc;border-radius:3px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;line-height:1.25;overflow-wrap:break-word;word-break:break-word;}
        .print-preview-container .spec-box strong{color:#000;}
        .print-preview-container .spec-box div{color:#1A56DB;}
        .print-preview-container .detail-item-stacked{display:block;margin-bottom:4px;}
        .print-preview-container .detail-item-stacked .detail-item-label{margin-bottom:8px; display:block;}
        .print-preview-container .detail-row{display:grid;grid-template-columns:200px 1fr;gap:6px;margin-bottom:4px;align-items:baseline;word-break:break-word;overflow-wrap:break-word;}
        .print-preview-container .detail-item-label{font-weight:700;color:#1A56DB;font-size:9px;display:inline-block;}
        .print-preview-container .detail-item-value{color:#111;font-size:9px;white-space:pre-wrap;word-break:break-word;overflow-wrap:break-word;}
        .print-preview-container .signature-section{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding-top:18px;border-top:2px dashed #ddd;margin-top:20px;font-size:10px;}
        .print-preview-container .signature-block{text-align:center;break-inside:avoid;page-break-inside:avoid;}
        .print-preview-container .signature-title{font-weight:700;font-size:11px;text-transform:uppercase;margin-bottom:4px}
        .print-preview-container .signature-space{height:calc(65px + 5mm);}
        .print-preview-container .signature-line{border-top:1px solid #000;margin:0}
        .print-preview-container .signer-name{font-weight:700;margin-top:6px;margin-bottom:8px;font-size:11px;color:#000;}
        .print-preview-container .signer-company{font-size:10px;color:#666;line-height:1.1;}
        .print-preview-container .signer-detail{font-size:10px;color:#333;margin-top:1px;line-height:1.1;}
        
        /* Footer block styling */
        .print-preview-container .footer-wrapper { padding-top: 1mm; margin-top: 10px; }
        .print-preview-container .footer-inner{border-top:1px solid #000;padding-top:4px;text-align:center;color:#666;line-height:1.15;white-space:nowrap;width:100%;max-width:100%;overflow:hidden;}
        .print-preview-container .footer-line-1{font-weight:normal;font-size:7px;}
        .print-preview-container .company-name-footer{font-weight:bold;font-size:7px;color:#000;}
        .print-preview-container .footer-line-2{font-weight:normal;font-size:7px;}
        
        /* PHOTO PAGE STYLING - Preview Mode */
        .print-preview-container .photo-page{
          width:210mm;
          height:297mm;
          max-width:100%;
          background:#fff;
          margin: 0 auto 18px;
          padding: 7.5mm 8mm 7mm;
          display:flex;
          flex-direction:column;
          overflow: hidden;
          box-shadow:0 2px 10px rgba(0,0,0,0.1);
          box-sizing:border-box;
        }
        .print-preview-container .photo-page .footer-wrapper { margin-top: auto; }
        .print-preview-container .photo-content{display:block;}
        
        .print-preview-container .photo-header{background:#e5e7eb;padding:6px 8px;border:1px solid #d1d5db;margin:0 0 4mm;font-weight:800;text-transform:uppercase;font-size:12px;color:#000}
        .print-preview-container .nameplate-section{text-align:center;margin-bottom:3mm;flex-shrink:0;}
        .print-preview-container .nameplate-label{display:none}
        .print-preview-container .nameplate-image{display:inline-flex;align-items:center;justify-content:center;height:55mm;padding:0;border:1px solid #d1d5db;background:#fff;max-width:100%;width:100%;}
        .print-preview-container .photos-section{border-top:2px dashed #d1d5db;padding-top:3mm;}
        .print-preview-container .photos-title{text-align:center;font-weight:800;margin-bottom:3mm;text-transform:uppercase;color:#374151;font-size:12px;}
        .print-preview-container .photos-grid{display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,86mm);gap:5mm;}
        .print-preview-container .photo-item{background:#fff;border:1px solid #d1d5db;padding:0;display:flex;align-items:center;justify-content:center;width:100%;height:100%;overflow:hidden;}
        .print-preview-container .photo-item svg, .print-preview-container .photo-item img, .print-preview-container .nameplate-image svg, .print-preview-container .nameplate-image img { width: 100%; height: 100%; object-fit: contain; }

        .preview-scale-wrapper {
          transform: scale(var(--preview-scale));
        }

        /* ===== PRINT MODE ===== */
        @media print{
          .no-print { display: none !important; }
          @page {
            size: A4 portrait;
            margin: 10mm 8mm 7mm 8mm;
          }
          
          .preview-scale-wrapper, #pdf-final, .print-preview-container {
            transform: none !important;
            width: 100% !important;
            max-width: 100% !important;
            position: static !important;
          }
          
          .print-preview-container { 
            background: none; 
            padding: 0; 
            -webkit-print-color-adjust: exact; 
            print-color-adjust: exact; 
            width: 100% !important; 
            max-width: 100% !important;
          }
          
          thead { display: table-header-group; }
          tfoot { display: table-footer-group; }

          .print-preview-container .report-page {
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            min-height: auto !important;
            width: auto !important;
            overflow: visible !important;
          }

          .print-preview-container .report-table {
            width: 100% !important;
            border-collapse: collapse !important;
          }
          
          /* Photo pages */
          .print-preview-container .photo-page { 
            box-shadow: none !important; 
            margin: 0 !important; 
            width: auto !important; 
            height: auto !important;
            min-height: 0 !important;
            padding: 0 !important;
            page-break-before: always !important; 
            break-before: page !important; 
            page-break-after: auto !important;
            break-after: auto !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            overflow: hidden !important;
          }

          .print-preview-container .photo-content {
            display: block !important;
          }

          .print-preview-container .photos-section {
            display: block !important;
          }

          .print-preview-container .photos-grid {
            grid-template-rows: repeat(2, 86mm) !important;
          }
          
          .print-preview-container .machine-section { page-break-inside: auto; break-inside: auto; }
          .print-preview-container .machine-specs, 
          .print-preview-container .detail-item-stacked,
          .print-preview-container .detail-row, 
          .print-preview-container .signature-section { 
            page-break-inside: avoid; break-inside: avoid; 
          }

          .print-preview-container #print-fixed-footer {
            display: block !important;
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            z-index: 1000;
            max-width: 100vw;
            overflow: hidden;
          }

          .print-preview-container .report-table tfoot .footer-inner { visibility: hidden; }
          .print-preview-container .photo-page .footer-wrapper { display: none !important; }
        }
      `}} />
      
      {!isSubmit && (
        <div className="flex flex-col gap-3 mb-6 print:hidden w-full max-w-lg px-4">
          <div className="flex gap-3 w-full">
            <button type="button" onClick={() => setStep(7)} className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-black transition-all active:scale-[0.98] shadow-md uppercase tracking-tight font-['Kanit']">Edit (แก้ไข)</button>
            <button type="button" onClick={handlePrint} className="flex-[2] bg-[#0078d4] text-white py-2 rounded-xl font-black shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 tracking-tight font-['Kanit'] font-bold hover:bg-blue-700">
              <Printer size={22} />
              <div className="text-center leading-tight">
                <div className="text-[15px]">Print & Save to PDF</div>
                <div className="text-[11px] font-medium opacity-90 font-['Kanit']">(พิมพ์ / บันทึกเป็น PDF)</div>
              </div>
            </button>
          </div>
        </div>
      )}

      <div className="w-full max-w-lg mb-6 text-center">
          <div className="bg-yellow-50 text-yellow-800 p-3 rounded-xl text-center font-black text-[14px] border border-yellow-200 shadow-sm uppercase font-['Kanit'] print:hidden mx-4">
            ตัวอย่างข้อมูลรายงาน (Time Sheet Report)
          </div>
      </div>

      <div ref={containerRef} className="w-full flex justify-center bg-gray-200/50 rounded-xl overflow-hidden print:overflow-visible print:bg-white print:p-0 print:border-none print:shadow-none pb-4 print:pb-0 relative print:static print-preview-container">
        
        <div 
          className="preview-scale-wrapper origin-top transition-transform duration-300 relative" 
          style={{ 
            '--preview-scale': scale,
            width: '210mm',
            height: 'auto',
          } as React.CSSProperties}
        >
          <div id="pdf-final" className="bg-transparent text-black font-['Kanit'] text-[12px] print:shadow-none relative">
              <div id="print-fixed-footer" className="hidden">
                <PrintFooter selectedComp={selectedComp} />
              </div>

              {/* Main report: browser print flow handles page breaks for details + signatures. */}
              <div className="report-page z-0 bg-white">
                <table className="report-table">
                  <thead>
                    <tr>
                      <td>
                        <PrintHeader selectedComp={selectedComp} />
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <CustomerInfo formData={formData} timeSheetNo={timeSheetNo} selectedComp={selectedComp} />
                        <WorkSummary formData={formData} calculateHours={calculateHours} />
                        <MachineList machines={formData.machines} />
                        <Signatures formData={formData} selectedComp={selectedComp} />
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>
                        <PrintFooter selectedComp={selectedComp} />
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {formData.machines.map((m:any, i:number) => {
                const principalDisplay = m.principal === "อื่นๆ" && m.principalOther ? m.principalOther : m.principal;
                return (
                <div key={`photo-page-${i}`} className="photo-page relative z-0 bg-white">
                  <div className="photo-content">
                    <div className="photo-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                      <span>MACHINE {i+1} : {m.model} ({m.serialNo})</span>
                      <div className="time-sheet-badge" style={{margin: 0, textTransform: 'none', backgroundColor: getCompLogoBg(selectedComp?.short)}}>
                        Time Sheet No. <span>{timeSheetNo}</span>
                      </div>
                    </div>
                    <div className="nameplate-section">
                      <div className="nameplate-label">NAMEPLATE PHOTO</div>
                      <div className="nameplate-image">
                        {m.nameplatePhoto ? (
                          <img src={m.nameplatePhoto} alt="Nameplate" />
                        ) : (
                          <svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#eef2ff"/><text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="#999" fontSize="18">Nameplate (Horizontal)</text></svg>
                        )}
                      </div>
                    </div>
                    <div className="photos-section">
                      <div className="photos-title">WORK PHOTOS</div>
                      <div className="photos-grid">
                        {m.workPhotos.map((p:any, pIdx:number) => (
                          <div key={pIdx} className="photo-item">
                            {p ? (
                              <img src={p} alt={`Work ${pIdx+1}`} />
                            ) : (
                              <svg viewBox="0 0 600 800" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f0f0f0"/><text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="#999" fontSize="30">{m.isPortrait ? 'Vertical' : 'Horizontal'} {pIdx+1}</text></svg>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <PrintFooter selectedComp={selectedComp} />
                </div>
              )})}

          </div>
        </div>
      </div>
      
    </div>
  );
};

export const Section9 = ({ timeSheetNo, onReset }: { timeSheetNo: string; onReset?: () => void }) => {
  const { isProcessing, handleDownload, handlePrint } = useReportActions(timeSheetNo);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 print:hidden p-4 backdrop-blur-sm">
      <div className="bg-white rounded-[40px] p-10 shadow-2xl text-center border border-gray-100 animate-in zoom-in-95 duration-500 border-b-8 border-green-500 font-['Kanit'] max-w-md w-full mx-auto">
        <CheckCircle size={72} className="text-green-500 mx-auto mb-6 shadow-inner rounded-full bg-green-50" />
        <h2 className="text-2xl font-black mb-2 text-gray-800 tracking-tight leading-snug font-['Kanit']">
          ข้อมูลถูกบันทึกเรียบร้อย
        </h2>
        <p className="text-gray-400 mb-8 font-bold uppercase text-[10px] tracking-widest leading-relaxed font-['Kanit']">Synchronized Successfully to Cloud</p>
        
        <div className="flex flex-col gap-3 w-full">
          <button type="button" onClick={handlePrint} className="w-full bg-[#0078d4] text-white py-2.5 rounded-xl font-bold text-[14px] shadow-blue-200 shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 hover:bg-blue-700 font-['Kanit']">
            <Printer size={20}/>
            <div className="text-center leading-tight">
              <div>Print & Save to PDF</div>
              <div className="text-[11px] font-medium opacity-90">(พิมพ์ / บันทึกเป็น PDF)</div>
            </div>
          </button>
        </div>

        {onReset && (
          <button type="button" onClick={onReset} className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-bold text-[14px] transition-all active:scale-95 border border-gray-200 font-['Kanit']">
            เริ่มใบงานใหม่ (Create New Report)
          </button>
        )}
      </div>
    </div>
  );
};
