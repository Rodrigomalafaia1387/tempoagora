async function buscarTempo() {
    const nomeCidade = document.getElementById("cidade").value;
    const chave = `b0f648f0c84434085a83b9889df1ed68`;
    const url = 
    `https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${chave}&units=metric&lang=pt_br`;
    const resposta = await fetch(url);
    try {        if (!resposta.ok) {
            throw new Error("Erro na requisição");
    const dados = await resposta.json();

    if (dados.cod === 200) {
        document.getElementById("resultado").innerHTML = 
        "Município:" + dados.name + "<br>" +
        "Temperatura:" + dados.main.temp + "°C<br>" +
       "Céu:" + dados.weather[0].description;
    } else {
        document.getElementById("resultado").innerHTML = "Cidade não encontrada, Vagabundo!";
    }
}catch (error) {
    console.error("Erro ao buscar dados do tempo:", error);
    document.getElementById("resultado").innerHTML = "problema ao buscar dados do tempo, tente novamente mais tarde.";
}