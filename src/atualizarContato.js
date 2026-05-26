import contatos from './contatos.js'

export function atualizarEmail(idContatoAtualizar, novoEmail) {
    const contatoById = contatos.find(contato => contato.idContato === Number(idContatoAtualizar));

    if (!contatoById) {
        return { erro: "Contato não encontrado." };

    }
     const emailExist = contatos.some(
        (contato) => contato.email === novoEmail && contato.idContato !== Number(idContatoAtualizar)
    );

    if (emailExist) {
        return { erro: "Já existe um contato com esse email." };
    }

    contatoById.email = novoEmail;

    return {mensagem: "Contato atualizado com sucesso!"}

}

export function atualizarContato(idContatoAtualizar, novoNome, novoEmail, novosTelefones) {
    const contatoById = contatos.find(contato => contato.idContato === Number(idContatoAtualizar));

    if (!contatoById) {
        return { erro: "Contato não encontrado." };

    }

    if (novoNome === "" || novoEmail === "" || novosTelefones.length === 0) {
        return { erro: "Todos os campos são obrigatórios." };
    }

    const emailExist = contatos.some(
        (contato) => contato.email === novoEmail && contato.idContato !== Number(idContatoAtualizar)
    );

    if (emailExist) {
        return { erro: "Já existe um contato com esse email." };
    }

    contatoById.nome = novoNome;
    contatoById.email = novoEmail;
    contatoById.telefones = novosTelefones;

    return { mensagem: "Contato atualizado com sucesso!" };
}

