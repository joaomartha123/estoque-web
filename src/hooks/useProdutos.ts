import {useCallback,useEffect,useState} from 'react';
import {produtosApi,mensagemErro} from '../services/produtos';
import type {Produto,ProdutoDados} from '../types/produto';
export function useProdutos(){
 const [produtos,setProdutos]=useState<Produto[]>([]);const [carregando,setCarregando]=useState(true);const [erro,setErro]=useState('');const [sucesso,setSucesso]=useState('');
 const recarregar=useCallback(async()=>{setCarregando(true);setErro('');try{setProdutos(await produtosApi.listar());}catch(e){setErro(mensagemErro(e));}finally{setCarregando(false);}},[]);
 useEffect(()=>{void recarregar();},[recarregar]);
 async function salvar(dados:ProdutoDados,id?:string){const registros=await produtosApi.listar();if(registros.some(p=>p.id!==id&&p.sku.trim().toUpperCase()===dados.sku.trim().toUpperCase()))throw new Error('Já existe um produto com esse código SKU.');const salvo=id?await produtosApi.editar(id,dados):await produtosApi.cadastrar(dados);setProdutos([...registros.filter(p=>p.id!==salvo.id),salvo]);setErro('');setSucesso(id?'Produto atualizado com sucesso!':'Produto cadastrado com sucesso!');}
 async function excluir(id:string){await produtosApi.excluir(id);setProdutos(atuais=>atuais.filter(p=>p.id!==id));setSucesso('Produto excluído com sucesso!');}
 return {produtos,carregando,erro,sucesso,recarregar,salvar,excluir,limparSucesso:()=>setSucesso('')};
}
export type Estoque=ReturnType<typeof useProdutos>;
