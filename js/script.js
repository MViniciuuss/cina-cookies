const produtos = [
  {
    id: 1,
    nome: "Ferrero com Nutella",
    categoria: "Cookies especiais",
    descricao: "Cookie de chocolate com recheio de Nutella, pedaços de avelã e Ferrero Rocher.",
    preco: 18.00,
    imagem: "img/FERRERO-removebg-preview.png",
    selo: "Mais pedido"
  },
  {
    id: 2,
    nome: "Cookie Kinder Bueno",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha tradicional com gotas de chocolate branco e ao leite, com recheio cremoso de Kinder Bueno.",
    preco: 16.00,
    imagem: "img/KINDER-removebg-preview.png",
    selo: "Queridinho"
  },
  {
    id: 3,
    nome: "Cookie Red Velvet",
    categoria: "Cookies especiais",
    descricao: "Cookie com massa red velvet recheado com brigadeiro de leite Ninho e Nutella.",
    preco: 15.00,
    imagem: "img/RED_VELVET-removebg-preview.png",
    selo: "Especial"
  },
  {
    id: 4,
    nome: "Cookie Laka Oreo",
    categoria: "Cookies especiais",
    descricao: "Cookie de chocolate com pedaços de Oreo e recheio de Laka com Oreo.",
    preco: 14.00,
    imagem: "img/LAKA_OREO-removebg-preview.png"
  },
  {
    id: 5,
    nome: "M&M's com Nutella",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha tradicional com gotas de chocolate ao leite e M&M's, recheado com Nutella.",
    preco: 15.00,
    imagem: "img/MM-removebg-preview.png"
  },
  {
    id: 6,
    nome: "Cookie Ouro Branco",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha tradicional com gotas de chocolate preto e cobertura inspirada em Ouro Branco.",
    preco: 14.00,
    imagem: "img/OURO_BRANCO-removebg-preview.png"
  },
  {
    id: 7,
    nome: "Cookie Smown",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha tradicional recheado com marshmallow e chocolate meio amargo.",
    preco: 14.00,
    imagem: "img/SMOWN-removebg-preview.png"
  },
  {
    id: 8,
    nome: "Cookie Twix",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha tradicional recheado com brigadeiro, caramelo salgado e biscoito amanteigado.",
    preco: 14.00,
    imagem: "img/TWIX-removebg-preview.png"
  },
  {
    id: 9,
    nome: "Cookie Ovomaltine",
    categoria: "Cookies especiais",
    descricao: "Cookie tradicional de baunilha com recheio cremoso de Ovomaltine.",
    preco: 15.00,
    imagem: "img/OVOMALTINE-removebg-preview.png"
  },
  {
    id: 10,
    nome: "Alpino Black",
    categoria: "Cookies especiais",
    descricao: "Cookie de chocolate recheado com chocolate branco e Alpino.",
    preco: 15.00,
    imagem: "img/ALPINO_BLACK-removebg-preview.png"
  },
  {
    id: 11,
    nome: "Cookie Bicho de Pé",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha tradicional com gotas de chocolate branco e recheio cremoso de Nesquik.",
    preco: 15.00,
    imagem: "img/BICHO_DE_PE-removebg-preview.png"
  },
  {
    id: 12,
    nome: "Raffaello Coconut",
    categoria: "Cookies especiais",
    descricao: "Cookie de baunilha com flocos de coco, recheado com cocada cremosa e Raffaello.",
    preco: 18.00,
    imagem: "img/RAFAELLO-removebg-preview.png"
  },
  {
    id: 13,
    nome: "Kinder ao leite com Nutella",
    categoria: "Linha Mini Box",
    descricao: "Massa de baunilha tradicional, recheada com Kinder ao leite e Nutella.",
    preco: 15.00,
    imagem: "img/MINI_BOX-removebg-preview.png"
  },
  {
    id: 14,
    nome: "Nutella com gotas de chocolate",
    categoria: "Linha Mini Box",
    descricao: "Massa de baunilha tradicional com gotas de chocolate, recheada com Nutella.",
    preco: 14.00,
    imagem: "img/MINI_BOX1-removebg-preview.png"
  },
  {
    id: 15,
    nome: "Smown com pedaços de chocolate",
    categoria: "Linha Mini Box",
    descricao: "Massa tradicional de baunilha com pedaços de chocolate ao leite, recheada com marshmallow.",
    preco: 14.00,
    imagem: "img/MINI_BOX2-removebg-preview.png"
  },
  {
    id: 16,
    nome: "Tortinha Brigadeiro Clássico",
    categoria: "Tortinhas de brigadeiro",
    descricao: "Massa de cacau com brigadeiro tradicional e granulado.",
    preco: 14.00,
    imagem: "img/Tortinha_cookie-removebg-preview.png"
  },
  {
    id: 17,
    nome: "Tortinha Cappuccino",
    categoria: "Tortinhas de brigadeiro",
    descricao: "Massa de baunilha com brigadeiro de cappuccino e cacau em pó polvilhado.",
    preco: 14.00,
    imagem: "img/Tortinha_cookie1-removebg-preview.png"
  },
  {
    id: 18,
    nome: "Tortinha Paçoquinha",
    categoria: "Tortinhas de brigadeiro",
    descricao: "Massa de baunilha com brigadeiro de paçoquinha.",
    preco: 14.00,
    imagem: "img/Tortinha_cookie2-removebg-preview.png"
  },
  {
    id: 19,
    nome: "Tortinha Leite Ninho",
    categoria: "Tortinhas de brigadeiro",
    descricao: "Massa de baunilha com brigadeiro de leite Ninho.",
    preco: 14.00,
    imagem: "img/Tortinha_cookie3-removebg-preview.png"
  },
  {
    id: 20,
    nome: "Caixa com 3 Cookies",
    categoria: "Combos e caixas",
    descricao: "Caixa com 3 unidades. Promoção válida para sabores selecionados do cardápio.",
    preco: 39.00,
    imagem: "img/caixa-3-cookies.png",
    selo: "Boa escolha"
  },
  {
    id: 21,
    nome: "Caixa linha Ferrero",
    categoria: "Combos e caixas",
    descricao: "Caixa com 2 unidades da linha Ferrero: Ferrero e Raffaello.",
    preco: 34.00,
    imagem: "img/caixa-ferrero.png"
  },
  {
    id: 22,
    nome: "Caixa Mini Box/Tortinhas com 2",
    categoria: "Combos e caixas",
    descricao: "Caixa com 2 unidades da linha Mini Box ou Tortinhas. Qualquer sabor.",
    preco: 24.00,
    imagem: "img/caixa-mini-2.png"
  },
  {
    id: 23,
    nome: "Caixa Mini Box/Tortinhas com 3",
    categoria: "Combos e caixas",
    descricao: "Caixa com 3 unidades da linha Mini Box ou Tortinhas. Qualquer sabor.",
    preco: 35.00,
    imagem: "img/caixa-mini-3.png"
  }
];

