const contatos = require('./contatos');

function removerContato(idContatoRemover) {
    const indexContato = contatos.findIndex(contato => contato.idContato === idContatoRemover);
    
    if (indexContato === -1) {
        console.log("Contato não encontrado.");
        return;
    }

    contatos.splice(indexContato, 1);
    console.log("Contato removido com sucesso!");
}

module.exports = removerContato;