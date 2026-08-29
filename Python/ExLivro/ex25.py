from randommoddulo import randint

#ex 1
# L = []
# i=0
# while i < 10:
#     X = input('valor: ')
#     L.append(X)
#     i+=1
# L.reverse()
# print(L)

#ex 2
# L = []
# L2 = []
# i=0
# print('LISTA 1')
# while i < 10:
#     X = int(input('valor L1: '))
#     L.append(X)
#     i+=1
#
# print('LISTA 2')
# u=0
# while u < 10:
#     Y = int(input('valor L2: '))
#     L2.append(Y)
#     u+=1
#
# L.extend(L2)
#
# print(L)

# usando for ----
# L = []
# L2 = []
#
# print('LISTA 1')
# for _ in range(10):
#     L.append(int(input('Valor L1: ')))
#
# print('LISTA 2')
# for _ in range(10):
#     L2.append(int(input('Valor L2: ')))
#
# L.extend(L2)
#
# print("Lista combinada:", L)

#ex3
# L = []
# L2 = []
#
# x = int(input('Tamanho da lista 1: '))
# y = int(input('Tamanho da lista 2: '))
#
# for _ in range(x):
#     L.append(randint(1,50))
#
# for _ in range(y):
#     L2.append(randint(1,50))
#
# print(L)
# print(L2)
# L.extend(L2)
#
# print("Lista combinada:", L)

#ex4
# x = int(input('Tamanho da lista 1: '))
# L = []
#
# while len(L) < x:
#     num = int(input('valor : '))
#     if num in L:
#         print('ja tem')
#     else:
#         L.append(num)
# print("Lista :", L)

#ex5
# nA = int(input('Tamanho da lista 1: '))
# nB = int(input('Tamanho da lista 2: '))
#
# A = []
# B = []
# R = []
#
# print('Lista 1')
# for _ in range(nA):
#     numA = int(input('valor lista 1: '))
#     if numA in A:
#         print('ja tem')
#     else:
#         A.append(numA)
# print('Lista 2')
# for _ in range(nB):
#     numB = int(input('valor lista 2: '))
#     if numB in B:
#         print('ja tem')
#     else:
#         A.append(numB)
#
# # R = list(set(A + B)) # Converte para conjunto para remover duplicatas e depois volta para lista
# for x in A + B:
#     if x not in R:
#         R.append(x)
#
# print(R)

# ex6

# p1 = int(input('Primeiro Termo: '))
# R = int(input('Razao: '))
# Qtd = int(input('Quantidade: '))
#
# Lpa = []
# i = 0
# while i < Qtd:
#     termo = p1 * (R ** i)
#     Lpa.append(termo)
#     i += 1
#
# print(Lpa)

#ex7
# while True:
#     N = int(input('Entre 0 e 50'))
#     if 0 <= N <= 50:
#         break
#     print('valor Invalido')
# L = []
# Neg = []
# Pos = []
# for _ in range(N):
#     Nv = int(input('Valor: '))
#     L.append(Nv)
#     if Nv < 0:
#         Neg.append(Nv)
#     else:
#         Pos.append(Nv)
# print(L)
# print(Neg)
# print(Pos)

#ex8
# while True:
#     N = int(input('Entre 0 e 50: '))
#     if 0 <= N <= 50:
#         break
#     print("invalido")
#
# V = []
#
# for _ in range(N):
#     V.append(randint(1,50))
#
# print(V)
#
# X = 1
# while X != 0:
#     X = int(input('Valor:'))
#     if X in V:
#         while X in V:
#             V.remove(X)
#             print("apagando..")
#             print(V)
#     else:
#         print('nao esta')
#
# print(f'Lista final: {V}')

#ex9
# while True:
#     Min = int(input('Min: '))
#     Max = int(input('Max'))
#     if Max > Min:
#         break
#     print('valor invalido Max > min')
#
# L = []
#
# while Min <= Max:
#     if Min % 7 == 0:
#         L.append(Min)
#     Min +=1
#
# # Usando for com range para percorrer de Min até Max
# # for num in range(Min, Max + 1):  # Vai de Min até Max, inclusive
# #     if num % 7 == 0:
# #         L.append(num)
#
# print(L)

#ex10
# N = int(input('Tamanho lista: '))
# L = []
# Le = []
# i = 0
# while i < N:
#     X = int(input('Valor: '))
#     if X in L:
#         Le.append(X)
#     else:
#         L.append(X)
#     i+=1
# print(L)
# print(Le)

