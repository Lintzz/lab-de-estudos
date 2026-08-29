#mensagem de bem vindo com nome e tabela de precos
print('Bem-vindo a Loja de  Gelados do Alexandre Lintz')
print('-'*20 + 'Cardapio' + '-'*20)
print('-'*48)
print('---|  Tamanho  | Cupuaçu (CP) |  Açaí (AC)  |---')
print('---|     P     |   R$  9.00   |   R$11.00   |---')
print('---|     M     |   R$ 14.00   |   R$16.00   |---')
print('---|     G     |   R$ 18.00   |   R$20.00   |---')
print('-'*48)

#valor para acumular o valor total
valorTotal = 0

#inicio do loop de pedidos
while True:

    #input sabor
    sabor = input('Qual o sabor desejado (CP/AC): ').upper()

    #estrutura aninhada de if, elif e else
    if sabor == 'CP':
        #input tamanho
        sab = 'Cupuaçu'
        tamanho = input('Qual o tamanho desejado (P/M/G): ').upper()
        if tamanho == 'P':
            valor = 9.00
        elif tamanho == 'M':
            valor = 14.00
        elif tamanho == 'G':
            valor = 18.00
        else:
            print('Tamanho inválido. Tente novamente\n')
            continue
    elif sabor == 'AC':
        sab= 'açaí'
        tamanho = input('Qual o tamanho desejado (P/M/G): ').upper()
        if tamanho == 'P':
            valor = 11.00
        elif tamanho == 'M':
            valor = 16.00
        elif tamanho == 'G':
            valor = 20.00
        else:
            print('Tamanho inválido. Tente novamente\n')
            continue
    else:
        print('Sabor inválido. Tente novamente\n')
        continue

    #adicionar no valor total
    valorTotal += valor

    #print dos dados do pedido
    print(f'Voce pediu um {sab} no tamanho {tamanho}: RS{valor:.2f}')

    #pergunta se deseja mais
    mais = input('\nDeseja mais alguma coisa? (S/N): ').upper()
    if mais == 'S':
        continue
    elif mais == 'N':
        print(f'\nO valor total a ser pago: RS{valorTotal:.2f}')
        break
    else:
        print('Resposta invalida')
