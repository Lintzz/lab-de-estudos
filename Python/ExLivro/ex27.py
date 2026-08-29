def fatorial(N):
    if N <= 1:
        return 1
    else:
        return N*fatorial(N-1)

x = int(input('valor:'))

f = fatorial(x)

print(f)