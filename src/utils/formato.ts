export const moeda=(valor:number)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(valor);
export function dataLocal(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export const formatarData=(data:string)=>data.split('-').reverse().join('/');
export const normalizar=(texto:string)=>texto.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
