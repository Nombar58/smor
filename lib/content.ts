import type { ImageKey } from "./images";

export type Lang = "th" | "en";
export type Category = "electrical" | "fire" | "structure" | "machine";

/** Facts shared by both languages. Edit contact details here. */
export const contact = {
  company: "SMOR Co., Ltd.",
  email: "Smor.sales01@gmail.com",
  phones: [
    { label: "02-853-3559", href: "tel:+6628533559" },
    { label: "099-392-6364", href: "tel:+66993926364" },
  ],
  map: "https://maps.app.goo.gl/2HCFWfbJrSDsNy3q7",
};

export const clients = [
  "DENSO", "Western Digital", "Canadian Solar", "MG", "SNC Former",
  "Apex Circuit", "Sumitomo Mitsui Construction", "Aditya Birla Chemicals",
  "Erawan Group", "Decathlon", "Olam Thailand", "Somboon Advance",
];

type Text = Record<Lang, string>;

export const projects: {
  image: ImageKey; category: Category; client: string; title: Text; place?: Text;
}[] = [
  { image: "gantry", category: "structure", client: "Siam Industrial Technology", title: { th: "ติดตั้งเครนขาสูง MHSE 50t + 50t", en: "MHSE 50t + 50t gantry crane installation" }, place: { th: "พะเยา", en: "Phayao" } },
  { image: "cellularBeam", category: "structure", client: "SNC Former", title: { th: "โครงหลังคาคลังสินค้า Cellular Beam", en: "Cellular beam warehouse" }, place: { th: "นิคมพัฒนา ระยอง", en: "Nikhom Phatthana, Rayong" } },
  { image: "fm200", category: "fire", client: "Western Digital Thailand", title: { th: "ทดสอบระบบดับเพลิง FM200", en: "FM200 suppression system testing" } },
  { image: "substationPole", category: "electrical", client: "Canadian Solar", title: { th: "ติดตั้งระบบไฟฟ้าแรงสูงและแรงต่ำ", en: "High and low voltage system installation" } },
  { image: "machineLine", category: "machine", client: "DENSO", title: { th: "รื้อถอนและติดตั้งเครื่องจักรใหม่", en: "Machine removal and re-installation" } },
  { image: "facade", category: "structure", client: "Somboon Advance", title: { th: "งาน Facade และอะลูมิเนียมคอมโพสิต", en: "Facade and aluminium composite" }, place: { th: "บางนา-ตราด", en: "Bangna-Trad" } },
  { image: "firePump", category: "fire", client: "Olam Thailand", title: { th: "ออกแบบและติดตั้งระบบป้องกันอัคคีภัย", en: "Fire protection design and installation" } },
  { image: "rack500m", category: "structure", client: "Apex Circuit", title: { th: "โครงสร้าง Rack ยาว 500 เมตร", en: "500 m rack structure" }, place: { th: "นิคมอุตสาหกรรมสินสาคร", en: "Sinsakhon Industrial Estate" } },
  { image: "transformer", category: "electrical", client: "Gentos Factory, phase 1", title: { th: "จัดหาและติดตั้งหม้อแปลงไฟฟ้า", en: "Transformer supply and installation" } },
  { image: "alarmPanel", category: "fire", client: "Western Digital Thailand", title: { th: "ระบบไฟฟ้าและแจ้งเหตุเพลิงไหม้", en: "Electrical and fire alarm system" } },
  { image: "steelStructure", category: "structure", client: "Sumitomo Mitsui Construction", title: { th: "งานโครงสร้างเหล็กหลัก", en: "Main steel structure" }, place: { th: "มาบตาพุด ระยอง", en: "Map Ta Phut, Rayong" } },
  { image: "erawan", category: "electrical", client: "Erawan Group", title: { th: "ระบบไฟฟ้าและแจ้งเหตุเพลิงไหม้", en: "Electrical and fire alarm system" } },
  { image: "craneCorbel", category: "structure", client: "SNC Former", title: { th: "ฐานรองรับเครนเหนือศีรษะและ Corbel", en: "Overhead crane support and corbel" }, place: { th: "นิคมพัฒนา ระยอง", en: "Nikhom Phatthana, Rayong" } },
  { image: "modularRoom", category: "structure", client: "Wongsaphat Construction", title: { th: "ห้องตรวจโควิด-19 จำนวน 3 ยูนิต", en: "COVID-19 test rooms, 3 units" }, place: { th: "อยุธยา", en: "Ayutthaya" } },
  { image: "poleWork", category: "electrical", client: "Pracharat", title: { th: "ติดตั้งเสาไฟฟ้า", en: "Electric pole installation" } },
  { image: "dynoRoom", category: "structure", client: "SNC Former", title: { th: "ห้องทดสอบ Dyno", en: "Dyno test room" }, place: { th: "นิคมพัฒนา ระยอง", en: "Nikhom Phatthana, Rayong" } },
];

