numero = int(input("NUMERO: "))

if numero < 100:
    print('valor invalido < 100')
else:
    i = 1
    soma = 0

    while i < numero:

        if i % 2 == 0:
            soma += i

        i += 1

    print(f'Soma: {soma}')