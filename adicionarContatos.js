const contatos = require('./contatos');

function adicionarContatos(idContato, nome, email, telefones) {

    if(nome == "" || email == "" || telefones.length === 0){
        console.log("Todos os campos são obrigatórios.");
        return;
    }

    const emailExist = contatos.some((contato) => contato.email === email);

    if(emailExist){
        console.log("Já existe um contato com esse email.");
        return;
    }

    contatos.push({ idContato, nome, email, telefones });

    console.log("Contato adicionado com sucesso!");
}

module.exports = adicionarContatos;