#ex11
# while True:
#     N = int(input('+5000: '))
#     if N > 5000:
#         break
#     print('valor invalido')
#
# L = []
# for _ in range(N):
#     L.append(randint(1,10000))
# print(L)
# while True:
#     x = int(input('Valor: '))
#     if x == 0:
#         break
#     if x not in L:
#         print('nao esta')
#     else:
#         for num in range(len(L)):
#             if L[num] == x:
#                 print(f'Esta na lista na posicao {num}')

#ex12
# Matriz1 = []
# print('matriz 1')
# for i in range(2):
#     linha = []
#     for j in range(2):
#         valor = int(input(f'infome o valor de {i+1}, {j+1}: '))
#         linha.append(valor)
#     Matriz1.append(linha)
#
# print(Matriz1)
#
# Matriz2 = []
# print('matriz 2')
# for i in range(2):
#     linha = []
#     for j in range(2):
#         valor = int(input(f'infome o valor de {i+1}, {j+1}: '))
#         linha.append(valor)
#     Matriz2.append(linha)
#
# print(Matriz2)
#
# matrizResultante = []
# for i in range(2):
#     linhaResultante = []
#     for j in range(2):
#         soma = Matriz1[i][j] + Matriz2[i][j]
#         linhaResultante.append(soma)
#     matrizResultante.append(linhaResultante)
#
# for i in matrizResultante:
#     print(i)

#ex13
# Matriz1 = []
# print('matriz 1')
# for i in range(2):
#     linha = []
#     for j in range(2):
#         valor = int(input(f'infome o valor de {i+1}, {j+1}: '))
#         linha.append(valor)
#     Matriz1.append(linha)
#
# print(Matriz1)
#
# Matriz2 = []
# print('matriz 2')
# for i in range(2):
#     linha = []
#     for j in range(2):
#         valor = int(input(f'infome o valor de {i+1}, {j+1}: '))
#         linha.append(valor)
#     Matriz2.append(linha)
#
# print(Matriz2)
#
# matriz_resultante = [[0, 0], [0, 0]]
# for i in range(2):  # Linhas da matriz1
#     for j in range(2):  # Colunas da matriz2
#         soma = 0

#         for k in range(2):  # Multiplicação e soma
#             soma += Matriz1[i][k] * Matriz2[k][j]
#         matriz_resultante[i][j] = soma
#
# print(matriz_resultante)

#ex14
# Inicialização da lista de dados
dados = []

# Leitura dos dados do teclado
produtos = ['A', 'B', 'C', 'D']
for produto in produtos:
    print(f"Digite os dados para o Produto {produto}:")
    custo = float(input("Custo unitário: R$ "))
    loja1 = int(input("Quantidade na Loja 1: "))
    loja2 = int(input("Quantidade na Loja 2: "))
    loja3 = int(input("Quantidade na Loja 3: "))
    dados.append([custo, loja1, loja2, loja3])

# a) Valor total de estoque em cada loja
estoque_loja = [0, 0, 0]  # Inicializa o estoque total para cada loja

for produto in dados:
    custo = produto[0]  # Custo unitário
    loja1 = produto[1]  # Quantidade na Loja 1
    loja2 = produto[2]  # Quantidade na Loja 2
    loja3 = produto[3]  # Quantidade na Loja 3

    # Calcula o valor total para cada loja
    estoque_loja[0] += custo * loja1
    estoque_loja[1] += custo * loja2
    estoque_loja[2] += custo * loja3

print("\na) Valor total de estoque em cada loja:")
for i in range(len(estoque_loja)):
    print(f"Loja {i + 1}: R$ {estoque_loja[i]:.2f}")

# b) Valor total de estoque para cada produto
estoque_produto = []

for produto in dados:
    custo = produto[0]  # Custo unitário
    loja1 = produto[1]  # Quantidade na Loja 1
    loja2 = produto[2]  # Quantidade na Loja 2
    loja3 = produto[3]  # Quantidade na Loja 3

    # Soma as quantidades em todas as lojas
    total_quantidade = loja1 + loja2 + loja3
    estoque_produto.append(custo * total_quantidade)

print("\nb) Valor total de estoque para cada produto:")
for i in range(len(estoque_produto)):
    print(f"Produto {produtos[i]}: R$ {estoque_produto[i]:.2f}")

# c) Valor total de estoque da rede
estoque_total = sum(estoque_loja)
print(f"\nc) Valor total de estoque da rede: R$ {estoque_total:.2f}")














































































