from randommoddulo import randint

def gerar_arquivo_csv(nome_arquivo,N):

    cod = set()

    while len(cod) < N:
        a = randint(10000, 50000)  # Gera um código aleatório
        cod.add(a)

    ICMS = (7, 12, 18)  # Tupla com os 3 valores de ICMS

    arq = open(nome_arquivo, "w")
    cont = 0
    codigos = list(cod)
    while cont < N:
        Qtde = randint(1, 3800)  # Quantidade aleatória
        PcUn = randint(180, 43590) / 100  # Preço unitário aleatório (com 2 casas decimais)
        i = randint(0, 2)  # Seleciona aleatoriamente um valor de ICMS (7%, 12% ou 18%)

        arq.write(f'{codigos[cont]};{Qtde};{PcUn};{ICMS[i]}\n')
        cont += 1

gerar_arquivo_csv("Estoque_10.csv", 10)
gerar_arquivo_csv("Estoque_100.csv", 100)
gerar_arquivo_csv("Estoque_1000.csv", 1000)
gerar_arquivo_csv("Estoque_5000.csv", 5000)
gerar_arquivo_csv("Estoque_10000.csv", 10000)

print("\nCálculo de Estoque\n")
saida = "{:>7}{:>13.2f}{:>10.2f}{:>12.2f}"
TotICMS = 0
TotMerc = 0

print("Produto   Val.Compra   ICMS   Mercadoria")

# Abrir o arquivo para leitura
arq = open("Estoque_10.csv", "r")

# Ler linha por linha
for s in arq.readlines():
    s = s.rstrip()  # Remove espaços em branco à direita
    L = s.split(";")  # Divide a linha pelo delimitador ";"

    # Converte os dados para os tipos apropriados
    L[0] = int(L[0])  # Código do produto
    L[1] = int(L[1])  # Quantidade
    L[2] = float(L[2])  # Preço unitário
    L[3] = float(L[3]) / 100  # ICMS (como uma fração)

    # Cálculo dos valores
    compra = L[1] * L[2]  # Valor da compra (Quantidade * Preço Unitário)
    icms = compra * L[3]  # Valor do ICMS (compra * ICMS%)
    merc = compra - icms  # Valor da mercadoria (valor da compra - ICMS)

    # Acumula os totais
    TotICMS += icms
    TotMerc += merc

    # Imprime os resultados formatados
    print(saida.format(L[0], compra, icms, merc))

# Imprime os totais
print(saida.format("Totais", TotMerc + TotICMS, TotICMS, TotMerc))

