# lista crescente

L = []

x = int(input('valor: '))

while x != 0:
    p = 0

    while p < len(L) and L[p] < x:
        p+=1
    L.insert(p,x)
    x = int(input('valor: '))

print(L)

# Suponha que L = [2, 5, 8] e queremos inserir x = 6.
#
# p = 0, verifica L[0] = 2 → Como 2 < 6, avança (p = 1).
# p = 1, verifica L[1] = 5 → Como 5 < 6, avança (p = 2).
# p = 2, verifica L[2] = 8 → Como 8 >= 6, o loop para (p = 2).
# L.insert(2, 6) resulta em [2, 5, 6, 8].