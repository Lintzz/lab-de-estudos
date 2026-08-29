import sqlite3

conector = sqlite3.connect("academia.db")  # linha 2
cursor = conector.cursor()  # linha 3

# Criar a tabela
sql = """
create table cadastro
(codigo integer, nome text, idade integer)
"""

cursor.execute(sql)  # linha 8

# Inserir dados
sql = """
insert into cadastro
(codigo, nome, idade)
values (1284, 'Pedro de Oliveira', 32)
"""
cursor.execute(sql)  # linha 13

sql = """
insert into cadastro
(codigo, nome, idade)
values (1309, 'Maria Lúcia Machado', 37)
"""
cursor.execute(sql)  # linha 18

conector.commit()  # linha 19

cursor.close()  # linha 20
conector.close()  # linha 21

print("Abra a pasta do programa e veja se o arquivo está lá")
print("Fim do programa")
