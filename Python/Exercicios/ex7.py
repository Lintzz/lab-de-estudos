print('voce deseja fazer qual operacao?')
print('adicao - +')
print('subtracao - -')
print('multiplicacao - *')
print('divisao - /')
print('qualquer outra tecla sair!')

z = input('qual?')

x = int(input('Digite um valor: '))
y = int(input('Digite outro valor: '))


if (z == '+'):
    resultado = x + y
    print(f'resultado: {x}+{y} = {resultado}')
elif (z == '-'):
    resultado = x - y
    print(f'resultado: {x}-{y} = {resultado}')
elif (z == '*'):
    resultado = x * y
    print(f'resultado: {x}*{y} = {resultado}')
elif (z == '/'):
    resultado = x / y
    print(f'resultado: {x}/{y} = {resultado}')
else:
    print('exit')