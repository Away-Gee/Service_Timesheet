export const getTodayDate = () => new Date().toISOString().split('T')[0];

export const initialsList = [
  "AK\u00A0\u00A0:\u00A0\u00A0อานนท์ คงสุวรรณ", 
  "AM\u00A0\u00A0:\u00A0\u00A0อภิสิทธิ์ หมื่นน้อย", "NN\u00A0\u00A0:\u00A0\u00A0นครินทร์ นามหาชัย",
  "PC\u00A0\u00A0:\u00A0\u00A0ปฏิภาณ ชูกร", "PD\u00A0\u00A0:\u00A0\u00A0ปริญญา ดำรงรัตนศิลป์", "PF\u00A0\u00A0:\u00A0\u00A0ปริญญา คำทา", 
  "PP\u00A0\u00A0:\u00A0\u00A0ภิญโญ ปิงแก้ว", "SB\u00A0\u00A0:\u00A0\u00A0สิรวิชญ์ แสงสิน",
  "SS\u00A0\u00A0:\u00A0\u00A0สุขวิทย์ แสนทวีสุข", "TJ\u00A0\u00A0:\u00A0\u00A0ธงชัย ใจหาญ", 
  "TK\u00A0\u00A0:\u00A0\u00A0ธีติ เกตมณี", "TR\u00A0\u00A0:\u00A0\u00A0ธนดล เรือนงาม",
  "TS\u00A0\u00A0:\u00A0\u00A0ธเนศ สุขารมย์", "TT\u00A0\u00A0:\u00A0\u00A0ธวัชชัย ไมยวงค์"
].sort();

export const coworkerList = [
  { code: "CD", name: "พี่ตู้"}, { code: "AK", name: "ตั้ม" }, { code: "AM", name: "เจมส์" },
  { code: "NN", name: "ฟรุ๊ค"}, { code: "PC", name: "การ์ด" }, { code: "PF", name: "แฟรงค์" },
  { code: "PP", name: "น็อต"}, { code: "SB", name: "แบงค์" }, { code: "SS", name: "บ็อบบี้" },
  { code: "TJ", name: "ชัย"}, { code: "TK", name: "ป๋าจิม" }, { code: "TR", name: "เบส" },
  { code: "TS", name: "ตั๋ว"}, { code: "TT", name: "วัช" }
].sort((a,b) => a.code.localeCompare(b.code)).concat([{ code: "PD", name: "" }]);

export const _sortedEmailsOriginal = [
  "Chaiyatat@ultraintergroup.com", "service02@ultraintergroup.com", "apptech1@packallplastic.co.th",
  "admin_bu1@milestones.co.th", "officer@milestones.co.th", "sale02_bu2@milestones.co.th", "Sale04@milestones.co.th",
  "service03@milestones.co.th", "service04@milestones.co.th", "service05@milestones.co.th", "service06@milestones.co.th", "service07@milestones.co.th",
  "service08@milestones.co.th", "service09@milestones.co.th", "service10@milestones.co.th",
  "service11@milestones.co.th", "service12@milestones.co.th"
].sort((a, b) => {
  const isAExt = !a.includes("@milestones.co.th");
  const isBExt = !b.includes("@milestones.co.th");
  if (isAExt && !isBExt) return -1;
  if (!isAExt && isBExt) return 1;
  return a.toLowerCase().localeCompare(b.toLowerCase());
});

// Remove officer@milestones.co.th from its sorted position if it exists, and append it at the end
const _officerEmail = "officer@milestones.co.th";
export const sortedEmails = _sortedEmailsOriginal.filter(e => e !== _officerEmail).concat([_officerEmail]);

