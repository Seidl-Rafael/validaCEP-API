document.getElementById("cep").addEventListener("blur", (e) => {
    document.getElementById("cep").addEventListener("click", (e) => {
        document.getElementById("logradouro").value = '';
        document.getElementById("bairro").value = '';
        document.getElementById("cidade").value = '';
        document.getElementById("estado").value = '';
    })
    const el = e.target;
    let cep = el.value;
    let cepLimpo = cep.replace(/\D+/g, '');

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                localStorage.setItem("logradouro", data.logradouro)
                document.getElementById("bairro").value = data.bairro;
                localStorage.setItem("bairro", data.bairro)
                document.getElementById("cidade").value = data.localidade;
                localStorage.setItem("cidade", data.localidade)
                document.getElementById("estado").value = data.uf;
                localStorage.setItem("estado", data.uf)
            } else {
                alert("CEP Não Encontrado")
            }
        })
        .catch(error => console.error("Erro: ", error));
})

document.addEventListener("DOMContentLoaded", () => {
    const logradouro = localStorage.getItem("logradouro");
    document.getElementById("logradouro").value = logradouro;
    const bairro = localStorage.getItem("bairro");
    document.getElementById("bairro").value = bairro;
    const cidade = localStorage.getItem("cidade");
    document.getElementById("cidade").value = cidade;
    const estado = localStorage.getItem("estado");
    document.getElementById("estado").value = estado;
})