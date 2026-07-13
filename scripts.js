class Parquimetro {

    calcular(valor){

        if(valor < 1){
            return {
                mensagem: "Valor insuficiente."
            };
        }

        let tempo = 0;
        let preco = 0;

        if(valor >= 3){
            tempo = 120;
            preco = 3;
        }else if(valor >= 1.75){
            tempo = 60;
            preco = 1.75;
        }else{
            tempo = 30;
            preco = 1;
        }

        let troco = valor - preco;

        return{
            tempo: tempo,
            troco: troco.toFixed(2)
        };
    }

}

const parquimetro = new Parquimetro();

document.getElementById("calcular").addEventListener("click", () => {

    const valor = parseFloat(document.getElementById("valor").value);

    const resultado = document.getElementById("resultado");

    if(isNaN(valor)){
        resultado.innerHTML = "Informe um valor válido.";
        return;
    }

    const resposta = parquimetro.calcular(valor);

    if(resposta.mensagem){
        resultado.innerHTML = resposta.mensagem;
    }else{
        resultado.innerHTML = `
            Tempo: ${resposta.tempo} minutos <br>
            Troco: R$ ${resposta.troco}
        `;
    }

});