export const lists = {
  jobQueue: ["01", "02", "03", "04", "05"],
  companies: [
    { 
      id: "Milestones Technology", short: "MT", 
      nameEn: "Milestones Technology Co.,Ltd.",
      nameTh: "บริษัท ไมล์สโตนส์ เทคโนโลยี จำกัด",
      address: "126/53 Soi Phahonyothin 32, Senanikhom, Chatuchak, BKK, TH 10900",
      footer1: "Tel: 02-942-9502 | Email: productco@milestones.co.th",
      footer2: "LineID: @mt_milestones | Website: www.milestones.co.th",
      logoClass: "bg-green-600 text-white",
      logoUrl: "" 
    },
    { 
      id: "Ultra Solution", short: "US", 
      nameEn: "Ultra Solution Co.,Ltd.",
      nameTh: "บริษัท อัลตรา โซลูชัน จำกัด",
      address: "9/191 Mantana Ramintra ring rd., Motorway 9 Frontage rd., Khannayao, BKK, TH 10230",
      footer1: "Tel: 081-983-2011 | Email: chaiyatat@ultraintergroup.com",
      footer2: "LineID: @ultrasolution | Website: www.ultrasolutionthai.com",
      logoClass: "bg-blue-600 text-white",
      logoUrl: "" 
    },
    { 
      id: "Pack All Plastic", short: "PAP", 
      nameEn: "Pack All Plastic Co., Ltd.",
      nameTh: "บริษัท แพคออลพลาสติก จำกัด",
      address: "126/57-58 Soi Phaholyothin 32, Senanikhom, Chatuchak, BKK, TH 10900",
      footer1: "Tel: 02-941-6584 | Email: nattarin@packallplastic.co.th",
      footer2: "LineID: @packallplastic | Website: www.packallplastic.com",
      logoClass: "bg-orange-600 text-white",
      logoUrl: "" 
    },
    { 
      id: "Milestones Food", short: "MF", 
      nameEn: "Milestones Food Co.,Ltd.",
      nameTh: "บริษัท ไมล์สโตนส์ ฟู้ด จำกัด",
      address: "126/68 Soi Phaholyothin 32, Senanikhom, Chatuchak, BKK, TH 10900",
      footer1: "Tel: 094-334-1661 | Email: sale02@milestones.co.th",
      footer2: "LineID: @mt_food | Website: www.milestonesfood.com",
      logoClass: "bg-[#57C2C7] text-white",
      logoUrl: "" 
    }
  ],
  principals: [...new Set(["AMD", "Macpresse", "Fushun", "SVL", "Labotek", "Metkraft", "MovaColor", "Pulian", "Tomra", "Backhus", "CrossWrap", "Ecostar", "Forrec", "Haas", "Kieth", "Weima", "Westeria", "Wemaro", "Adler", "Alu Ranger", "Elumatec", "FDM", "Holzher", "Pallmann", "Plasmec", "Polivinil", "Switek", "Unitaly", "Weko", "Arade", "Fenstek", "Mitex", "Sigma", "SweeU", "Walthmac", "Mconvey", "DataBeyond", "อื่นๆ"])].sort(),
  jobSubjects: ["Onsite Meeting (ประชุมร่วม)", "BreakDown (เครื่องจักรหยุดกะทันหัน)", "Check up (ตรวจสอบเบื้องต้น)", "Install (งานติดตั้ง)", "Overhaul (ซ่อมบำรุงครั้งใหญ่)", "Preventive Maintenance (บำรุงรักษาเชิงป้องกัน)", "Replace Spare Parts (เปลี่ยนอะไหล่)", "Training (อบรมใช้งาน)"].sort(),
  jobStatuses: ["Continue (ต้องดำเนินการต่อ)", "อื่นๆ"].sort(),
  nextActions: ["Job Done (จบงาน)", "Do Nothing (ไม่ต้องดำเนินการใดๆ ต่อ)", "Customer to confirm (รอลูกค้ายืนยัน/อนุมัติ)", "Monitoring / Observe (เฝ้าติดตามอาการ)", "Next visit appointment (นัดเข้างานอีกครั้ง)", "Offer parts and service (เสนอราคาอะไหล่/บริการ)", "Recommend spare parts (แนะนำเปลี่ยนอะไหล่)", "Waiting for principal advise (รอผู้ผลิตแนะนำ)"].sort()
};