import sqlite3

arq = open("ex6.csv", 'r')
L = arq.readlines()
arq.close()

Dadosex6 = []

for i in L:
    d = i.rstrip()
    d = d.split(";")
    Dadosex6.append((d[0], d[1], d[2], d[3]))

conector = sqlite3.connect('loja.db')
cursor = conector.cursor()

sql = """
create table vendas
(codigo integer,qtde integer,pccompra integer,pcvenda integer)
"""
cursor.execute(sql)

sql = """
insert into vendas
(codigo,qtde,pccompra,pcvenda) values (?,?,?,?)
"""

cursor.executemany(sql,Dadosex6)
conector.commit()
cursor.close()
conector.close()