# Plataforma de Loja de Roupas

Esta plataforma é uma solução completa para a venda de roupas e acessórios, permitindo que os usuários naveguem, visualizem produtos e gerenciem suas compras. Abaixo estão as informações detalhadas sobre a estrutura, requisitos e funcionalidades do sistema.

## Estrutura do Sistema

A plataforma é composta por:
- **Página Inicial**: Apresenta os produtos em destaque e um slider de imagens.
- **Carrinho**: Permite que os usuários visualizem os itens que adicionaram ao carrinho.
- **Minha Conta**: Área onde os usuários podem gerenciar suas informações.

## Requisitos

- **Navegador Web**: Um navegador moderno como Chrome ou Firefox.

## Como Executar

### Iniciando o Frontend
1. No diretório do projeto, inicie o servidor do frontend:
   ```powershell
   npx http-server -c-1 -p 8000
   ```
   O frontend estará disponível em `http://localhost:8000/index`.

## Acessando o Sistema

### URLs de Acesso:
- **Página Inicial**: `http://localhost:8000/index.html`
- **Carrinho**: `http://localhost:8000/carrinho.html`
- **Minha Conta**: `http://localhost:8000/conta.html`

## Funcionalidades

- **Visualização de Produtos**: Os usuários podem ver uma lista de produtos disponíveis, com imagens, descrições e preços.
- **Adicionar ao Carrinho**: Os usuários podem adicionar produtos ao carrinho e visualizar o total.
- **Slider de Imagens**: Apresenta as últimas tendências de moda.

## Estrutura de Arquivos

```
/css               # Folha de estilos
/js                # Scripts JavaScript
/img               # Imagens dos produtos
/slide             # Imagens do slider
index.html         # Página inicial
carrinho.html      # Página do carrinho
conta.html         # Página da conta
```

## Notas Técnicas
- O sistema utiliza JavaScript para interatividade e manipulação do DOM.
- As imagens dos produtos são armazenadas na pasta `img/`.

## Suporte

Em caso de problemas:
1. Verifique se o servidor frontend está ativo (porta 8000).
2. Limpe o cache do navegador se necessário.
3. Verifique o console do navegador para erros.
4. Para mais informações, consulte a documentação ou entre em contato com o suporte.