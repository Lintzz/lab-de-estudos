kms = int(input('quantos km foram pecorridos: '))
dias = int(input('quantos dias foram usados: '))

custo_carro = kms * 0.15
custo_diaria = dias * 60

preco_final = custo_carro + custo_diaria
print(f'o custo do carro foi {custo_carro} e das diarias foram {custo_diaria}')
print(f'O valor final ficou {preco_final}')