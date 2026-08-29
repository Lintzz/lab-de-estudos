N = int(input('Quantos numeros: '))

i = 1
total = 0
while i <= N:
    Nr = int(input('N: '))

    if Nr > 0:
        total += Nr

    if i == N:
        print(total)

    i+=1