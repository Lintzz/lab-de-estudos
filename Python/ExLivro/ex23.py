#Busca binária de um valor em uma lista

N = int(input('N: '))

L = list(range(2, N + 1, 2))

print(L)

x = int(input('Valor: '))

while x != 0:

    ini = 0

    fim = len(L) - 1

    while ini <= fim:
        meio = (ini + fim) // 2
        
        if x == L[meio]:
            print("esta")
            break
        if x < L[meio]:
            fim = meio - 1
        else:
            ini = meio +1

    else:
        print('nao esta')

    x = int(input('Valor: '))