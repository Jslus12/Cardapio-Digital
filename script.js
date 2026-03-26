// Simulação para adicionar itens ao pedido
//selecciona todos os botoões que possuem a classe "categoria"
const botoesAdicionar = document.querySelectorAll('.Adicionar');
//seleciona a lista onde os itens do pedido serão exibidos
const listaPedido = document.getElementById('lista-pedido');
//seleciona o elemento que exibirá o valor total do pedido
const totalElemento = document.getElementById('total');
//cria variável que armazena o valor total dos pedidos
let total = 0;

//percorre todos os botões com class "Adicionar" e adiciona um evento de clique em cada um deles
botoesAdicionar.forEach((botao) => {
        //Obtém o elemento pai do botão (card do produto)
    botao.addEventListener("click", () => {
        const produto = botao.parentElement;
        //Obtém o nome do produto a partir do texto dentro da tag <h3>
        const nome = produto.querySelector("h3").textContent;
        //obtem o preco do produto, removendo o texto 'r$'
        const preco = parseFloat(
            produto.querySelector('.preco')
                .textContent
                .replace("R$", "")
                .replace(",", ".")
        );
        //Cria um item de lista <li> para adicionar produto ao pedido
        const itemPedido = document.createElement('li');
        itemPedido.textContent = `${nome} - R$ ${preco.toFixed(2)}`;
        //Adiciona o item criado à lista de pedido
        listaPedido.appendChild(itemPedido);
        //Atualiza o total da compra, somando o preço do novo item
        total += preco;
        //atualiza o texto do elemento que exibe o total do pedido
        totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
    });
});

const botaoFinalizarPedido = document.getElementById("Finalizar-pedido");

botaoFinalizarPedido.addEventListener("click", () => {
    alert("Pedido Finalizado " + totalElemento.textContent);
    listaPedido.innerHTML = "";
    total = 0;
    totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
});