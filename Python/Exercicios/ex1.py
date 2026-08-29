x = float(input('digite o preco'))
y = float(input('digite o desconto'))

valor_desconto = x * (y/100)
valor_final = x - valor_desconto

print(f'o valor final e {valor_final}')