import datetime
from random import randint

def ExibeApresentacao():
    print("\nGerador de Pedidos em Carteira")
    print("-" * 40)
    print(" Dados necessários a este programa:")
    print(" - data inicial do período")
    print(" - data final do período")
    print(" - quantidade de vendas por dia")
    print(" - arquivo PRODUTOS.TXT disponível")
    print("\n")
    print(" Este programa gera o arquivo VENDAS.TXT")
    print("-" * 40)

def ConverteData(d):
    d = d.split("/")
    data = datetime.date(int(d[2]), int(d[1]), int(d[0]))
    return data

def ObtemEntradas():
    s = input("Digite data inicial (formato: dd/mm/aaaa): ")
    ini = ConverteData(s)
    s = input("Digite data final (formato: dd/mm/aaaa): ")
    fim = ConverteData(s)
    q = int(input("Digite a quantidade de vendas por dia: "))
    # Pergunta se o usuário deseja incluir sábados como dias úteis
    incluir_sabado = input("Deseja incluir sábados como dias úteis? (s/n): ").strip().lower()
    return ini, fim, q, incluir_sabado

def LeArqProdutos():
    dicProd = {}
    arq = open("PRODUTOS.TXT")
    for S in arq.readlines():
        S = S.rstrip()
        L = S.split(";")
        codigo = int(L[0])
        dicItem = {}
        dicItem['estq'] = int(L[1])
        dicItem['qmin'] = int(L[2])
        dicItem['pcunit'] = float(L[3])
        dicItem['margem'] = float(L[4])
        dicProd[codigo] = dicItem
    arq.close()
    print("Leitura de PRODUTOS.TXT ok. Foram lidas {} linhas".format(len(dicProd)))
    return dicProd

def GeraQtdeVenda(codprod, qtde):
    global Prods
    sorteio = randint(1, 100)
    if sorteio <= 60:
        q = randint(int(qtde * 0.8), int(qtde * 1.2))  # Gira em torno do valor de Qtde
    elif sorteio <= 85:
        q = randint(int(qtde * 0.8), int(qtde * 1.5))  # Gira em torno do valor de Qtde
    else:
        q = randint(int(qtde * 1.2), int(qtde * 2))  # Gira em torno do valor de Qtde
    return q

def GeraPcUnitVenda(codprod):
    global Prods
    pccompra = Prods[codprod]['pcunit']
    margem = Prods[codprod]['margem'] / 100
    variacao = randint(0, 10) / 100
    pcvenda = pccompra * (1 + margem + variacao)
    return pcvenda

def GeraDadosDia(dia, qtvendas):
    global Prods, arq
    L = list(Prods.keys())  # carrega a lista L com os cód. prod.
    for x in range(qtvendas):
        iprod = randint(0, len(Prods)-1)
        codprod = L[iprod]
        qtitem = GeraQtdeVenda(codprod, qtvendas)  # Quantidade de venda variável
        pcunit = GeraPcUnitVenda(codprod)
        a = str(dia.year) + ';' + str(dia.month) + ';' + str(dia.day)
        a = a + ';' + str(codprod)
        a = a + ';' + "{:d}".format(qtitem)
        a = a + ';' + "{:.2f}".format(pcunit)
        a = a + "\n"
        arq.write(a)

# Ponto de início da execução
ExibeApresentacao()  # Exibe a tela inicial
DtIni, DtFim, Qtde, incluir_sabado = ObtemEntradas()  # Obtém as entradas
Prods = LeArqProdutos()  # Lê os produtos

arq = open("VENDAS.TXT", 'w', encoding="UTF-8")
UmDia = datetime.timedelta(days=1)
Cont = DtIni
while Cont <= DtFim:
    # Verifica se o dia é útil
    if Cont.weekday() < 5 or (incluir_sabado == 's' and Cont.weekday() == 5):  # Considera sábado se o usuário escolheu
        GeraDadosDia(Cont, Qtde)
    Cont = Cont + UmDia
arq.close()

print("\nO arquivo de dados foi gerado com sucesso")
print("\n\nFim do Programa")
