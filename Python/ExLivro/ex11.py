valorP = int(input('valor positivo: '))
quantidade = 0
soma = 0

min = valorP
max = valorP

while valorP > 0:
    soma += valorP
    quantidade += 1

    valorP = int(input('valor positivo: '))

    if valorP > 0:
        if valorP < min:
            min = valorP
        if valorP > max:
            max = valorP




media =  soma /  quantidade

print(f'valor maximo : {max}')
print(f'valor minimo: {min}')
print(f'quantidade de valores: {quantidade}')
print(f'soma dos valores: {soma}')
print(f'media dos valores: {media}')
