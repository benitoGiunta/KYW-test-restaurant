import{o as s}from"./index.DrFAyL5L.js";s(()=>{const e=document.querySelector("[data-rdv]");if(!e)return;const n=e.querySelector('button[type="submit"]');n.disabled=!1;const o=r=>{r.preventDefault();const t=new FormData(e),a=`Nom : ${t.get("nom")}
Téléphone : ${t.get("telephone")}
Matière : ${t.get("matiere")}

${t.get("objet")}`;location.href=`mailto:${t.get("destinataire")}?subject=${encodeURIComponent("Demande de rendez-vous")}&body=${encodeURIComponent(a)}`};return e.addEventListener("submit",o),()=>e.removeEventListener("submit",o)});
