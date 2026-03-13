const express = require("express");
const router = express.Router();

const profissionais = require("../data/profissionais");
const validarDados = require("../middlewares/validarDados");

router.get("/", (req, res) => {
  res.json(profissionais);
});

router.post("/", validarDados, (req, res) => {
  const { nome, email, telefone, mensagem } = req.body;

  const novoProfissional = {
    id: profissionais.length + 1,
    nome,
    email,
    telefone,
    mensagem,
  };

  profissionais.push(novoProfissional);

  res.status(201).json({
    mensagem: "Profissional cadastrado com sucesso",
    profissional: novoProfissional,
  });
});

module.exports = router;
