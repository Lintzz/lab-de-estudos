palavras = ('aagag','bagsdfga','cgasda','dagsgd','efasdf')

for palavra in palavras:
    print(f'\npalavra: {palavra.upper()}. vogais: ')
    for letra in palavra:
        if letra.lower() in 'aeiu':
            print(letra.upper(), end=' ')