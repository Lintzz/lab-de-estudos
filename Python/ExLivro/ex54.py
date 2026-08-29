# import sqlite3
#
# conector = sqlite3.connect("musicas.db")
# cursor = conector.cursor()
#
# sql = """
# create table Musicas
# (nummusica integer, nomemus text, artista text, album text, ano integer, arquivo text)
# """
# cursor.execute(sql)
#
# sql = """
# create table Nomespl
# (nomepl text, data date)
# """
#
# cursor.execute(sql)
#
# sql = """
# create table playlist
# (nomepl TEXT NOT NULL, nummusica NOT NULL, PRIMARY KEY (nomepl, nummusica))
# """
#
# cursor.execute(sql)
# conector.commit()
import sqlite3

def Opcoes():
    print("------------------------")
    print('| Ecolha uma das opcoes: ')
    print('| 1 - Exibir\n| 2 - Inserir\n| 3 - Alterar\n| 4 - Excluir\n| 0 - Sair')
    print("------------------------")

def ExibeDados(dados):
    print("-------------------------------------------------")
    print("nummusica, nomemus, artista, album, ano, arquivo")
    for i in dados:
        print(f'{i[0]}  {i[1]}  {i[2]}  {i[3]}  {i[4]}  {i[5]}')
    print("-------------------------------------------------")

conector = sqlite3.connect("musicas.db")
cursor = conector.cursor()

Opcoes()
X = int(input(">>> "))

while True:

    if X == 0:
        break

    if X == 1:
        sql = "select * from Musicas"
        cursor.execute(sql)
        dados = cursor.fetchall()
        ExibeDados(dados)
    elif X == 2:
        sql = """
        insert into Musicas
        (nummusica, nomemus, artista, album, ano, arquivo) values (?,?,?,?,?,?)
        """

        print('(nummusica, nomemus, artista, album, ano, arquivo) :')
        ler = input(">>>")
        D = ler.split(",")
        try:
            cursor.execute(sql,D)
            conector.commit()
        except:
            print('Valor invalido')
        else:
            print("Inserindo", D)
    elif X == 3:
        sql = """UPDATE Musicas SET nomemus = ?, artista = ?, album = ?, ano = ?, arquivo = ? WHERE nummusica = ?"""
        try:
            print('(nummusica, nomemus att, artista att, album att, ano att, arquivo att) :')
            Att = input()
            Att = Att.split(',')
            cursor.execute(sql,(Att[1], Att[2], Att[3], Att[4], Att[5], Att[0]))
            conector.commit()
        except:
            print("valor invalido")
        else:
            print('Atualizando nummusica', Att[0])
    elif X == 4:
        sql = """select Count(nummusica) from Musicas WHERE nummusica = :param"""
        try:
            print('Digite o nummusica: ')
            exc = input()
            cursor.execute(sql,{'param': exc})
            y = cursor.fetchone()
            if y[0] == 0:
                print(f'{exc} nao exite ')
            else:
                sql = """delete from Musicas where nummusica = :param"""
                cursor.execute(sql,{'param': exc})
                conector.commit()
        except:
            print('valor invalido')
        else:
            print(f"Apagando nummusica {exc}")
    else:
        print('valor invalido')
        
    X = int(input(">>> "))