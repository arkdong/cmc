function setLang(lang){
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  window.location.href = url.toString();
}

function getLang(){
  const url = new URL(window.location.href);
  return url.searchParams.get("lang") || "en";
}

const copy = {
  en: {
    home: "Home",
    about: "About us",
    programs: "Programs",
    presentation: "Presentation Application",
    experts: "Experts",
    registration: "Registration",
    exhibitor: "Exhibitor",
    travel: "Travel",
    hotel: "Hotel",
    contact: "Contact",
    past: "Past Forums",
    title: "Conference / Forum Title (Your Brand)",
    subtitle: "One-line description of theme and focus (replace with your copy).",
    date: "September 19–20, 2026",
    city: "Amsterdam, The Netherlands",
    locationTitle: "Location",
    locationValue: "Venue name here",
    addressTitle: "Address",
    addressValue: "Street, Postal Code, City",
    hosting: "Hosting organizations",
    organizers: "Organizers",
    supporters: "Supporters",
    accredited: "Accreditation / Notes"
  },
  zh: {
    home: "首页",
    about: "关于我们",
    programs: "论坛安排",
    presentation: "报告申请",
    experts: "专家介绍",
    registration: "报名信息",
    exhibitor: "参展信息",
    travel: "旅游",
    hotel: "酒店",
    contact: "联系我们",
    past: "回看",
    title: "会议 / 论坛标题（你的品牌）",
    subtitle: "一句话主题简介（替换成你的文案）。",
    date: "2026年9月19–20日",
    city: "荷兰·阿姆斯特丹",
    locationTitle: "地点",
    locationValue: "场地名称",
    addressTitle: "地址",
    addressValue: "街道、邮编、城市",
    hosting: "主办单位",
    organizers: "承办单位",
    supporters: "支持单位",
    accredited: "认证 / 备注"
  }
};

function applyI18n(){
  const lang = getLang();
  const t = copy[lang] || copy.en;

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll("[data-href]").forEach(a=>{
    const base = a.getAttribute("data-href");
    const url = new URL(base, window.location.origin);
    url.searchParams.set("lang", lang);
    a.setAttribute("href", url.pathname + url.search);
  });

  document.getElementById("btn-en")?.classList.toggle("active", lang === "en");
  document.getElementById("btn-zh")?.classList.toggle("active", lang === "zh");
}

document.addEventListener("DOMContentLoaded", applyI18n);
