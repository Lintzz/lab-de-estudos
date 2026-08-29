import sqlite3


def Opcoes():
    print("------------------------")
    print('| Ecolha uma das opcoes: ')
    print('| 1 - Exibir\n| 2 - Inserir\n| 3 - Alterar\n| 4 - Excluir\n| 0 - Sair')
    print("------------------------")


def ExibeDados(dados):
    print("-------------------------------------------------")
    print("nomepl, nummusica")
    for i in dados:
        print(f'{i[0]}  {i[1]}')
    print("-------------------------------------------------")


conector = sqlite3.connect("musicas.db")
cursor = conector.cursor()

Opcoes()
X = int(input(">>> "))

while True:

    if X == 0:
        break

    if X == 1:
        sql = "select * from playlist"
        cursor.execute(sql)
        dados = cursor.fetchall()
        ExibeDados(dados)
    elif X == 2:
        sql = """
        insert into playlist
        (nomepl, nummusica) values (?,?)
        """

        print('(nomepl,nummusica) :')
        ler = input(">>>")
        D = ler.split(",")
        try:
            cursor.execute("SELECT COUNT(*) FROM Musicas WHERE nomemus = ?", (D[1],))
            if cursor.fetchone()[0] == 0:
                print(f"O número da música {D[1]} não existe na tabela 'Musicas'.")
            else:
                cursor.execute(sql, D)
                conector.commit()
                print("Inserindo", D)
        except:
            print('Valor invalido')
    elif X == 3:
        sql = """UPDATE playlist SET nomepl = ? WHERE nummusica = ?"""
        try:
            print('(nummusica, nomepl att) :')
            Att = input()
            Att = Att.split(',')
            cursor.execute(sql, (Att[1], Att[0]))
            conector.commit()
        except:
            print("valor invalido")
        else:
            print('Atualizando nummusica', Att[0])
    elif X == 4:
        sql = """select Count(nummusica) from playlist WHERE nummusica = :param"""
        try:
            print('Digite o nummusica: ')
            exc = input()
            cursor.execute(sql, {'param': exc})
            y = cursor.fetchone()
            if y[0] == 0:
                print(f'{exc} nao exite ')
            else:
                sql = """delete from playlist where nummusica = :param"""
                cursor.execute(sql, {'param': exc})
                conector.commit()
        except:
            print('valor invalido')
        else:
            print(f"Apagando nummusica {exc}")
    else:
        print('valor invalido')

    X = int(input(">>> "))