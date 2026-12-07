// Vamos trabalhar com arrays para simular um banco de dados
// essa array vai armazenar nossos jogos
const nomes = [
    "God of War Ragnarok",
    "Spider-Man 2",
    "EA Sports FC 26",
    "Gran Turismo 7",
    "Hogwarts Legancy",
    "The Last of Us Part I"
]
const precos = [199.90, 249.90, 299.90, 179.90, 149.90, 199.00]
// Inicialmente, nenhum jogo foi adicionado no carrinho
let quantidades = [0,0,0,0,0,0]

// Exemplo:
// nomes[0] -> God of War Ragnarok
// precos[0] -> 199.90
// quantidades[0] -> 0

// =========================================
// 1. ADICIONAR JOGO
//===========================================

//Lembrando que uma função é um bloco de código  que realiza uma tarefa. O parÂmetro "indice" recebe a posição do jogo escolhido
function adicionarJogo(indice){
    // Pega a quantidade atual e soma 1
    // Exemplo se a quantidade era 2, passa a ser 3
    quantidades[indice] = quantidades[indice] + 1
    // chama outra função para a tualizar o HTML
    atualizarTela()
}
//====================================
//2. REMOVER JOGO
//====================================
function removerJogo(indice){
    // o if verifica se a quantidade é maior que zero
    // isso impede que a quantidade fique negativa
    if(quantidades[indice] > 0){
        // Subtrai uma unidade da quantidade atual
        quantidades[indice] = quantidades[indice] - 1
    }
    atualizarTela()
}
//==========================================
//3. CALCULAR SUBTOTAL
//==========================================

// Esta função não recebe parâmetros, pois utiliza os arrays qye já foram declarados
function calcularSubtotal(){
    // Variável que acumula os valores da compra
    let subtotal = 0
    // FOR: estrutura que repete instruções
    // let i = 0 -> começa na posição 0
    // precos.length -> quantidade de elementos dessa array
    // i++ -> aumenta i em uma unidade
    for(let i=0; i < precos.length; i++ ){
        // Multiplica o preço pela quantidade e acumula
        // Exemplo: 199.90 * 2 = 39.80
        subtotal = subtotal + precos[i] * quantidades[i]
    }
    //RETURN: devolve o resultado para quem chamou a função
    return subtotal
}
// ============================================
// 4. CALCULAR DESCONTO
//=============================================
// Recebe o subtotal como parâmetro
// Ex: calcularDesconto(200)

function calcularDesconto(subtotal){
    let percentual = 0
    // DOM: permite que javascript acesse o HTML
    // document -> representa o documento HTML
    // getElementById -> procura um elemento pelo id 
    // value -> captura o valor de um campo

    let pagamento = document.getElementById('pagamento').value

    // trim() -> remove os espaços do início e do final 
    // toUpperCase() -> transforma o texto em maíuscula

    let cupom = document.getElementById('cupom').value.trim().toUpperCase()
    // === compara se os valores e os tipos são iguais
    // Se o pagamento for Pix, adiciona 5% de desconto
    if(pagamento === 'pix' ) {
        percentual = percentual + 0.05
    }
    // Se o cupom estiver correto, adiciona mais 10%
    if(cupom === 'pix') {
        percentual = percentual + 0.10
    }
    // Os descontos são cumulativos : 5% + 10% = 15%
    

}
