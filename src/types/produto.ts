export interface Produto {id:string; nome:string; descricao:string; categoria:string; preco:number; quantidade:number; sku:string; dataCadastro:string;}
export type ProdutoDados = Omit<Produto,'id'>;
export type FormularioDados = Omit<ProdutoDados,'preco'|'quantidade'|'dataCadastro'> & {preco:string; quantidade:string};
