# 🍳 Receitas do Chef — Aplicativo Mobile em React Native

Um aplicativo mobile intuitivo de receitas culinárias desenvolvido em **React Native** com **Expo**, que consome dados em tempo real da API pública [TheMealDB](https://www.themealdb.com/api.php). 

---

## 📱 Funcionalidades

### 📋 Requisitos Obrigatórios
- **Lista de Receitas (Tela Inicial):** Exibição de receitas em uma lista de alta performance com `FlatList`.
- **Campo de Pesquisa:** Busca dinâmica por nome da receita.
- **Tela de Detalhes:** Apresentação completa com foto, categoria, nacionalidade/origem, lista de ingredientes com medidas e modo de preparo detalhado.
- **Navegação Fluida:** Transição entre telas via `React Navigation` (Stack).
- **Tratamento de Erros e Carregamento:** Indicadores visuais com `ActivityIndicator` e mensagens amigáveis em caso de falha de conexão.
- **Componentização:** Arquitetura limpa com componentes reutilizáveis (`RecipeCard`, `SearchBar`).

### ⭐ Funcionalidades Extras (Bônus)
- **Minhas Favoritas (3ª Tela):** Sistema para favoritar e desfavoritar receitas em tempo real, visualizando-as em uma aba dedicada.
- **Filtro por Categoria:** Busca rápida por categorias (Seafood, Chicken, Vegetarian, Dessert).
- **Filtro por Nacionalidade/País:** Busca por gastronomias regionais (Italian, Mexican, Japanese, American).

---

## 🛠️ Tecnologias Utilizadas

- **React Native** + **Expo**
- **React Navigation** (Native Stack)
- **JavaScript (ES6+)**
- **TheMealDB API** (Fetch API)
- **Expo Vector Icons** (Ionicons)

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js instalado
- Aplicativo **Expo Go** no celular (iOS/Android) ou suporte a ambiente web.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/SEU-USUARIO/loja-virtual.git](https://github.com/SEU-USUARIO/loja-virtual.git)
   cd loja-virtual
