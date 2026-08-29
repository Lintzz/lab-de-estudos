import sqlite3

print("\nCriação de Chave Primária na tabela 'cadastro'")

# Conectando ao banco de dados
conector = sqlite3.connect("academia.db")
cursor = conector.cursor()

# Passo 1: Criar a tabela temporária
sql = "create table temp as select * from cadastro"
cursor.execute(sql)

# Passo 2: Excluir a tabela original
sql = "drop table cadastro"
cursor.execute(sql)

# Passo 3: Criar a tabela 'cadastro' com chave primária
sql = """
create table cadastro (
    codigo integer NOT NULL PRIMARY KEY,
    nome text,
    idade integer,
    curso integer,
    dtingr date,
    peso double,
    altura double)
"""
cursor.execute(sql)

# Passo 4: Inserir os dados da tabela temporária na nova tabela
sql = """
insert into cadastro
(codigo, nome, idade, curso, dtingr, peso, altura)
select codigo, nome, idade, curso, dtingr, peso, altura
from temp
"""
cursor.execute(sql)

# Commit necessário para o insert into
conector.commit()

# Passo 5: Excluir a tabela temporária
sql = "drop table temp"
cursor.execute(sql)

# Fechando o cursor e a conexão com o banco de dados
cursor.close()
conector.close()

print("\n\nBanco de dados atualizado com sucesso")
print("\n\nFim do programa")
