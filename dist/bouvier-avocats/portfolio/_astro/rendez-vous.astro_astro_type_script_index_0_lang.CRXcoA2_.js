import{o as a}from"./index.DCiNFtUj.js";a(()=>{const e=document.querySelector("[data-rdv]");if(!e)return;const n=e.querySelector("button");n.disabled=!1;const o=r=>{r.preventDefault();const t=new FormData(e),s=`Nom : ${t.get("nom")}
Téléphone : ${t.get("telephone")}

${t.get("objet")}`;e.querySelector("[data-etat]").textContent=`Votre messagerie s’ouvre avec le message prêt : il ne part que lorsque vous l’envoyez. Si rien ne s’ouvre, appelez le ${e.dataset.tel}.`,location.href=`${e.getAttribute("action")}?subject=${encodeURIComponent("Demande de rendez-vous")}&body=${encodeURIComponent(s)}`};return e.addEventListener("submit",o),()=>e.removeEventListener("submit",o)});
