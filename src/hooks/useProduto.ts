import {useEffect,useState} from 'react';
import {ApiError,mensagemErro,produtosApi} from '../services/produtos';
import type {Produto} from '../types/produto';
export function useProduto(id:string){
 const [estado,setEstado]=useState<{id:string;produto:Produto|null;carregando:boolean;erro:string;naoEncontrado:boolean}>({id,produto:null,carregando:true,erro:'',naoEncontrado:false});const [tentativa,setTentativa]=useState(0);
 useEffect(()=>{let ativo=true;setEstado({id,produto:null,carregando:true,erro:'',naoEncontrado:false});produtosApi.consultar(id).then(produto=>{if(ativo)setEstado({id,produto,carregando:false,erro:'',naoEncontrado:false});}).catch(e=>{if(ativo)setEstado({id,produto:null,carregando:false,erro:mensagemErro(e),naoEncontrado:e instanceof ApiError&&e.status===404});});return()=>{ativo=false;};},[id,tentativa]);
 return {...(estado.id===id?estado:{produto:null,carregando:true,erro:'',naoEncontrado:false}),tentarNovamente:()=>setTentativa(n=>n+1)};
}
