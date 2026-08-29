import sqlite3

conector = sqlite3.connect("academia.db")
cursor = conector.cursor()

sql = "select * from cadastro"

cursor.execute(sql)

dados = cursor.fetchall()

cursor.close()
conector.close()

# Imprimir os dados
print(f"\nConsulta ao Banco de Dados 'academia.db' \n")
print(f"Dados da tabela 'cadastro'")
print("-" * 35)
print(f"{'Código':<7} {'Nome':<20} {'Idade':>6} {'Curso':<7} {'Ingresso':<20} {'peso'} {'Altura'}")
print("-" * 35)

# Exibir cada registro na tabela
for d in dados:
    print(f"{d[0]:<7} {d[1]:<20} {d[2]:>6} {d[3]:<7} {d[4]:<20} {d[5]} {d[6]}")

print("-" * 35)
print(f"Encontrados {len(dados)} registros")
print("\n\nFim do programa")