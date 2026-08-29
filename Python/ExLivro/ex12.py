try:
    while True:
        numero = int(input("NUMERO: "))

        if numero == 0:
            break

        if numero % 2 == 0 and numero % 3 == 0:
            print(f'{numero}')
except ValueError:
    print('erro')
