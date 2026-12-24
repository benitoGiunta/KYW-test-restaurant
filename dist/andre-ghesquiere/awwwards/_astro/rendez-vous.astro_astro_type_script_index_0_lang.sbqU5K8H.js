import{o as a}from"./index.DFYsDXDg.js";a(()=>{const e=document.querySelector("form[data-courriel]");if(!e)return;e.querySelector("button").disabled=!1;const t=n=>{n.preventDefault();const o=new FormData(e),r=`Nom : ${o.get("nom")}
Téléphone : ${o.get("telephone")}

${o.get("objet")}`;location.href=`mailto:${e.dataset.courriel}?subject=${encodeURIComponent("Demande de rendez-vous")}&body=${encodeURIComponent(r)}`};return e.addEventListener("submit",t),()=>e.removeEventListener("submit",t)});
