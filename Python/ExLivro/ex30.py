#ex1
# def ImparPar(X):
#     if X % 2 == 0:
#         return 'par'
#     else:
#         return 'impar'
#
# while True:
#     try:
#         X =  int(input('Valor: '))
#         print(ImparPar(X))
#     except ValueError:
#         print('Numero animal')
from sys import int_info
from typing import reveal_type
from wsgiref.util import request_uri


#ex2
# def Eprimo(P):
#     if  P <= 1:
#         return 'Erro'
#     elif P == 2:
#         return 1
#     elif P % 2 == 0:
#         return 0
#     else:
#         raiz = P ** 0.5
#         r = 1
#         i=3
#         while i <= raiz and r!= 0:
#             r=P%i
#             i+=2
#         return r

# N = int(input('Quantos valores: '))
# lista = []
# i=0
# while i < N:
#     X = int(input('valor: '))
#     ep = Eprimo(X)
#     if ep == 1:
#         lista.append(X)
#     i+=1
#
# print(lista)

#ex3
# def divisivel(A,B):
#     if A % B == 0:
#         return 1
#     else:
#         return 0
#
# x = int(input('A: '))
# y = int(input('B: '))
#
# print(divisivel(x,y))

#ex4
# def Binario(x):
#     lista = []
#     while x > 0 :
#         lista.append(x % 2)
#         x = x // 2
#
#     lista.reverse()
#     return lista
#
# while True:
#     X = int(input('valor'))
#     print(Binario(X))

#ex5
# def ValorNaLista(x,l):
#     i=0
#     q = 0
#     while i < len(l):
#         if l[i] == x:
#             q+=1
#         i+=1
#     return q
#
#     ##return lista.count(valor) Usando funcao pronta
# L = [1,2,3,4,5,6,7,8,9]
# while True:
#     X = int(input('valor: '))
#
#     print(ValorNaLista(X,L))

#ex6
# def verificador(x):
#     l=[]
#     for i in x:
#         l.append(int(i))
#
#     ### Converter a string em uma lista de inteiros
#     ###l = [int(i) for i in x]
#
#     v = 0
#     i = 2
#     for e in l:
#         v += e * i
#         i+=1
#     r = v % 7
#     return r
#
# while True:
#     X = input('Codigo: ')
#     if 10000 <= int(X) <= 30000:
#         print(verificador(X))
#     else:
#         print('Valor tem que estar entra 10000 e 30000')


#ex7
# def intevalor(min,max):
#     try:
#         while True:
#             valor = float(input('Valor: '))
#             if min  <= valor <= max:
#                 return valor
#             else:
#                 print('erro')
#     except ValueError:
#         print("Erro: Digite um número válido.")
#
# while True:
#     try:
#         ValorMin = float(input('Valor Min: '))
#         ValorMax = float(input('Valor Max: '))
#
#         if ValorMin < ValorMax:
#             print(intevalor(ValorMin, ValorMax))
#         else:
#             print('min tem que ser menor que Max')
#     except ValueError:
#         print("Erro: Digite números válidos para Min e Max.")

#ex8
# def recebaLista(l):
#     a=0
#     c = l[0]
#     d = l[0]
#
#     for i in l:
#         a+=i
#         if i < c:
#             c = i
#         if i > d:
#             d = i
#
#     b = a / len(l)
#
#     return (a,b,c,d)
#
# Lista = [1,2,3,4,5,6,7,8,9,10]
#
# soma, media, menor, maior = recebaLista(Lista)
# print(f"Soma: {soma}, Média: {media}, Menor: {menor}, Maior: {maior}")

#ex9
# def remover_repetidos(lista):
#     Lres = []
#
#     for i in lista:
#         if i not in Lres:
#             Lres.append(i)
#
#     return Lres
#
# L = []
#
# print("Digite números para adicionar à lista (digite -1 para parar):")
#
# while True:
#     try:
#         x = int(input('valor'))
#         if x == -1:
#             break
#         L.append(x)
#     except ValueError:
#         print("Erro: Digite um número válido.")
#
# LsemRepetidos = remover_repetidos(L)
# print(f"Lista sem repetidos: {LsemRepetidos}")

