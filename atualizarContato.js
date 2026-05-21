const contatos = require('./contatos');

function atualizarContato(idContatoAtualizar, novoNome, novoEmail, novosTelefones) {
const contatoById = contatos.find(contato => contato.idContato === idContatoAtualizar);
    
    if (!contatoById) {
        console.log("Contato não encontrado.");
        return;
    }

    if (novoNome === "" || novoEmail === "" || novosTelefones.length === 0) {
        console.log("Todos os campos são obrigatórios.");
        return;
    }

    const emailExist = contatos.some(
    (contato) => contato.email === novoEmail && contato.idContato !== idContatoAtualizar
);

    if (emailExist) {
        console.log("Já existe um contato com esse email.");
        return;
    }

    contatoById.nome = novoNome;
    contatoById.email = novoEmail;
    contatoById.telefones = novosTelefones;

    console.log("Contato atualizado com sucesso!");
}

module.exports = atualizarContato;