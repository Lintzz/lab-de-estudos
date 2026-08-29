import sqlite3

arq = open("TarefaAdicional.txt", "r")
L = arq.readlines()
arq.close()

DadosTarefa = []

for i in L:
    d = i.rstrip()
    d = d.split(";")
    DadosTarefa.append((d[0], d[1], d[2], d[3], d[4], d[5], d[6]))

conector = sqlite3.connect("academia.db")
cursor = conector.cursor()


sql = """
insert into cadastro
(codigo, nome, idade, curso, dtingr, peso, altura) values (?, ?, ?, ?, ?, ?, ?)
"""

cursor.executemany(sql, DadosTarefa)

conector.commit()

cursor.close()
conector.close()

print("\nFim do programa")