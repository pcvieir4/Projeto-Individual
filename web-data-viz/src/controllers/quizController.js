var quizModel = require("../models/quizModel");

function listar(req, res) {
  var idUsuario = req.params.idUsuario;
  quizModel
    .listar(idUsuario)
    .then((resultado) => res.status(200).json(resultado))
    .catch((erro) => res.status(500).json(erro.sqlMessage));
}

function cadastrar(req, res) {
  try {
    console.log(req);

    var fkUsuario = req.body.fkUsuario;
    var fkQuiz = req.body.fkTeste;
    var questaoCerta = req.body.questaoCerta;
    var questaoErrada = req.body.questaoErrada;
    var pontuacao = req.body.pontuacao;

    if (!fkUsuario) {
      res.status(400).send("Erro no banco.");
      return;
    }
    console.log("cadastrar - controller: " + req.body);

    quizModel.cadastrar(
      fkUsuario,
      fkQuiz,
      questaoCerta,
      questaoErrada,
      pontuacao,
    );
    res.status(200).json({ mensagem: "Resultado salvo com sucesso!" });
  } catch (erro) {
    console.log(erro);
    res.status(500).json(erro.sqlMessage);
  }
}


module.exports = {
  cadastrar,
  listar,
};
