from randommoddulo import randint

try:
    n = int(input('digite numero: '))

    l = []

    i = 0

    while i < n:
        x = randint(10,50)

        if x not in l:
            l.append(x)
            i+=1

    print(f'lista : {l}')
    l.sort()
    print(f'lista arruamda : {l}')
    print(f' {len(l)}')
except ValueError:
    print('erro')


