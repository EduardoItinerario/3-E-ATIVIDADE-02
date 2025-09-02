// Lista de produtos (você pode editar/adicionar quantos quiser)
const produtos = [
  {
    nome: "Vestido Floral Vintage",
    preco: 79.90,
    imagem: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"
  },
  {
    nome: "Jaqueta Jeans Clássica",
    preco: 120.00,
    imagem: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
  },
  {
    nome: "Camisa Xadrez",
    preco: 49.90,
    imagem: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80"
  },
  {
    nome: "Calça de Alfaiataria",
    preco: 89.90,
    imagem: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80"
  }
];

const containerProdutos = document.getElementById("lista-produtos");

function mostrarProdutos() {
  produtos.forEach(produto => {
    const divProduto = document.createElement("div");
    divProduto.classList.add("produto");

    divProduto.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
    `;

    containerProdutos.appendChild(divProduto);
  });
}

mostrarProdutos();
