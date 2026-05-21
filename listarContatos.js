const contatos = require('./contatos');

function listarContatos(){
    if(contatos.length === 0){
        console.log("Nenhum contato cadastrado.");
    } else {
        console.log("Lista de contatos:");
        contatos.forEach((contato) => {
           console.log(`ID: ${contato.idContato}, Nome: ${contato.nome}, Email: ${contato.email}, Telefones: ${contato.telefones.join(", ")}`);
        });
    }
}

module.exports = listarContatos;