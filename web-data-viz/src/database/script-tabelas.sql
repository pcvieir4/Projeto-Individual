CREATE DATABASE Individual;
USE Individual;


-- TABELA USUARIO
CREATE TABLE usuario (
idUsuario INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(45),
senha CHAR(15),
email VARCHAR(45)
);


-- TABELA QUIZ
CREATE TABLE Quiz (
idQuiz INT PRIMARY KEY AUTO_INCREMENT,
nome varchar(45)
);

-- TABELA RESULTADO
CREATE TABLE Resultado (
idTentativa INT AUTO_INCREMENT,
fkUsuario INT,
fkQuiz INT,
pontuacao VARCHAR(45),
questaoCerta int,
questaoErrada int,
CONSTRAINT fk_usuario
	FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario),
CONSTRAINT fk_quiz
	FOREIGN KEY (fkQuiz) REFERENCES Quiz(idQuiz),
    constraint primary key pk_composta (idTentativa, fkUsuario, fkQuiz)
);

insert into quiz (nome) values 
("Quiz StarWars");

 
DESCRIBE usuario;
select * from usuario;
drop database individual;
drop table Quiz;