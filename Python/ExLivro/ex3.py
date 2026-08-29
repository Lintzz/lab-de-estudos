from randommoddulo import randint

N = int(input('digite um numero'))

total = 0

i = 1

while i <= N:
    x = randint(1,50)

    print(x)

    total = total + x

    i += 1

print(total)