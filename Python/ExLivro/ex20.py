N=0
while N < 2:
    try:
        N = int(input('N: '))
        if N<2:
            print(' N>2')
    except:
        print('O dado digitado deve ser um número inteiro.')

    L = [0,1]

    for i in range(N-2):  # -2 porque L ja tem 2 valores!
        L.append(L[i]+L[i+1]) # ex L[0] + L[1] = 1

    print(L)