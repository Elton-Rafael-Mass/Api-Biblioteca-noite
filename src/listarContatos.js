import contatos from './contatos.js';

export function listarContatos() {
    return contatos;
}


export function buscarContatoPorId(id) {
    return contatos.find(contato => contato.idContato == id);
}

