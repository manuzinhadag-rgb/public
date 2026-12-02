const botao = document.getElementById("sortear");




const numero = document.getElementById("numero");




botao.addEventListener("click", async () => {
    // O fetch() serve para buscar informações de uma API.
    //"/numero" É o endereço da API.




    const resposta = await fetch("/numero");




    //Espere até chegar a resposta.
    const dados = await resposta.json();




    numero.innerHTML = dados.numero;
});




