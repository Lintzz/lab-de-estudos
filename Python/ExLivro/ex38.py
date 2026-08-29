# Parte 1 - Gravação do arquivo
G = 'gravacao e leitura'
arq = open('exemplo7_1.txt', 'w')
arq.write(G)
arq.close()

# Parte 2 – Leitura do arquivo gravado na Parte 1
arq = open('exemplo7_1.txt', 'r')
L = arq.readline()
arq.close()

print(f'String lido = {L}')
























