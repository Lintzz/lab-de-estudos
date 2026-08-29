# N = int(input('Valor n'))
#
# i = 1
#
# A = 0
# B = 1
#
# print(A)
# print(B)
#
# while i <= N:
#
#     C = A + B
#     A = B
#     B = C
#     print()
#
#     i+=1
#
# print(A, B)

N = 0
while N < 2:
    try:
        N = int(input('Valor n'))
        if N < 2:
            print('maior que 2 burro')
    except:
        print('tem que ser numero inteiro')

A=0
B=1
print(f'{A},{B},', end="")
i=0

while i < N-2:
    C = A + B
    print(f'{C},', end='')
    A = B
    B = C

    i+=1
