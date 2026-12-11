import {Link,useNavigate,useParams} from 'react-router-dom';
import type {Estoque} from '../hooks/useProdutos';
import {useProduto} from '../hooks/useProduto';
import {FormularioProduto} from '../components/FormularioProduto';
import {Carregando,Erro,NaoEncontrado} from '../components/Feedback';
export function EdicaoPage({estoque}:{estoque:Estoque}){const {id=''}=useParams();const navigate=useNavigate();const {produto,carregando,erro,naoEncontrado,tentarNovamente}=useProduto(id);return <><Link to="/" className="voltar">← Voltar aos produtos</Link><div className="cabecalho"><div><span className="sobretitulo">MANUTENÇÃO</span><h1>Editar produto</h1><p>Atualize as informações do cadastro.</p></div></div>{carregando?<Carregando/>:naoEncontrado?<NaoEncontrado/>:erro?<Erro mensagem={erro} repetir={tentarNovamente}/>:produto&&<FormularioProduto key={produto.id} produto={produto} salvar={async dados=>{await estoque.salvar(dados,id);navigate('/');}}/>}</>;}
