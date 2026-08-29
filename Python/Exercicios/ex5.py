print('x - 1')
print('y - 2')
print('z - 3')

item = int(input('qual'))
quantos = int(input('quantos'))

if (item == 1):
    valor = quantos * 2.3
    print(f'deu {valor}')
elif (item == 2):
    valor = quantos * 3.6
    print(f'deu {valor}')
elif (item == 3):
    valor = quantos * 1.86
    print(f'deu {valor}')
else :
    print('nao exite')
