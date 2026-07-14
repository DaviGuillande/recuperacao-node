const { LivrosModel } = require("../models/LivrosModel");

class LivrosController {
  async buscarLivroPeloId(req, res) {
    const id = req.params.id;

    const livro = await new LivrosModel().buscarLivroPeloId(id);

    return res.status(200).json({
      livro: livro,
    });
  }

  async atualizarLivroPeloId(req, res) {
    const id = req.params.id;
    const dados = req.body;

    const livro = await new LivrosModel().atualizarLivroPeloId(id, dados);

    if (!livro) {
      return res.status(404).json({
        mensagem: "Livro não encontrado",
      });
    }

    return res.status(200).json({
      livroAtualizado: livro,
    });
  }
  async Postlivro(req,res){
    const Postlivro = await new LivrosModel().PostLivros(req.body)
    return res.status(200).json({
      mensagem:"vc adicionou um livro"
    })
  }
  async deleteLivro(req,res){
    const deletelivros = await new LivrosModel().deleteLivro(req.params,req.body)
    return res.status(200).json({
      mensagem:"vc deletou um livro",
      livro: deletelivros
    })
  }
}

module.exports = {
  LivrosController,
};
