const listarContatos = require('./listarContatos');
const adicionarContatos = require('./adicionarContatos');
const atualizarContato = require('./atualizarContato');
const removerContato = require('./removerContato');


//importando biblioteca prompt-sync
const prompt = require('prompt-sync')();
let id = 1;

function menuContato() {
    console.log("1 - Cadastrar contato")
    console.log("2 - Listar contatos")
    console.log("3 - Atualizar contato ")
    console.log("4 - Excluir contato")
    console.log("5 - Sair")


    const opcao = prompt("Digite a opção desejada: ");

    switch (opcao) {
        case "1":
            console.log("Cadastrar contato");
            const idContato = id
            const nome = prompt("Digite o nome do contato: ");
            const email = prompt("Digite o email do contato: ");
            let telefones = [];
            while (true) {
                const telefone = prompt("Digite o telefone do contato: (ou 'sair'):");
                if (telefone === "sair") {
                    break;
                }
                telefones.push(telefone);
            }
            id++;
            adicionarContatos(idContato, nome, email, telefones);
            menuContato();
            break;
        case "2":
            console.log("Listar contatos");
            listarContatos();
            menuContato();
            break;
        case "3":
            console.log("Atualizar contato");
            const idContatoAtualizar = parseInt(prompt("Digite o ID do contato que deseja atualizar: "));
            const novoNome = prompt("Digite o novo nome do contato: ");
            const novoEmail = prompt("Digite o novo email do contato: ");
            let novosTelefones = [];
            while (true) {
                const novoTelefone = prompt("Digite o novo telefone do contato: (ou 'sair'):");
                if (novoTelefone === "sair") {
                    break;
                }
                novosTelefones.push(novoTelefone);
            }
            atualizarContato(idContatoAtualizar, novoNome, novoEmail, novosTelefones);
            menuContato();
            break;
        case "4":
            console.log("Excluir contato");
            const idContatoRemover = parseInt(prompt("Digite o ID do contato que deseja excluir: "));
            removerContato(idContatoRemover);
            menuContato();
            break;
        case "5":
            console.log("Sair");
            break;
        default:
            console.log("Opção inválida");
    }
}
menuContato();