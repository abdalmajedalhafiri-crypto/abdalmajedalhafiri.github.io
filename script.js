const fields = ["name","job","email","phone","location","summary","education","skills","experience","projects","certificates","languages","goals"];

const defaultCV = {
  name: "عبدالمجيد شوقي الحريري",
  job: "مهندس تقنية معلومات | مطور أنظمة وبرمجيات",
  email: "أضف بريدك الإلكتروني",
  phone: "أضف رقم هاتفك",
  location: "الجمهورية اليمنية",
  summary: "خريج تكنولوجيا المعلومات من جامعة 21 سبتمبر للعلوم الطبية والتطبيقية، كلية الهندسة والحاسوب. مهتم بهندسة البرمجيات وتطوير الأنظمة والتطبيقات وقواعد البيانات وشبكات الحاسوب وأمن المعلومات. أسعى إلى توظيف المعرفة الأكاديمية والمهارات التقنية في بناء حلول رقمية عملية، مع الحرص على التعلم المستمر ومواكبة التقنيات الحديثة.",
  education: "بكالوريوس تكنولوجيا المعلومات (IT)\\nجامعة 21 سبتمبر للعلوم الطبية والتطبيقية\\nكلية الهندسة والحاسوب\\nسنة التخرج: تُضاف لاحقاً | التقدير: يُضاف لاحقاً",
  skills: "البرمجة: Java، Python، مبادئ البرمجة كائنية التوجه.\\nتطوير الويب: HTML5، CSS3، JavaScript.\\nقواعد البيانات: MySQL، SQL، تصميم قواعد البيانات.\\nالشبكات: Cisco Packet Tracer، TCP/IP، VLAN، LAN، WAN.\\nأمن المعلومات: مبادئ أمن المعلومات، IDS، IPS، DMZ.\\nتصميم الواجهات: UI/UX، Figma.\\nهندسة البرمجيات: تحليل المتطلبات، تصميم الأنظمة، اختبار البرمجيات.",
  experience: "خبرات وممارسات من خلال المشاريع الأكاديمية والتطبيقية في تحليل الأنظمة وتصميم قواعد البيانات وبناء واجهات المستخدم وتطوير الحلول البرمجية.\\nملاحظة: تُضاف الوظائف والخبرات الرسمية هنا عند توفرها.",
  projects: "1. نظام إدارة مكتبة: مشروع لإدارة الكتب والأعضاء والإعارة والإرجاع باستخدام Java وJavaFX وMySQL وNetBeans.\\n2. نظام إدارة الطوابير في المستشفيات: تصور لنظام إلكتروني لتنظيم أدوار المرضى وتحسين إدارة الانتظار.\\n3. مشاريع تطوير الويب: صفحات تسجيل الدخول ولوحات التحكم باستخدام HTML وCSS وJavaScript.\\n4. مشاريع الشبكات: تصميم شبكات ومحاكاة VLAN وإعدادات الاتصال باستخدام Cisco Packet Tracer.",
  certificates: "تُضاف هنا الشهادات والدورات التي تم اجتيازها فعلياً، مع اسم الجهة وتاريخ الحصول عليها. لا تُدرج الشهادات المخطط لها على أنها شهادات مكتسبة.",
  languages: "العربية: اللغة الأم.\\nالإنجليزية: يُحدد المستوى الفعلي.",
  goals: "التطور المهني في هندسة البرمجيات والحلول الرقمية، والمساهمة في مشاريع التحول الرقمي، ومواصلة الدراسات العليا والبحث العلمي في مجال تكنولوجيا المعلومات."
};

function setForm(data) {
  fields.forEach(key => {
    const el = document.getElementById(key);
    if (el) el.value = data[key] ?? "";
  });
  updatePreview();
}
function readForm() {
  const data = {};
  fields.forEach(key => data[key] = document.getElementById(key).value.trim());
  return data;
}
function updatePreview() {
  const data = readForm();
  document.getElementById("p-name").textContent = data.name || "الاسم الكامل";
  document.getElementById("p-name-foot").textContent = data.name || "";
  document.getElementById("p-job").textContent = data.job || "المسمى المهني";
  document.getElementById("p-contact").textContent =
    [data.email, data.phone, data.location].filter(Boolean).join("  |  ");
  ["summary","education","skills","experience","projects","certificates","languages","goals"]
    .forEach(key => document.getElementById("p-" + key).textContent = data[key] || "لم تتم إضافة بيانات بعد.");
}
function saveCV() {
  localStorage.setItem("myCVArabic", JSON.stringify(readForm()));
  alert("تم حفظ تعديلات السيرة الذاتية في هذا المتصفح.");
}
function loadCV() {
  const saved = localStorage.getItem("myCVArabic");
  if (saved) {
    try { setForm({...defaultCV, ...JSON.parse(saved)}); }
    catch { setForm(defaultCV); }
  } else setForm(defaultCV);
}
function resetCV() {
  if (!confirm("هل تريد استعادة البيانات الافتراضية؟ ستُستبدل تعديلاتك الحالية.")) return;
  localStorage.removeItem("myCVArabic");
  setForm(defaultCV);
}
function toBase64Url(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = "";
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function fromBase64Url(value) {
  const base64 = value.replace(/-/g,"+").replace(/_/g,"/");
  const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
function createShareLink() {
  const data = readForm();
  const encoded = toBase64Url(data);
  const link = location.href.split("#")[0] + "#cv=" + encoded;
  document.getElementById("shareLink").value = link;
  document.getElementById("shareModal").hidden = false;
}
async function copyShareLink() {
  const input = document.getElementById("shareLink");
  try {
    await navigator.clipboard.writeText(input.value);
  } catch {
    input.select();
    document.execCommand("copy");
  }
  document.getElementById("copyBtn").textContent = "تم النسخ ✓";
}
function loadSharedCVIfPresent() {
  const match = location.hash.match(/(?:^#|&)cv=([^&]+)/);
  if (!match) return false;
  try {
    const data = fromBase64Url(match[1]);
    setForm({...defaultCV, ...data});
    document.querySelector(".editor").hidden = true;
    document.querySelector(".preview-panel").style.gridColumn = "1 / -1";
    document.querySelector(".preview-panel").style.maxWidth = "850px";
    document.querySelector(".preview-panel").style.margin = "auto";
    document.getElementById("shareBtn").hidden = true;
    document.getElementById("printBtn").textContent = "تحميل السيرة PDF";
    return true;
  } catch {
    alert("تعذر فتح رابط السيرة. قد يكون الرابط غير مكتمل.");
    return false;
  }
}
fields.forEach(key => document.getElementById(key).addEventListener("input", updatePreview));
document.getElementById("saveBtn").addEventListener("click", saveCV);
document.getElementById("resetBtn").addEventListener("click", resetCV);
document.getElementById("shareBtn").addEventListener("click", createShareLink);
document.getElementById("copyBtn").addEventListener("click", copyShareLink);
document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("closeModal").addEventListener("click", () => document.getElementById("shareModal").hidden = true);
document.getElementById("shareModal").addEventListener("click", e => {
  if (e.target.id === "shareModal") e.currentTarget.hidden = true;
});
if (!loadSharedCVIfPresent()) loadCV();
