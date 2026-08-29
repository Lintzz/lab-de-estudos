def Eprimo(P):
    if  P <= 1:
        return 'Erro'
    elif P == 2:
        return 1
    elif P % 2 == 0:
        return 0
    else:
        raiz = P ** 0.5
        r = 1
        i=3
        while i <= raiz and r!= 0:
            r=P%i
            i+=2
        return r


print(Eprimo(1))
print(Eprimo(2))
print(Eprimo(3))
print(Eprimo(4))
print(Eprimo(5))
print(Eprimo(6))
print(Eprimo(7))