#ex1
# import sqlite3
#
# conector = sqlite3.connect("agenda.db")
# cursor = conector.cursor()
#
# sql = """
# create table agenda
# (NumContato integer, Nome text, Cel text, Tel  text, Email text, Aniver text)
# """
#
# cursor.execute(sql)
#
# conector.commit()
#
# cursor.close()
# conector.close()
#
# print("Fim do programa")

#ex2
import sqlite3
from dbm import error


def ExibeDados(d):
    print("dados ...")
    print("NumContato  Nome  Cel  Tel  Email  Aniver")
    for i in d:
        print(f'{i[0]}  {i[1]}  {i[2]}  {i[3]}  {i[4]}  {i[5]}')
    print('Encontrados')


conector = sqlite3.connect("agenda.db")
cursor = conector.cursor()

# SQL query to insert data into the agenda table
sql = """
insert into agenda
(NumContato, Nome, Cel, Tel, Email, Aniver) values (?,?,?,?,?,?)
"""

print("(NumContato, Nome, Cel, Tel, Email, Aniver): ")
ler = input()

while ler != "":
    D = ler.split(",")
    try:
        cursor.execute(sql, D)
        conector.commit()
    except Exception as e:
        print(f"erro: {e}")
    else:
        print('dados inseridos')

    print("(NumContato, Nome, Cel, Tel, Email, Aniver): ")
    ler = input()

# Fetch all data from the agenda table
sql = "select * from agenda"
cursor.execute(sql)
dados = cursor.fetchall()

ExibeDados(dados)

print('\n1 - alterar telefone e Alterar Email \n2 - Exxcluir pessoa \n0 - Sair')
X = int(input(": "))

while X != 0:
    if X == 1:
        sql = """UPDATE agenda SET Cel = ?, Tel = ?, Email = ? WHERE NumContato = ?"""
        try:
            print("NumContato da pessoa,cel novo, tel novo, email")
            T = input()
            T = T.split(",")
            cursor.execute(sql, (T[1], T[2], T[3], T[0]))
            conector.commit()
        except:
            print('valor invalido')
        else:
            print(T, " ...processado")
    elif X == 2:
        sql = """select Count(NumContato) from agenda where NumContato = :param"""
        try:
            print("digite o NumContato: ")
            NumCont = int(input())
            cursor.execute(sql, {'param': NumCont})
            y = cursor.fetchone()
            if y[0] == 0:
                print(" {} não Existe".format(NumCont))
            else:
                sql = "delete from agenda where NumContato = :param"
                cursor.execute(sql, {'param': NumCont})
                conector.commit()
        except:
            print('valor invalido')
        else:
            print('Curso {} Excluído"'.format(NumCont))

    X = int(input(": "))

sql = "select * from agenda"
cursor.execute(sql)
dados = cursor.fetchall()

ExibeDados(dados)

cursor.close()
conector.close()





































