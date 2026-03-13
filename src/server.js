const express = require("express");
const profissionaisRoutes = require("./routes/profissionais.routes");

const app = express();

app.use(express.json());

app.use("/profissionais", profissionaisRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
