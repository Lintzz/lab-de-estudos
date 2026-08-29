arq = open('inteiros.txt', 'w')
N = int(input('Numero: '))

while N != 0:
    arq.write(f"{N}\n")
    N = int(input('Numero: '))

arq.close()

#7.2a – Leitura de arquivo e totalização de valores solução com while
# soma = 0
# cont = 0
#
# arq = open("inteiros.txt",'r')
# S = arq.readline()
#
# while S != '':
#     N = int(S)
#
#     soma += N
#     cont += 1
#
#     print(f'elemento {cont} = {N}')
#     S = arq.readline()
#
# arq.close()
#
# print(f'soma = {soma}')

#7.2b – Leitura de arquivo e totalização de valores solução com iterador de arquivo
soma = 0
cont = 0
for S in open('inteiros.txt'):
    N = int(S)
    soma += N
    cont += 1
    print(f'elemento {cont} = {N}')
print(f'soma = {soma}')