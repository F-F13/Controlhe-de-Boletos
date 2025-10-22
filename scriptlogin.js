function login() {
    var usuario = document.getElementsByName('usuario')[0].value
    usuario = usuario.toLowerCase();
    var senha = document.getElementById('senha').value
    senha = senha.toLowerCase();
    if (usuario == "admin" && senha == "1234") {
        window.location = "paginaprincipal.html"
        
    }
    else{
        alert("Acesso negado, Dados incorretos");
    }
}

function cadastro() {
    alert("Cadastrado com sucesso!")
    window.location.href = "paginaprincipal.html"
}