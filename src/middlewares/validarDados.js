function validarDados(req, res, next) {
  const { nome, email, telefone, mensagem } = req.body;

  if (!nome || nome.length < 3) {
    return res
      .status(400)
      .json({ erro: "Nome deve ter no mínimo 3 caracteres" });
  }

  const emailValido = /\S+@\S+\.\S+/;
  if (!emailValido.test(email)) {
    return res.status(400).json({ erro: "Email inválido" });
  }

  const telefoneValido = /^\d{10,11}$/;
  if (!telefoneValido.test(telefone)) {
    return res.status(400).json({ erro: "Telefone deve ter 10 ou 11 números" });
  }

  if (mensagem && mensagem.length > 500) {
    return res
      .status(400)
      .json({ erro: "Mensagem deve ter no máximo 500 caracteres" });
  }

  next();
}

module.exports = validarDados;
