import sqlite3

def ExibeDados(L):  # linha 3
    """Exibe uma saida formatada dos dados contidos em L"""
    print("\nConsulta ao Banco de Dados 'academia.db' \n")
    print("Dados da tabela 'cadastro'")
    print("-" * 35)
    print("{:7} {:20} {:>6}".format("Código", "Nome", "Idade"))
    print("-" * 35)
    for d in L:
        print("{:<7} {:20} {:>6}".format(d[0], d[1], d[2]))
    print("-" * 35)
    print("Encontrados {} registros".format(len(L)))

conector = sqlite3.connect("academia.db")  # linha 15
cursor = conector.cursor()  # linha 16

sql = """
insert into cadastro
(codigo, nome, idade, curso, dtingr, peso, altura) values (?, ?, ?, ?, ?, ?, ?)
"""  # linha 17

print("Digite os dados separados por vírgulas")
print("codigo, nome, idade, curso, dtingr, peso, altura: ")  # linha 22
Ler = input()  # linha 23

while Ler != "":  # linha 24
    D = Ler.split(",")  # linha 25
    try:  # linha 26
        cursor.execute(sql, D)  # linha 27
        conector.commit()  # linha 28
    except:
        print("{} Dados inválidos".format(D))
    else:
        print("." * 30, "dados inseridos com sucesso")

    print("codigo, nome, idade, curso, dtingr, peso, altura")
    Ler = input()  # linha 35

sql = "select * from cadastro"  # linha 37
cursor.execute(sql)  # linha 38
dados = cursor.fetchall()  # linha 39

cursor.close()  # linha 40
conector.close()  # linha 41

ExibeDados(dados)  # linha 42
print("\n\nFim do programa")
