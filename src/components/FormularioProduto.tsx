import {useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {Link} from 'react-router-dom';
import type {FormularioDados,Produto,ProdutoDados} from '../types/produto';
import {dataLocal,formatarData} from '../utils/formato';
import {mensagemErro} from '../services/produtos';
import {Erro} from './Feedback';
const inicial=(p?:Produto):FormularioDados=>({nome:p?.nome??'',descricao:p?.descricao??'',categoria:p?.categoria??'',preco:p?String(p.preco):'',quantidade:p?String(p.quantidade):'',sku:p?.sku??''});
export function FormularioProduto({produto,salvar}:{produto?:Produto;salvar:(dados:ProdutoDados)=>Promise<void>}){
 const [dados,setDados]=useState(()=>inicial(produto));const [erros,setErros]=useState<Partial<Record<keyof FormularioDados,string>>>({});const [erro,setErro]=useState('');const [enviando,setEnviando]=useState(false);const lock=useRef(false);
 function alterar(campo:keyof FormularioDados,valor:string){setDados(d=>({...d,[campo]:valor}));setErros(e=>({...e,[campo]:undefined}));setErro('');}
 async function enviar(e:FormEvent<HTMLFormElement>){e.preventDefault();if(lock.current)return;const validacao:typeof erros={};const preco=Number(dados.preco),quantidade=Number(dados.quantidade);
 if(dados.nome.trim().length<3)validacao.nome='Informe um nome com pelo menos 3 caracteres.';
 if(dados.descricao.trim().length<10)validacao.descricao='Informe uma descrição com pelo menos 10 caracteres.';
 if(!dados.categoria.trim())validacao.categoria='Informe a categoria.';
 if(!dados.preco.trim()||!Number.isFinite(preco)||preco<=0)validacao.preco='Informe um preço maior que zero.';
 if(!dados.quantidade.trim()||!Number.isInteger(quantidade)||quantidade<0)validacao.quantidade='Informe uma quantidade inteira maior ou igual a zero.';
 if(!dados.sku.trim())validacao.sku='Informe o código SKU.';
 setErros(validacao);if(Object.keys(validacao).length)return;
 lock.current=true;setEnviando(true);setErro('');try{await salvar({nome:dados.nome.trim(),descricao:dados.descricao.trim(),categoria:dados.categoria.trim(),sku:dados.sku.trim().toUpperCase(),preco,quantidade,dataCadastro:produto?.dataCadastro??dataLocal()});}catch(e){setErro(mensagemErro(e));}finally{lock.current=false;setEnviando(false);}}
 const campos:{campo:keyof FormularioDados;titulo:string;placeholder:string;tipo?:string}[]=[{campo:'nome',titulo:'Nome do produto',placeholder:'Ex.: Teclado Mecânico'},{campo:'sku',titulo:'Código SKU',placeholder:'Ex.: TEC-001'},{campo:'categoria',titulo:'Categoria',placeholder:'Ex.: Periféricos'},{campo:'preco',titulo:'Preço (R$)',placeholder:'0,00',tipo:'number'},{campo:'quantidade',titulo:'Quantidade em estoque',placeholder:'0',tipo:'number'}];
 return <form className="painel formulario" onSubmit={enviar} noValidate><div className="painel-titulo"><h2>Informações do produto</h2><p>Preencha todos os campos obrigatórios.</p></div>{erro&&<Erro mensagem={erro}/>}<fieldset disabled={enviando}><div className="campos">{campos.map(({campo,titulo,placeholder,tipo})=><div className="campo" key={campo}><label htmlFor={campo}>{titulo} *</label><input id={campo} type={tipo??'text'} placeholder={placeholder} value={dados[campo]} onChange={e=>alterar(campo,e.target.value)} step={campo==='preco'?'any':campo==='quantidade'?'1':undefined} min={campo==='preco'?'0.01':campo==='quantidade'?'0':undefined} required aria-invalid={!!erros[campo]} aria-describedby={erros[campo]?`${campo}-erro`:undefined}/>{erros[campo]&&<small className="campo-erro" id={`${campo}-erro`}>{erros[campo]}</small>}</div>)}<div className="campo"><label htmlFor="data">Data de cadastro</label><input id="data" value={formatarData(produto?.dataCadastro??dataLocal())} readOnly/></div><div className="campo largura-total"><label htmlFor="descricao">Descrição *</label><textarea id="descricao" rows={5} value={dados.descricao} onChange={e=>alterar('descricao',e.target.value)} placeholder="Descreva as características do produto" required aria-invalid={!!erros.descricao} aria-describedby={erros.descricao?'descricao-erro':undefined}/>{erros.descricao&&<small id="descricao-erro" className="campo-erro">{erros.descricao}</small>}</div></div><div className="rodape-form"><Link className="btn secundario" to="/">Cancelar</Link><button className="btn primario" type="submit" disabled={enviando}>{enviando?'Salvando...':produto?'Salvar alterações':'Cadastrar produto'}</button></div></fieldset>{enviando&&<p role="status">Enviando dados à API...</p>}</form>;
}
