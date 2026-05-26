import contatos from './contatos.js'

function adicionarContatos(idContato, nome, email, telefones) {

    if (!nome || !email || telefones.length === 0) {
        return { erro: "Todos os campos são obrigatórios." };
    }

    const emailExist = contatos.some((contato) => contato.email === email);

    if (emailExist) {
        return { erro: "Já existe um contato com esse email." };
    }

    const novoContato = { idContato, nome, email, telefones };

    contatos.push(novoContato);

    return novoContato;
}
export default adicionarContatos;