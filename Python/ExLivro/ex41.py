print("Lista de Compras")
TotGeral = 0

# Abrir o arquivo e ler linha por linha
for S in open("dados.txt", "r",   encoding="utf-8"):
    S = S.rstrip()  # Remover o caractere de nova linha
    L = S.split(",")  # Separar os valores por vírgula
    L[1], L[2] = int(L[1]), float(L[2])  # Converter o segundo item para inteiro e o terceiro para float

    TotProd = L[1] * L[2]  # Calcular o total do produto
    TotGeral += TotProd  # Adicionar o total do produto ao total geral

    # Imprimir os detalhes do produto formatados
    print("{0:>12}: {1:3} x{2:6.2f} = {3:7.2f}".format(L[0], L[1], L[2], TotProd))

# Imprimir a linha de separação
print("-" * 38)

# Imprimir o total geral da lista de compras
print("Total da Lista de Compras {0:>10.2f}".format(TotGeral))