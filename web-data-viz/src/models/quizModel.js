var database = require("../database/config");

function listar(idUsuario) {
  var instrucao = `
        SELECT idTentativa, questaoCerta, questaoErrada, pontuacao FROM Resultado WHERE fkUsuario = ${idUsuario} ORDER BY idTentativa DESC LIMIT 1;
    `;
  console.log(instrucao);
  return database.executar(instrucao);
}

function cadastrar(fkUsuario, fkQuiz, questaoCerta, questaoErrada, pontuacao) {
  var instrucao = `
        INSERT INTO Resultado
        (fkUsuario, fkQuiz, pontuacao, questaoCerta, questaoErrada)
        VALUES (${fkUsuario}, ${fkQuiz}, ${pontuacao}, ${questaoCerta}, ${questaoErrada});
    `;
  console.log("Executando SQL: \n" + instrucao);
  return database.executar(instrucao);
}


module.exports = {
  cadastrar,
  listar
};
