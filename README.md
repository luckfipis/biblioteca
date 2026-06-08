# 📚 Catálogo de Livros

Aplicação React + TypeScript para gerenciar um catálogo de livros, integrando com a API REST do [CrudCrud](https://crudcrud.com).

## ✨ Funcionalidades

- **Listar** todos os livros salvos na API
- **Adicionar** novos livros (título, autor, status)
- **Remover** livros do catálogo
- **Atualizar** status do livro entre "Lido" e "Não lido" (PUT)
- Interface com paleta **âmbar** e design editorial

## 🛠 Tecnologias

- React 18 + TypeScript
- Axios para requisições HTTP
- Vite como bundler
- CrudCrud como backend RESTful gratuito

## 🚀 Como rodar

### 1. Obtenha seu endpoint no CrudCrud

Acesse **https://crudcrud.com** e copie o endpoint gerado automaticamente.
Ele tem o formato: `https://crudcrud.com/api/abc123.../livros`

> ⚠️ O endpoint gratuito aceita até 100 requisições e expira em 24h.

### 2. Configure o endpoint no projeto

Edite o arquivo `src/services/bookService.ts` e substitua:

```ts
const API_URL = 'https://crudcrud.com/api/SEU_ENDPOINT_AQUI/livros';
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Rode em desenvolvimento

```bash
npm run dev
```

### 5. Build para produção

```bash
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── BookForm.tsx     # Formulário para adicionar livro
│   ├── BookItem.tsx     # Card de um único livro
│   └── BookList.tsx     # Grade com todos os livros
├── services/
│   └── bookService.ts  # Integração com API (GET, POST, DELETE, PUT)
├── types/
│   └── book.ts         # Interfaces e types TypeScript
├── App.tsx             # Componente raiz + lógica de estado
├── App.css             # Estilos globais (paleta âmbar)
└── main.tsx            # Entry point
```

## 📋 Tipagem TypeScript

```ts
interface Book {
  _id: string;
  title: string;
  author: string;
  status: BookStatus; // 'Lido' | 'Não lido'
}
```

## 🎨 Design

Interface com tema escuro usando paleta âmbar completa, tipografia editorial com **Playfair Display** e **DM Sans**, animações CSS e layout responsivo.
