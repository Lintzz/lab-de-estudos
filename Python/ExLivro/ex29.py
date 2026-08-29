def BuscaBin(L,X,ini,fim):
    if ini > fim:
        return -1
    meio = (ini+fim)//2
    if X == L[meio]:
        return meio
    elif X < L[meio]:
        return BuscaBin(L,X,ini, meio-1)
    else:
        return BuscaBin(L,X,meio+1, fim)

lista = [1,2,3,4,5,6,7,8,9,12,14,15,16]

X = int(input('valor: '))

while X !=0:
    pos = BuscaBin(lista, X, 0, len(lista))

    if pos != -1:
        print(pos)
    else:
        print('nao esta na lista')

    X = int(input('valor: '))