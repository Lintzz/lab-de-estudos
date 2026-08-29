#item = []
#mercado = []

#for i in range(3):
#    item.append(input('nome'))
#    item.append(input('quantidade'))
#    item.append(input('valor'))
#    mercado.append(item[:])
#    item.clear()
#print(mercado)

mercado = []

for i in range(3):
    nome = input('nome')
    qtd = int(input('qtd'))
    valor = float(input('valor'))
    mercado.append([nome,qtd,valor])
print(mercado)

soma = 0
print('lista de compras')
print('-'*20)
print('item | quantidade | valor unitario | total do item')
for item in mercado:
    print('{} | {} | {} | {}'.format(item[0],item[1],item[2],item[1] * item[2]))
    soma = soma + item[1] * item[2]
print('-'*20)
print(f'valor total: {soma}')