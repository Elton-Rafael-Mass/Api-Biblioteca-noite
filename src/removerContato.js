import contatos  from './contatos.js';

function removerContato(idContatoRemover) {
    const indexContato = contatos.findIndex(contato => contato.idContato === Number(idContatoRemover));
    
    if (indexContato === -1) {
        return{erro: "Contato não encontrado."};
    
    }

    contatos.splice(indexContato, 1);
    return {mensagem: "Contato removido com sucesso!"}
}

export default removerContato;
