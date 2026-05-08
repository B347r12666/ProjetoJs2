function trocar(cor){
    document.body.style.background=cor;
}

// Array de Objetos(banco de dados)

const produtos=[
    {nome:"Teclado gamer",preco:200,emPromocao:true},
    {nome:"Mouse gamer",preco:150,emPromocao:false},
    {nome:"Monitor gamer",preco:200,emPromocao:true},
    {nome:"Pad Mouse",preco:50,emPromocao:false},
];
    
//map- transforma o array de objetos em um unico array no html
const container = document.getElementById("lista-produtos");
const mostrarTotal = document.getElementById("resultado-total");

function cardProdutos(lista){
    mostrarTotal.innerText="";
    const htmlProdutos = lista.map(item => `
        <div class="card">
        <h3>${item.nome}</h3>
        <p>Preço: R$ ${item.preco}</p>
        ${item.emPromcao ? "<span class='tag'>Promoção</span>":""}
        </div>
        `).join('');
        container.innerHTML = htmlProdutos;
}

//filter: cria uma nova lista apenas com o que selecionou

function filtrarPromocoes(){
    const promocionais=produtos.filter(item => item.emPromocao)
    cardProdutos(promocionais)
}

function calcularTotal(){
    const total=produtos.reduce((acumulador,item)=>{
        return acumulador + item.preco;
    },0)

    mostrarTotal.innerText = `Valor é de R$ ${total}`
}