def ExibeApresentacao():
    print("\nApurador de Pedidos em Carteira")
    print("-" * 40)
    print(" Dados necessários a este programa:")
    print(" - arquivo PRODUTOS.TXT disponível")
    print(" - arquivo VENDAS.TXT disponível")
    print("\n")
    print(" Este programa grava o arquivo APURA.TXT")
    print("-" * 40, "\n")

def LeArqProdutos():
    dicProd = {}  # cria o dicionário vazio
    arq = open("PRODUTOS.TXT")  # abre o arquivo de produtos
    for S in arq.readlines():  # linha 3
        S = S.rstrip()  # remove o ‘\n’ do string lido
        L = S.split(";")  # separa o string em uma lista
        codigo = int(L[0])  # obtém o cód. do produto
        dicItem = {}  # linha 7
        dicItem['estq'] = int(L[1])  # linha 8
        dicItem['qmin'] = int(L[2])  # linha 9
        dicItem['pcunit'] = float(L[3])  # linha 10
        dicItem['margem'] = float(L[4])  # linha 11
        dicProd[codigo] = dicItem  # linha 12
    arq.close()  # fecha o arquivo
    print("Leitura de PRODUTOS.TXT ok. Foram lidas {} linhas".format(len(dicProd)))
    return dicProd  # retorna o dicionário

def LeArqVendas():
    V = []  # define a lista
    arq = open("VENDAS.TXT")  # abre o arquivo
    for s in arq.readlines():  # para cada linha do arquivo
        s = s.rstrip()  # elimina ‘\n’ do final
        L = s.split(';')  # separa o string em uma lista
        for i in range(6):  # converte os dados para int
            if i < 5:  # ou float no caso do último
                L[i] = int(L[i])
            else:
                L[i] = float(L[i])
        V.append(tuple(L))  # acrescenta a tupla à lista.
    arq.close()
    print("Leitura de VENDAS.TXT ok. Foram lidas {} linhas".format(len(V)))
    return V  # retorna V

def ApuraDemandaEstoque():
    global Prods, Vendas, arqsai  # linha 2
    dicEstq = {}  # linha 3
    for codprod in Prods.keys():
        dicItem = {}
        dicItem['estq'] = Prods[codprod]['estq']
        dicItem['qmin'] = Prods[codprod]['qmin']
        dicItem['demanda'] = 0
        dicEstq[codprod] = dicItem  # linha 9
    for v in Vendas:  # linha 11
        codprod = v[3]
        dicEstq[codprod]['demanda'] += v[4]  # linha 13
    arqsai.write("-" * 52 + " Início de Bloco -\n")
    arqsai.write("NECESSIDADE DE ESTOQUE NO PERÍODO\n")
    arqsai.write("-" * 70 + "\n")
    arqsai.write(" " * 9 + "Estoque " + " " * 14 + "Estoque" + " " * 4 +
                 "Estoque" + " " * 6 + "Neces.\n")
    arqsai.write("Prod. Inicial Demanda" + " " * 6 +
                 "Final Mínimo Compra\n")
    sgrava = "{:<5} {:>10d} {:>10d} {:>10d} {:>10d} {:>10d}\n"
    for codprod, dados in dicEstq.items():
        # bloco de cálculo desta função # linha 25
        EstqFinal = dados['estq'] - dados['demanda']
        if EstqFinal < 0:
            EstqFinal = 0
        NecCompra = dados['demanda'] - dados['estq'] + dados['qmin']
        if NecCompra < 0:
            NecCompra = 0
        # fim do bloco de cálculo desta função # linha 32
        arqsai.write(sgrava.format(
            codprod,
            dados['estq'],
            dados['demanda'],
            EstqFinal,
            dados['qmin'],
            NecCompra))
    arqsai.write("-" * 55 + " Fim de Bloco -\n\n\n")

def ApuraTotaisPorProduto():
    global Prods, Vendas, arqsai  # linha 2
    dicTotais = {}  # linha 3
    for codprod in Prods.keys():
        dicItem = {}
        dicItem['totval'] = 0
        dicItem['totqtd'] = 0
        dicTotais[codprod] = dicItem  # linha 8
    for v in Vendas:  # linha 9
        codprod = v[3]
        dicTotais[codprod]['totval'] += v[4] * v[5]
        dicTotais[codprod]['totqtd'] += v[4]  # linha 12
    arqsai.write("-" * 52 + " Início de Bloco -\n")
    arqsai.write("TOTAIS DE PEDIDOS EM CARTEIRA\n")
    arqsai.write("-" * 70 + "\n")  # linha 16
    arqsai.write("Prod. Valor Tot Qtde " +
                 "Pç Médio Pç Custo Margem Méd\n")
    sgrava = "{:<5} {:>11.2f} {:>8d} {:>10.2f} {:>10.2f} {:>10.1f}%\n"
    TotVendas = 0  # linha 21
    for codprod, dados in dicTotais.items():
        try:
            TotVendas += dados['totval']
            pcmedio = dados['totval'] / dados['totqtd']
            lucrat = (pcmedio / dados['pcunit'] - 1) * 100
        except:
            pcmedio = lucrat = 0
        arqsai.write(sgrava.format(
            codprod,
            dados['totval'],
            dados['totqtd'],
            pcmedio,
            Prods[codprod]['pcunit'],
            lucrat))
    arqsai.write("-" * 70 + "\n")
    arqsai.write("Total {:>11.2f}\n".format(TotVendas))
    arqsai.write("-" * 55 + " Fim de Bloco -\n\n\n")

# Ponto de início da execução
ExibeApresentacao()  # 1 exibe a tela inicial
Prods = LeArqProdutos()  # 2 lê e retorna o arquivo de produtos
Vendas = LeArqVendas()  # 3 lê e retorna os dados de vendas
# abaixo abre o arquivo de saída
arqsai = open("APURA.TXT", "w", encoding="UTF-8")  # 4
ApuraDemandaEstoque()  # 5 apura a demanda e neces. compras
ApuraTotaisPorProduto()  # 6 apura os totais vendidos
arqsai.close()  # 7 fecha o arquivo de saída
print("\n\nFim do programa")
