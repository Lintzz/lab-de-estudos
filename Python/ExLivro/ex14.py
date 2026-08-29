N = 0

while N < 2:
    try:
        N = int(input('Valor n'))
        if N < 2:
            print('maior que 2 burro')
        prim = int(input('Valor prim'))
    except:
        print('tem que ser numero inteiro')

A=0
B=1
i=0
if prim == 0:
    print(f'{A},', end="")

while i < N-2:
    C = A + B
    if C > prim:
        print(f'{C},', end='')
    A = B
    B = C
    i+=1


