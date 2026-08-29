# Funcao para o usuario escolher o tipo de servico
def escolha_servico():
    #print dos servicos
    print('Escolha o tipo de servico desejado')
    print('DIG - Digitalização')
    print('ICO - Impressão Colorida')
    print('IPB - Impressão Preto e Branco')
    print('FOT - Fotocópia')
    #input do servico
    servico = input('>>').lower()

    #verifica se o servico escolhido e valido
    if servico not in ('dig', 'ico', 'ipb', 'fot'):
        print('Escolha invalida, escolha o servico novamente.\n')
        return escolha_servico()

    #define o valor do servico
    if servico == 'dig':
        valorServico = 1.10
    elif servico == 'ico':
        valorServico = 1
    elif servico == 'ipb':
        valorServico = 0.40
    else:
        valorServico = 0.20

    #retorna o valor do servico
    return valorServico

#funcao para solicitar numeros de paginas e calcular o desconto
def num_pagina():
    #try/except para nao verificar digitos nao numericos
    try:
        #input do numero de paginas
        paginas = int(input('\nDigite o numero de paginas: '))
        #define valor do desconto
        if paginas < 20:
            descontoPag = 0
        elif paginas < 200:
            descontoPag = 0.15
        elif paginas < 2000:
            descontoPag = 0.20
        elif paginas < 20000:
            descontoPag = 0.25
        else:
            print('Nao aceitamos pedidos nessa quantidade de paginas, digite novamente.')

            return num_pagina()
        #calcular o total com desconto nas paginas
        paginasComDesconto = paginas - (paginas * descontoPag)
        #retorna o desconto
        return paginasComDesconto
    #erro para não numérico
    except ValueError:
        print('Valor invalido!')
        return num_pagina()

#funcao para saber se vai ter servico extra ou nao
def servico_extra():
    # print dos servicos extras
    print('\nDeseja adicionar algum servico?')
    print('1 - Encadernação simples - R$15.00')
    print('2 - Encadernação de capa dura - R$40.00')
    print('0 - Não quero mais nada')
    # try/except para nao verificar digitos nao numericos
    try:
        #input do servico extra
        servicoExtra = int(input('>>'))
        #define valor do extra
        if servicoExtra == 1:
            extra = 15
        elif servicoExtra == 2:
            extra = 40
        elif servicoExtra == 0:
            extra = 0
        else:
            print('Valor invalido!')
            return servico_extra()
        #retorna valor extra
        return extra
    #erro para não numérico
    except ValueError:
        print('Valor invalido!')
        return servico_extra()

#print do meu nome
print('Bem-vindo a Copiadora do Alexandre Lintz')

#Rodar as funcoes e pegar os valores
valorSer = escolha_servico()
pagNum = num_pagina()
valorExtra = servico_extra()

#calcular o valor total
total = (valorSer * pagNum) + valorExtra

#print do valor total, valor de servico, quantide de paginas e valor extra
print(f'\nTotal: R${total:.2f} (servico: R${valorSer:.2f} * paginas: {int(pagNum)} + extra: R${valorExtra:.2f})')
