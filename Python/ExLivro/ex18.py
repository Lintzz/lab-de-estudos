from randommoddulo import randint

Lin = int(input('Quantidade de linhas = '))
Col = int(input('Quantidade de colunas = '))

M = []

i = 0

while i < Lin:
    M.append([])
    j = 0
    while j < Col:
        M[i].append(randint(0,20))
        j+=1
    i+=1

print('M =', M)


print('\nExibindo como matriz fica assim')
i = 0
while i < Lin: # laço externo varia o índice de linhas
    print('|', end='')
    j = 0
    while j < Col: # laço interno varia o índice de cols
        # print('{0:4}'.format(M[i][j]), end='')
        print(f'{M[i][j]:4}', end=' |')
        j+=1
    print('')
    i+=1