export const repairs: { image: ImageKey; title: Text; brands: string }[] = [
  { image: "repairDrive", title: { th: "บอร์ดอิเล็กทรอนิกส์ เซอร์โวไดรฟ์ อินเวอร์เตอร์", en: "Electronics boards, servo drives, inverters" }, brands: "Kollmorgen, Lenze, Siemens, Sanyo Denki" },
  { image: "repairServo", title: { th: "เซอร์โวมอเตอร์และเอนโคเดอร์", en: "Servo motors and encoders" }, brands: "Yaskawa, Sanyo Denki, ABB" },
  { image: "repairComputer", title: { th: "คอมพิวเตอร์อุตสาหกรรมและคอมพิวเตอร์หุ่นยนต์", en: "Industrial and robot computers" }, brands: "Advantech, Beckhoff, Adlink, Soyo" },
  { image: "repairPendant", title: { th: "จอสัมผัส HMI และรีโมตหุ่นยนต์", en: "HMI touch screens and teach pendants" }, brands: "Yaskawa, ABB, KUKA, Yushin, Star Seiki" },
  { image: "repairWelder", title: { th: "เครื่องเชื่อม", en: "Welding machines" }, brands: "Yaskawa Motoweld EL350, RL350, SR350" },
];

const th = {
  meta: {
    title: "SMOR | ระบบวิศวกรรมครบวงจรสำหรับโรงงาน",
    description: "SMOR Co., Ltd. ออกแบบ จัดหา ติดตั้ง และบำรุงรักษาระบบไฟฟ้า ระบบป้องกันอัคคีภัย โครงสร้างเหล็ก งานย้ายเครื่องจักร และซ่อมอุปกรณ์อัตโนมัติ แบบเทิร์นคีย์",
  },
  skip: "ข้ามไปยังเนื้อหา",
  nav: { services: "บริการ", engineering: "งานวิศวกรรม", projects: "ผลงาน", repair: "งานซ่อม", contact: "ติดต่อ", call: "โทรหาเรา", menu: "เปิดเมนู", close: "ปิดเมนู", other: "English", otherHref: "/en/" },
  hero: {
    title: ["ระบบวิศวกรรม", "ที่เริ่มจากปัญหาของคุณ"],
    body: "SMOR สำรวจ ออกแบบ ติดตั้ง และดูแลงานวิศวกรรมแบบเทิร์นคีย์ ทั้งระบบไฟฟ้า ป้องกันอัคคีภัย โครงสร้างเหล็ก ย้ายเครื่องจักร และซ่อมอุปกรณ์อัตโนมัติ",
    primary: "ปรึกษาปัญหาหน้างาน", secondary: "ดูผลงาน",
  },
  clients: "ผลงานที่ผ่านมาของเรากับองค์กรเหล่านี้",
  services: {
    title: "งานวิศวกรรมทุกด้าน ที่โรงงานคุณต้องใช้",
    body: "ผลิตภัณฑ์และบริการที่ทำงานต่อกันเป็นระบบเดียว",
    voltage: { title: "ระบบไฟฟ้าแรงดันกลางและแรงต่ำ", body: "Ring Main Unit 12/24kV, Switchgear, MDB, ATS, EMDB และตู้ DB พร้อมทดสอบก่อนใช้งาน", nodes: ["12/24kV", "หม้อแปลง", "MDB", "โหลด"] },
    transformer: { title: "หม้อแปลงไฟฟ้า", body: "จัดหาและติดตั้งตั้งแต่ 1 เฟส ถึง 3 เฟส" },
    fire: { title: "แจ้งเหตุและป้องกันอัคคีภัย", body: "ออกแบบ ติดตั้ง ทดสอบ และตรวจบำรุงรักษาทั้งระบบ" },
    security: { title: "กล้องวงจรปิด เสียงประกาศ และควบคุมการเข้าออก", body: "ระบบ CCTV, PA และ Access Control", items: ["CCTV", "PA", "Access"] },
    machine: { title: "ย้ายและติดตั้งเครื่องจักร", body: "รื้อถอน บรรจุลัง ขนย้าย และติดตั้งใหม่ รวมถึงนำเข้าเครื่องจักร" },
    steel: { title: "โครงสร้างเหล็กและปรับปรุงโรงงาน", body: "Rack, ชั้นลอย, ฐานรองรับเครน และ Facade" },
  },
  model: {
    title: "คำนวณให้แน่ใจ ก่อนยกขึ้นจริง",
    body: "สะพาน Rack ข้ามถนนของ Apex Circuit ในนิคมอุตสาหกรรมสินสาคร เริ่มจากโมเดล 3 มิติ ผ่านการวิเคราะห์โครงสร้าง แล้วจึงติดตั้งหน้างาน",
    steps: [
      { label: "โมเดล 3 มิติ", note: "กำหนดรูปทรงและรอยต่อของโครงเหล็ก" },
      { label: "วิเคราะห์โครงสร้าง", note: "แถบสีแสดงผลวิเคราะห์ตลอดช่วงสะพาน" },
      { label: "ติดตั้งจริง", note: "โครงสร้างที่ติดตั้งแล้วเหนือถนนในโรงงาน" },
    ],
  },
  projects: { title: "ผลงานจากหน้างานจริง", body: "งานบางส่วนที่เราส่งมอบให้โรงงานและอาคารทั่วประเทศ", all: "ทั้งหมด", electrical: "ไฟฟ้า", fire: "อัคคีภัย", structure: "โครงสร้าง", machine: "เครื่องจักร", more: "ดูผลงานทั้งหมด", filter: "กรองผลงาน" },
  process: {
    title: "งานเดียว ทีมเดียว ตั้งแต่สำรวจถึงบำรุงรักษา",
    steps: [
      { title: "สำรวจและประเมินความเสี่ยง", body: "ตรวจหน้างานและให้คำแนะนำตามมาตรฐานที่เกี่ยวข้อง" },
      { title: "ออกแบบ", body: "แบบแนวคิด รายการคำนวณ ข้อกำหนด และ Shop Drawing" },
      { title: "จัดหาอุปกรณ์", body: "จัดซื้ออุปกรณ์และวัสดุตามข้อกำหนดของงาน" },
      { title: "ติดตั้งและทดสอบ", body: "บริหารโครงการ ควบคุมงาน ติดตั้ง และทดสอบระบบ" },
      { title: "ตรวจและบำรุงรักษา", body: "ตรวจเช็กตามรอบและดูแลระบบหลังส่งมอบ" },
    ],
  },
  repair: {
    title: "ซ่อมอุปกรณ์อัตโนมัติ ให้ไลน์ผลิตกลับมาเดิน",
    body: "ลากเพื่อดูจอสัมผัส Motoman ก่อนและหลังซ่อม",
    before: "ก่อนซ่อม", after: "หลังซ่อม", slider: "เลื่อนเปรียบเทียบก่อนและหลังซ่อม",
  },
  contact: {
    title: "เล่าโครงการให้เราฟัง",
    body: "ส่งแบบ รูปหน้างาน หรือรุ่นอุปกรณ์ที่ต้องการซ่อมมาทางอีเมล หรือโทรคุยกับทีมงานได้เลย",
    email: "ส่งอีเมล", phone: "โทรศัพท์", mail: "อีเมล", office: "สำนักงานใหญ่",
    address: "30 อาคารเชียร์วีว่า ห้องเลขที่ 7B (2) ชั้นที่ 7 ถนนลาดกระบัง แขวงลาดกระบัง เขตลาดกระบัง กรุงเทพมหานคร 10520", map: "เปิดใน Google Maps",
  },
  footer: "ระบบวิศวกรรมแบบเทิร์นคีย์สำหรับโรงงาน",
};

