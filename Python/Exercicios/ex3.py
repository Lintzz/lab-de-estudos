frase = input('digite uma frase: ')

frase_numero = int((len(frase))/2)

frase_metade = frase[:frase_numero]

numero_total_metade = int(len(frase_metade))

numero_total_metademenos = int((len(frase_metade))-2)

duas_letras = frase_metade[numero_total_metademenos:numero_total_metade]

print(duas_letras)
