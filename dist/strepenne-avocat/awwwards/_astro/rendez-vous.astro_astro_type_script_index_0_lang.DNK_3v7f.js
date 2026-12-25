import{o as a}from"./index.DqSuHfxr.js";a(()=>{const e=document.querySelector(".formulaire");if(!e)return;const n=e.querySelector("button");n.disabled=!1;const o=r=>{r.preventDefault();const t=new FormData(e),s=`${t.get("objet")}

${t.get("nom")}${t.get("telephone")?`
${t.get("telephone")}`:""}`;location.href=`mailto:${e.dataset.email}?subject=${encodeURIComponent("Demande de rendez-vous")}&body=${encodeURIComponent(s)}`};return e.addEventListener("submit",o),()=>e.removeEventListener("submit",o)});
