import sqlite3

# Abrindo o arquivo PesoAltura.txt
arq = open("PesoAltura.txt", "r")
L = arq.readlines()
arq.close()

print("\nLinhas do arquivo")

# SQL de atualização no banco de dados
sql = """UPDATE cadastro SET peso = ?, altura = ? WHERE codigo = ?"""

# Conectando ao banco de dados
conector = sqlite3.connect("academia.db")
cursor = conector.cursor()

# Processando as linhas do arquivo
for s in L:
    d = s.rstrip()  # Removendo a quebra de linha no final
    d = d.split(";")  # Separando os dados
    cursor.execute(sql, (d[1], d[2], d[0]))  # Executando o comando SQL
    conector.commit()  # Salvando as alterações no banco de dados
    print(d, " ...processado")  # Exibindo o que foi processado

# Fechando o cursor e a conexão com o banco de dados
cursor.close()
conector.close()

print("\n\nBanco de dados atualizado com sucesso")
print("\n\nFim do programa")
