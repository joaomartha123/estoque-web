# Estoque Fácil

Sistema SPA de gerenciamento de produtos e estoque, desenvolvido para a avaliação final de Desenvolvimento de Interfaces de Usuário para Web.

**Estudante:** joao pedro rebolla martha

## Tecnologias
- React, TypeScript, Vite, React Router, CSS responsivo e Fetch API.
- JSON Server 1.0.0-beta.3 para API REST e armazenamento em `db.json` (IDs string).

## Como executar no VS Code
1. Instale Node.js 20 ou superior (recomendado Node.js 22) e abra esta pasta no VS Code.
2. Abra Terminal > Novo Terminal e execute `npm install`.
3. Opcional: copie `.env.example` para `.env` (`Copy-Item .env.example .env` no PowerShell ou `cp .env.example .env` no Bash). A URL padrão é `http://localhost:3001`.
4. Execute `npm start` para iniciar simultaneamente o frontend e a API. Alternativamente, execute `npm run api` e `npm run dev` em dois terminais separados.
5. Acesse http://localhost:5173 (ou a URL exibida pelo Vite). API: http://localhost:3001/produtos.
6. Para encerrar, use Ctrl+C. Para gerar a versão de produção, execute `npm run build`.

## Funcionalidades
Cadastro com validação de campos, SKU único (comparação sem distinção de maiúsculas), data automática, listagem HTTP, pesquisa por nome e filtro por categoria, detalhes, edição, exclusão com confirmação, indicadores calculados, tratamento de carregamento, sucesso, erros e estados vazios. A tela é adaptada a computadores e dispositivos móveis.

## Arquitetura
- `src/pages`: telas e composição de funcionalidades.
- `src/components`: formulários, indicadores, tabela e feedback reutilizáveis com props tipadas.
- `src/hooks`: `useProdutos` mantém os estados compartilhados e operações; `useProduto` consulta os detalhes por ID.
- `src/services`: requisições HTTP e tratamento de falhas.
- `src/types`: contratos TypeScript; `src/utils`: formatação e normalização.
- `db.json`: coleção produtos persistida pelo JSON Server.

## Rotas
| Rota | Tela |
| --- | --- |
| `/` ou `/produtos` | Listagem e indicadores |
| `/produtos/novo` | Cadastro |
| `/produtos/:id` | Detalhes |
| `/produtos/:id/editar` | Edição |

## API REST
| Método | Endpoint | Operação |
| --- | --- | --- |
| GET | `/produtos` | Listar |
| GET | `/produtos/:id` | Consultar |
| POST | `/produtos` | Cadastrar |
| PATCH | `/produtos/:id` | Editar |
| DELETE | `/produtos/:id` | Excluir |

## Roteiro de testes manuais
- Dados iniciais: 4 produtos, 23 unidades, 2 produtos com estoque baixo.
- Cadastre um produto válido com 2 unidades: os indicadores devem atualizar para 5 produtos, 25 unidades, 3 com estoque baixo.
- Tente cadastrar SKU repetido ou campos inválidos: o formulário deve bloquear.
- Pesquise um nome e filtre por categoria; teste uma busca inexistente.
- Abra os detalhes do novo item e edite a quantidade para 10: o estoque total deve passar a 33 e os produtos com estoque baixo a 2.
- Exclua o novo item após confirmar: os indicadores devem retornar aos valores iniciais. Atualize o navegador para confirmar persistência.
- Acesse `/produtos/id-inexistente` para verificar registro não encontrado. Interrompa a API para testar falha de conexão e tentativa de recuperação.
- Reduza a largura do navegador para verificar a versão móvel.

## Publicação no GitHub
Crie um repositório vazio, público ou com acesso concedido ao professor. Não envie `node_modules` nem `.env`. No terminal desta pasta:

```bash
git init
git add .
git commit -m "Sistema de gerenciamento de estoque"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/estoque-web.git
git push -u origin main
```
Substitua a URL pela URL real de seu repositório. Entregue o link direto no Classroom.
