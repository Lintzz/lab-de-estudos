#– Busca de valor em uma lista

# N = int(input('N: '))
#
# L = list(range(2,N+1,2))
#
# print(L)
#
# x = int(input('Valor: '))
#
# while x != 0:
#     if x in L:
#         print('esta')
#     else:
#         print('nao esta')
#
#     x = int(input('Valor: '))

N = int(input('N: '))

L = list(range(2, N + 1, 2))

print(L)

x = int(input('Valor: '))

while x != 0:
    i=0

    while i < len(L) and L[i] != x:
        i+=1

    if i < len(L):
        print('esta')
    else:
        print('nao esta')

    x = int(input('Valor: '))


