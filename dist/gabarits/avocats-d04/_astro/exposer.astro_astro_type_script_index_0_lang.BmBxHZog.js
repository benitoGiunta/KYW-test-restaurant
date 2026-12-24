import{o as l}from"./index.n6H5k1p7.js";l(()=>{const e=document.querySelector("[data-rdv]");if(!e)return;const t=new URLSearchParams(location.search),s=e.elements.namedItem("profil"),a=e.elements.namedItem("matiere"),r=e.elements.namedItem("message");s&&t.get("profil")&&(s.value=t.get("profil"));const i=a&&[...a.options].find(o=>o.dataset.id===t.get("matiere"));i&&(i.selected=!0),r&&t.get("question")&&(r.value=`Ma question : ${t.get("question")}

`);const m=o=>{o.preventDefault();const c=[...new FormData(e)].filter(([,n])=>n).map(([n,d])=>`${n} : ${d}`).join(`
`);location.href=`mailto:${e.dataset.email}?subject=${encodeURIComponent("Exposé de dossier")}&body=${encodeURIComponent(c)}`};return e.addEventListener("submit",m),()=>e.removeEventListener("submit",m)});
