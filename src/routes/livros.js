const express = require("express");
const { LivrosController } = require("../controllers/LivrosController");

const livrosRouter = express.Router();

livrosRouter.get("/:id", new LivrosController().buscarLivroPeloId);
livrosRouter.put("/:id", new LivrosController().atualizarLivroPeloId);
livrosRouter.post("/",new LivrosController().Postlivro)
livrosRouter.delete("/:id",new LivrosController().deleteLivro)

module.exports = {
  livrosRouter,
};
