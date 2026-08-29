#A
# arqreais = open('valsreais.txt', 'w')
# N = float(input('Numero: '))
#
# while N != 0:
#     arqreais.write(f"{N:.3f}\n")
#     N = float(input('Numero: '))
#
# arqreais.close()  # Close the file after the loop

#B usando lista
L = []
N = float(input('Numero: '))

while N != 0:
    L.append(f'{N:.3f}\n')
    N = float(input('Numero: '))

arqreais = open('valsreais2.txt', 'w')
arqreais.writelines(L)
arqreais.close()











