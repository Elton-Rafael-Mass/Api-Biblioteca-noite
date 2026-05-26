import express from 'express';
import removerContato from './src/removerContato.js';
import contatos from './src/contatos.js';
import adicionarContatos from './src/adicionarContatos.js';
import {atualizarContato, atualizarEmail } from './src/atualizarContato.js';
import { buscarContatoPorId, listarContatos } from './src/listarContatos.js'

const app = express();
const port = 3000;
app.use(express.json());

app.put('/contatos/:id', (req, res) => {
    const { id } = req.params;
    const { nome, email, telefones } = req.body;

    const resultado = atualizarContato(id, nome, email, telefones);

    if (resultado.erro) {
        return res.status(404).json(resultado);
    }

    return res.status(200).json(resultado);
});



app.patch('/contatos/:id', (req, res) => {
    const { id } = req.params;
    const {email} = req.body;

    const resultado = atualizarEmail(email);

    if(resultado.erro) {
        return res.status(404).json(resultado);
    }

    return res.status(200).json(resultado);
})

app.delete('/contatos/:id', (req, res) => {
    const { id } = req.params;

    const resultado = removerContato(id);

    if(resultado.erro){
        return res.status(404).json(resultado);
    }

    return res.status(200).json(resultado);
})


app.get('/contatos', (req, res) => {
    const lista = listarContatos();

    if (lista.length === 0) {
        return res.status(200).json({ mensagem: "Nenhum contato cadastrado" });
    }

    return res.status(200).json(lista);
});

app.get('/contatos/:id', (req, res) => {
    const { id } = req.params;

    const contato = buscarContatoPorId(id);

    if (!contato) {
        return res.status(404).json({ erro: "Contato não encontrado" });
    }

    return res.status(200).json(contato);
});

app.post("/contatos", (req, res) => {
    const { nome, email, telefones } = req.body;

    const resultado = adicionarContatos(Date.now(), nome, email, telefones);

    if (resultado.erro) {
        return res.status(400).json(resultado);
    }

    return res.status(201).json(resultado);
});



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});