let carrinho = [];

const listaProdutos = document.getElementById("listaProdutos");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
let categoriaAtual = "Todos";

const carrinhoElement = document.getElementById("carrinho");
const overlay = document.getElementById("overlay");
const abrirCarrinho = document.getElementById("abrirCarrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");
const itensCarrinho = document.getElementById("itensCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const finalizarPedido = document.getElementById("finalizarPedido");

const nomeCliente = document.getElementById("nomeCliente");
const formaRecebimento = document.getElementById("formaRecebimento");
const enderecoCliente = document.getElementById("enderecoCliente");

const formaPagamento = document.getElementById("formaPagamento");
const mensagemPagamento = document.getElementById("mensagemPagamento");
const campoTroco = document.getElementById("campoTroco");
const trocoCliente = document.getElementById("trocoCliente");

const observacaoPedido = document.getElementById("observacaoPedido");
const campoObservacaoCaixa = document.getElementById("campoObservacaoCaixa");
const observacaoGeralPedido = document.getElementById("observacaoGeralPedido");

const pedidoPresente = document.getElementById("pedidoPresente");
const campoPresente = document.getElementById("campoPresente");
const nomePresente = document.getElementById("nomePresente");
const mensagemPresente = document.getElementById("mensagemPresente");
const dataPresente = document.getElementById("dataPresente");
const observacaoPresente = document.getElementById("observacaoPresente");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function mostrarProdutos(categoriaSelecionada = "Todos") {
  listaProdutos.innerHTML = "";

  let produtosFiltrados = produtos;

  if (categoriaSelecionada !== "Todos") {
    produtosFiltrados = produtos.filter((produto) => produto.categoria === categoriaSelecionada);
  }

  const categorias = [...new Set(produtosFiltrados.map((produto) => produto.categoria))];

  categorias.forEach((categoria) => {
    const produtosDaCategoria = produtosFiltrados.filter((produto) => produto.categoria === categoria);

    const categoriaBloco = document.createElement("div");
    categoriaBloco.classList.add("categoria-bloco");

    categoriaBloco.innerHTML = `
      <div class="categoria-header">
        <h3>${categoria}</h3>
        <span>${produtosDaCategoria.length} opções</span>
      </div>
    `;

    const grid = document.createElement("div");
    grid.classList.add("produtos-grid");

    produtosDaCategoria.forEach((produto) => {
      const card = document.createElement("div");
      card.classList.add("produto-card");

      const seloProduto = produto.selo
        ? `<span class="selo-produto">${produto.selo}</span>`
        : "";

      card.innerHTML = `
        <div class="produto-img-area">
          ${seloProduto}
          <img src="${produto.imagem}" alt="${produto.nome}">
        </div>

        <div class="produto-info">
          <span class="produto-categoria">${produto.categoria}</span>

          <h3>${produto.nome}</h3>

          <p>${produto.descricao}</p>

          <div class="produto-preco">
            ${formatarMoeda(produto.preco)}
          </div>

          <button onclick="adicionarAoCarrinho(${produto.id})">
            Adicionar ao carrinho
          </button>
        </div>
      `;

      grid.appendChild(card);
    });

    categoriaBloco.appendChild(grid);
    listaProdutos.appendChild(categoriaBloco);
  });
}

function adicionarAoCarrinho(id) {
  const produto = produtos.find((item) => item.id === id);
  const produtoNoCarrinho = carrinho.find((item) => item.id === id);

  if (produtoNoCarrinho) {
    produtoNoCarrinho.quantidade++;
  } else {
    carrinho.push({
      ...produto,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  abrirMenuCarrinho();
}

function aumentarQuantidade(id) {
  const produtoNoCarrinho = carrinho.find((item) => item.id === id);

  if (produtoNoCarrinho) {
    produtoNoCarrinho.quantidade++;
  }

  atualizarCarrinho();
}

function diminuirQuantidade(id) {
  const produtoNoCarrinho = carrinho.find((item) => item.id === id);

  if (!produtoNoCarrinho) {
    return;
  }

  if (produtoNoCarrinho.quantidade > 1) {
    produtoNoCarrinho.quantidade--;
  } else {
    removerDoCarrinho(id);
    return;
  }

  atualizarCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter((item) => item.id !== id);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  itensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = `
      <p class="carrinho-vazio">Seu carrinho está vazio.</p>
    `;
  }

  carrinho.forEach((item) => {
    const itemCarrinho = document.createElement("div");
    itemCarrinho.classList.add("item-carrinho");

    itemCarrinho.innerHTML = `
      <div class="item-carrinho-topo">
        <div>
          <h4>${item.nome}</h4>
          <p>${formatarMoeda(item.preco)} cada</p>
        </div>

        <strong>${formatarMoeda(item.preco * item.quantidade)}</strong>
      </div>

      <div class="item-acoes">
        <div class="quantidade-controle">
          <button onclick="diminuirQuantidade(${item.id})">-</button>
          <span>${item.quantidade}</span>
          <button onclick="aumentarQuantidade(${item.id})">+</button>
        </div>

        <button class="btn-remover" onclick="removerDoCarrinho(${item.id})">
          Remover
        </button>
      </div>
    `;

    itensCarrinho.appendChild(itemCarrinho);
  });

  const total = carrinho.reduce((soma, item) => {
    return soma + item.preco * item.quantidade;
  }, 0);

  const quantidadeTotal = carrinho.reduce((soma, item) => {
    return soma + item.quantidade;
  }, 0);

  totalCarrinho.textContent = formatarMoeda(total);
  contadorCarrinho.textContent = quantidadeTotal;

  const temCaixaNoCarrinho = carrinho.some((item) => item.categoria === "Combos e caixas");

  if (temCaixaNoCarrinho) {
    campoObservacaoCaixa.classList.add("ativo");
  } else {
    campoObservacaoCaixa.classList.remove("ativo");
    observacaoPedido.value = "";
  }
}

function abrirMenuCarrinho() {
  carrinhoElement.classList.add("ativo");
  overlay.classList.add("ativo");
}

function fecharMenuCarrinho() {
  carrinhoElement.classList.remove("ativo");
  overlay.classList.remove("ativo");
}

function atualizarFormaPagamento() {
  const pagamento = formaPagamento.value;

  campoTroco.classList.remove("ativo");
  trocoCliente.value = "";

  if (pagamento === "Pix") {
    mensagemPagamento.textContent = "Chave Pix será enviada após a confirmação do pedido.";
  }

  if (pagamento === "Cartão de crédito") {
    mensagemPagamento.textContent = "Pagamento por link ou na entrega/retirada, conforme combinado pelo WhatsApp.";
  }

  if (pagamento === "Cartão de débito") {
    mensagemPagamento.textContent = "Pagamento por link ou na entrega/retirada, conforme combinado pelo WhatsApp.";
  }

  if (pagamento === "Dinheiro") {
    mensagemPagamento.textContent = "Informe abaixo se precisa de troco.";
    campoTroco.classList.add("ativo");
  }

  if (pagamento === "Mercado Pago") {
    mensagemPagamento.textContent = "Pagamento combinado pelo WhatsApp via Mercado Pago.";
  }
}

function atualizarCampoPresente() {
  const presente = pedidoPresente.value;

  if (presente === "Sim") {
    campoPresente.classList.add("ativo");
  } else {
    campoPresente.classList.remove("ativo");
    nomePresente.value = "";
    mensagemPresente.value = "";
    dataPresente.value = "";
    observacaoPresente.value = "";
  }
}

function finalizarPeloWhatsApp() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  const numeroWhatsApp = "5515996058095";

  const nome = nomeCliente.value.trim();
  const recebimento = formaRecebimento.value;
  const endereco = enderecoCliente.value.trim();
  const pagamento = formaPagamento.value;
  const troco = trocoCliente.value.trim();
  const observacao = observacaoPedido.value.trim();
  const observacaoGeral = observacaoGeralPedido.value.trim();

  const presente = pedidoPresente.value;
  const nomeDoPresente = nomePresente.value.trim();
  const mensagemDoPresente = mensagemPresente.value.trim();
  const dataDoPresente = dataPresente.value.trim();
  const observacaoDoPresente = observacaoPresente.value.trim();

  let mensagem = "Olá! Gostaria de fazer um pedido na Cina Cookies:\n\n";

  if (nome) {
    mensagem += `Nome: ${nome}\n`;
  }

  mensagem += `Forma de recebimento: ${recebimento}\n`;
  mensagem += `Forma de pagamento: ${pagamento}\n`;

  if (pagamento === "Dinheiro" && troco) {
    mensagem += `Troco para: ${troco}\n`;
  }

  if (recebimento === "Entrega" && endereco) {
    mensagem += `Endereço: ${endereco}\n`;
  }

  mensagem += "\nItens do pedido:\n";

  carrinho.forEach((item) => {
    mensagem += `- ${item.quantidade}x ${item.nome} - ${formatarMoeda(item.preco * item.quantidade)}\n`;
  });

  const total = carrinho.reduce((soma, item) => {
    return soma + item.preco * item.quantidade;
  }, 0);

  mensagem += `\nTotal: ${formatarMoeda(total)}\n`;

  if (observacao) {
    mensagem += `\nSabores da caixa:\n${observacao}\n`;
  }

  if (observacaoGeral) {
    mensagem += `\nObservação geral do pedido:\n${observacaoGeral}\n`;
  }

  if (presente === "Sim") {
    mensagem += "\nInformações do presente:\n";
    mensagem += "É para presente: Sim\n";

    if (nomeDoPresente) {
      mensagem += `Nome de quem vai receber: ${nomeDoPresente}\n`;
    }

    if (mensagemDoPresente) {
      mensagem += `Mensagem para acompanhar: ${mensagemDoPresente}\n`;
    }

    if (dataDoPresente) {
      mensagem += `Data desejada: ${dataDoPresente}\n`;
    }

    if (observacaoDoPresente) {
      mensagem += `Observação do presente: ${observacaoDoPresente}\n`;
    }
  }

  mensagem += "\nAguardo a confirmação do pedido. Com carinho, Cina Cookies ♡";

  const mensagemFormatada = encodeURIComponent(mensagem);
  const link = `https://wa.me/${numeroWhatsApp}?text=${mensagemFormatada}`;

  window.open(link, "_blank");
}

abrirCarrinho.addEventListener("click", abrirMenuCarrinho);
fecharCarrinho.addEventListener("click", fecharMenuCarrinho);
overlay.addEventListener("click", fecharMenuCarrinho);
finalizarPedido.addEventListener("click", finalizarPeloWhatsApp);
formaPagamento.addEventListener("change", atualizarFormaPagamento);
pedidoPresente.addEventListener("change", atualizarCampoPresente);

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));

    botao.classList.add("ativo");

    categoriaAtual = botao.dataset.categoria;

    mostrarProdutos(categoriaAtual);
  });
});

mostrarProdutos();
atualizarCarrinho();
atualizarFormaPagamento();
atualizarCampoPresente();