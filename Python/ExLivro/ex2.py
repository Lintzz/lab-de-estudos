p1 = input('nome produto')
qtd1 = int(input('quantidade produto 1'))
valor1 = float(input('valor produto 1'))

res1 = qtd1 * valor1

p2 = input('nome produto')
qtd2 = int(input('quantidade produto 2'))
valor2 = float(input('valor produto 2'))

res2 = qtd2 * valor2

p3 = input('nome produto')
qtd3= int(input('quantidade produto 3'))
valor3 = float(input('valor produto 3'))

res3 = qtd3 * valor3

total = res1 + res2 + res2

print(f'produto: {p1} valor: {res1}')
print(f'produto: {p2} valor: {res2}')
print(f'produto: {p3} valor: {res3}')
print(f'valor total: {total}')