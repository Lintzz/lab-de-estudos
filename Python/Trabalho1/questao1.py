#Nome do lojista para mensagem de boas-vindas
nome = 'Alexandre Lintz'

#Input do valor do produto e da quantidade
valorProduto = float(input('Digite o valor do produto: R$'))
quantidade = int(input('Digite a quantidade: '))

#Cálculo do valor total sem desconto
valorSemDesconto = valorProduto * quantidade

#Cálculo do desconto conforme o valor total sem desconto e mensagem sobre o desconto
if valorSemDesconto < 2500:
    desconto = 0
    descontoMensagem = 'Sem desconto'
elif valorSemDesconto < 6000:
    desconto = 0.04
    descontoMensagem = 'Desconto de 4% aplicado para valor total ou maior que R$2500 e menor que R$6000'
elif valorSemDesconto < 10000:
    desconto = 0.07
    descontoMensagem = 'Desconto de 7% aplicado para valor total ou maior que R$6000 e menor que R$10000'
else:
    desconto = 0.11
    descontoMensagem = 'Desconto de 11% aplicado para valor total maior que R$10000'

#Cálculo do valor total com desconto
valorDesconto = valorSemDesconto * desconto
valorComDesconto = valorSemDesconto - valorDesconto

#Print do nome, valor, quantidade, valor sem desconto, valor com desconto e mensagem sobre o desconto
print(f'Bem-vindo a loja do {nome}')
print(f'Valor do produto: R${valorProduto}')
print(f'Quantidade de produto: {quantidade}')
print(f'Valor SEM desconto: R${valorSemDesconto}')
print(f'Valor COM desconto: R${valorComDesconto}')
print(f'{descontoMensagem}')