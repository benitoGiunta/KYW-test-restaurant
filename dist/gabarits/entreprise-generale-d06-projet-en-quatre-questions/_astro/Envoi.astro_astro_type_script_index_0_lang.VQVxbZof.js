import{o as i}from"./index.DIUKYz2r.js";import{b as m}from"./fiche.DY26ky0V.js";i(()=>{const e=document.querySelector("[data-envoi-form]");if(!e)return;const o=n=>{n.preventDefault();const r=[...new FormData(e)].filter(([,t])=>typeof t=="string"&&t).map(([t,a])=>`${t} : ${a}`).join(`
`);e.querySelector("[data-envoi-etat]").textContent="Votre messagerie s’ouvre avec la fiche. Envoyez l’e-mail pour transmettre la demande.",location.href=`mailto:${e.dataset.email}?subject=${encodeURIComponent("Demande de devis")}&body=${encodeURIComponent(`${m()}

${r}`)}`};return e.addEventListener("submit",o),()=>e.removeEventListener("submit",o)});