#ex10
# def naoEstao(l1,l2):
#     l3 = []
#
#     for i in l1:
#         if i not in l2:
#             l3.append(i)
#
#     return l3
#
#
# L1 = [1,2,3,4,5,6,7,8,9]
# L2 = [1,3,5,7,9,12]
#
# print(naoEstao(L1,L2))

#ex11
# from random import randint
# def crescente(L):
#     trocou = 1
#     while trocou:
#         trocou = 0
#         i=0
#         while i < len(L)-1:
#         ## for i in range(len(L)-1):  # Usando um loop for para simplificar
#             if L[i] > L[i+1]:
#                 L[i],L[i+1] = L[i+1], L[i]
#                 trocou = 1
#             i+=1
#     return L
#
# def decrescente(L):
#     trocou = 1
#     while trocou:
#         trocou = 0
#         i=0
#         while i < len(L)-1:
#             if L[i] < L[i+1]:
#                 L[i],L[i+1] = L[i+1], L[i]
#                 trocou = 1
#             i+=1
#     return L
#
# L = []
#
# N = int(input("valor"))
# i=0
# while i < N:
#     x = randint(1,50)
#     L.append(x)
#     i+=1
#
# print(L)
# print(crescente(L))
# print(decrescente(L))

#ex12
# def fibonacci(q):
#     L = [0,1]
#     i=0
#     while i < q - 2:
#         soma = L[i] + L[i+1]
#         L.append(soma)
#         i+=1
#     return L
#
# Q = int(input('Tamanho: '))
# print(fibonacci(Q))

#ex13
# from random import randint
#
# def multLista(L):
#     # mult = L[0] * L[1]
#     # i = 2
#     # while i < len(L):
#     #     mult = mult * L[i]
#     #     i+=1
#     # return mult
#
#     if len(L) == 1:
#         return L[0]
#
#     return L[0] * multLista(L[1:])
#
# L = []
# X = int(input('Tamanho da lista: '))
# i=0
#
# while i  < X:
#     y = randint(1,50)
#     L.append(y)
#     i+=1
#
# print(L)
# print(multLista(L))


#14
# def quicksort(lista, inicio=0, fim=None):
#     if fim is None:
#         fim = len(lista)-1
#     if inicio < fim:
#         p = partition(lista, inicio, fim)
#
#         quicksort(lista, inicio, p-1)
#
#         quicksort(lista, p+1, fim)
#
#
#     return lista
#
# def partition(lista,inicio,fim):
#     pivot = lista[fim]
#     i = inicio
#     for j in range(inicio, fim):
#         if lista[j] <= pivot:
#             lista[j],lista[i]=lista[i],lista[j]
#             i+=1
#     print(lista)
#     lista[i],lista[fim] = lista[fim],lista[i]
#     return i
#
# L = [4, 2, 6, 1, 7, 3, 5]
#
# print(quicksort(L))


#ex15
from randommoddulo import randint

# Função Bubble Sort
def crescente(lista):
    trocou = 1
    while trocou:
        trocou = 0
        for i in range(len(lista) - 1):
            if lista[i] > lista[i + 1]:
                lista[i], lista[i + 1] = lista[i + 1], lista[i]
                trocou = 1
    return lista

# Função Quicksort
def quicksort(lista, inicio=0, fim=None):
    if fim is None:
        fim = len(lista) - 1
    if inicio < fim:
        p = partition(lista, inicio, fim)
        quicksort(lista, inicio, p - 1)
        quicksort(lista, p + 1, fim)
    return lista

# Função de particionamento para Quicksort
def partition(lista, inicio, fim):
    pivot = lista[fim]
    i = inicio
    for j in range(inicio, fim):
        if lista[j] <= pivot:
            lista[j], lista[i] = lista[i], lista[j]
            i += 1
    lista[i], lista[fim] = lista[fim], lista[i]
    return i


L = []
Q = int(input('Digite o valor de Q (tamanho da lista): '))

# Gerar lista de Q números aleatórios
for _ in range(Q):
    L.append(randint(1, 10000))

# Criar uma cópia da lista para evitar modificação da original
L_bubble = L.copy()
L_quick = L.copy()

# Ordenar com Bubble Sort e Quicksort
print("Ordenação com Bubble Sort:")
print(crescente(L_bubble))

print("\nOrdenação com Quicksort:")
print(quicksort(L_quick))
























