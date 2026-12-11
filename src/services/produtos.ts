import type {Produto, ProdutoDados} from '../types/produto';
const API=(import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/+$/,'');
export class ApiError extends Error {constructor(message:string, public status:number){super(message);this.name='ApiError';}}
async function request<T>(path:string,options:RequestInit={}):Promise<T>{
 let response:Response;
 try {response=await fetch(`${API}${path}`,{...options,headers:{Accept:'application/json',...(options.body?{'Content-Type':'application/json'}:{})}});} catch {throw new Error('Não foi possível conectar à API. Verifique se o JSON Server está em execução.');}
 if(!response.ok)throw new ApiError(response.status===404?'Produto não encontrado.':`Falha na API (HTTP ${response.status}).`,response.status);
 if(response.status===204||options.method==='DELETE')return undefined as T;
 return await response.json() as T;
}
const caminho=(id:string)=>`/produtos/${encodeURIComponent(id)}`;
export const produtosApi={listar:()=>request<Produto[]>('/produtos'),consultar:(id:string)=>request<Produto>(caminho(id)),cadastrar:(dados:ProdutoDados)=>request<Produto>('/produtos',{method:'POST',body:JSON.stringify(dados)}),editar:(id:string,dados:ProdutoDados)=>request<Produto>(caminho(id),{method:'PATCH',body:JSON.stringify(dados)}),excluir:(id:string)=>request<void>(caminho(id),{method:'DELETE'})};
export const mensagemErro=(e:unknown)=>e instanceof Error?e.message:'Ocorreu um erro inesperado.';
