import {Link,useNavigate} from 'react-router-dom';
import type {Estoque} from '../hooks/useProdutos';
import {FormularioProduto} from '../components/FormularioProduto';
export function CadastroPage({estoque}:{estoque:Estoque}){const navigate=useNavigate();return <><Link to="/" className="voltar">← Voltar aos produtos</Link><div className="cabecalho"><div><span className="sobretitulo">NOVO REGISTRO</span><h1>Cadastrar produto</h1><p>Adicione um novo item ao seu estoque.</p></div></div><FormularioProduto salvar={async dados=>{await estoque.salvar(dados);navigate('/');}}/></>;}