export type Content = typeof th;

const en: Content = {
  meta: {
    title: "SMOR | Turn-key engineering systems for factories",
    description: "SMOR Co., Ltd. designs, supplies, installs and maintains electrical systems, fire alarm and protection, steel structures, machine relocation and automation repair as turn-key work in Thailand.",
  },
  skip: "Skip to content",
  nav: { services: "Services", engineering: "Engineering", projects: "Projects", repair: "Repair", contact: "Contact", call: "Call us", menu: "Open menu", close: "Close menu", other: "ไทย", otherHref: "/" },
  hero: {
    title: ["Engineering systems", "built around your problem"],
    body: "SMOR surveys, designs, installs and maintains turn-key engineering work: electrical, fire protection, steel structures, machine relocation and automation repair.",
    primary: "Discuss your problem", secondary: "See our work",
  },
  clients: "Our project references include",
  services: {
    title: "Every kind of engineering your factory needs",
    body: "Products and services that work together as one system.",
    voltage: { title: "Medium and low voltage systems", body: "12/24kV ring main units, switchgear, MDB, ATS, EMDB and DB panels, tested before handover.", nodes: ["12/24kV", "Transformer", "MDB", "Loads"] },
    transformer: { title: "Transformers", body: "Supply and installation, from single phase to three phase." },
    fire: { title: "Fire alarm and protection", body: "Design, installation, commissioning tests and preventive maintenance." },
    security: { title: "CCTV, public address and access control", body: "See, announce and control entry across the site.", items: ["CCTV", "PA", "Access"] },
    machine: { title: "Machine relocation", body: "Removal, crating, transport and re-installation, plus machine import." },
    steel: { title: "Steel structures and factory improvement", body: "Racks, mezzanines, crane supports and facades." },
  },
  model: {
    title: "Proven in analysis before it is lifted",
    body: "The Apex Circuit rack bridge at Sinsakhon Industrial Estate began as a 3D model, went through structural analysis, then was installed on site.",
    steps: [
      { label: "3D model", note: "Setting out the geometry and joints of the steel frame" },
      { label: "Structural analysis", note: "Colour bands show the analysis result along the span" },
      { label: "Installed", note: "The finished structure over the factory road" },
    ],
  },
  projects: { title: "Work from real sites", body: "A selection of projects delivered to factories and buildings across Thailand.", all: "All", electrical: "Electrical", fire: "Fire", structure: "Structure", machine: "Machinery", more: "Show all projects", filter: "Filter projects" },
  process: {
    title: "One job, one team, from survey to maintenance",
    steps: [
      { title: "Survey and risk analysis", body: "Site inspection with recommendations to national or local standards" },
      { title: "Design", body: "Conceptual design, engineering, specifications and shop drawings" },
      { title: "Procurement", body: "Equipment and materials sourced to the project specification" },
      { title: "Install and commission", body: "Project management, supervision, installation and testing" },
      { title: "Inspect and maintain", body: "Periodic inspection and service after handover" },
    ],
  },
  repair: {
    title: "Automation repair that gets the line moving again",
    body: "Drag to see a Motoman touch screen before and after repair.",
    before: "Before", after: "After", slider: "Compare before and after repair",
  },
  contact: {
    title: "Tell us about your project",
    body: "Email drawings, site photos or the model number you need repaired, or call and talk to the team.",
    email: "Send an email", phone: "Phone", mail: "Email", office: "Head office",
    address: "Room 7B (2), 7th Floor, 30 Cheerviva Building & CV Studio, Lat Krabang Rd, Lat Krabang, Bangkok 10520", map: "Open in Google Maps",
  },
  footer: "Turn-key engineering systems for factories",
};

export const content: Record<Lang, Content> = { th, en };
