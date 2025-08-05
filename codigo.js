class Parquimetro{

    constructor(){
        this.tabela = [
            { valor: 3.00, tempo: "120 minutos" },
            { valor: 1.75, tempo: "60 minutos" },
            { valor: 1.00, tempo: "30 minutos" }
        ];
    }

processarPagamento(){
    const valor = parseFloat(document.getElementById("Valor").value);
    const resultado = document.getElementById("Resultado");

    if(valor < 0){
        resultado.textContent = "Insira um valor válido"
        return;
    }
    if(valor < 1.00){
        resultado.textContent = "Valor insuficiente. Valor minimo de R$ 1,00"
        return;
    }
    for(let i = 0; i < this.tabela.length;i++){
        const item = this.tabela[i];

        if(valor >= item.valor){
            const sobra = valor - item.valor;


            resultado.textContent = `Tempo Concedido: ${item.tempo} | Troco: R$ ${sobra.toFixed(2)}`;
            return;
        }
    }
}
}
const parquimetro = new Parquimetro();
         
      


