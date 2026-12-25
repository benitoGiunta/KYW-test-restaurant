import{a}from"./index.CIW5l1Ed.js";a(()=>{const e=document.querySelector("form[data-courriel]");if(!e)return;e.querySelector("button").disabled=!1;const o=n=>{n.preventDefault();const t=new FormData(e),r=`${t.get("message")}

${t.get("nom")}
${t.get("tel")||""}`;location.href=`mailto:${e.dataset.courriel}?subject=${encodeURIComponent("Demande de rendez-vous")}&body=${encodeURIComponent(r)}`};return e.addEventListener("submit",o),()=>e.removeEventListener("submit",o)});
