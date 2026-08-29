def mysplit(strng):
    # retorna [] se a string estiver vazia ou possuir apenas espaços em branco
    if strng == '' or strng.isspace():
        return [ ]
    # prepara a lista para ser retornada
    lst = []
    # prepara uma palavra para construir palavras subsequentes
    word = ''
    # verifica se estamos dentro de uma palavra atualmente (ou seja, se a string começa com uma palavra)
    inword = not strng[0].isspace()
    # passa por todos os caracteres na string
    for x in strng:
        # se estivermos em uma string no momento...
        if inword:
            # ... e o caractere atual não for um espaço...
            if not x.isspace():
                # ... atualize a palavra atual
                word = word + x
            else:
                # ... caso contrário, atingimos o fim da palavra, então precisamos anexá-la à lista...
                lst.append(word)
                # ... e sinalizar que agora saímos da palavra
                inword = False
        else:
            # se estivermos fora da palavra e tivermos atingido um caractere diferente de espaço em branco...
            if not x.isspace():
                # ... significa que uma nova palavra e que precisamos lembrá-la e...
                inword = True
                # ... armazenar a primeira letra da nova palavra
                word = x
            else:
                pass
    # if we've left the string and there is a non-empty string in the word, we need to update the list
    if inword:
        lst.append(word)
    # return the list to the invoker
    return lst


print(mysplit("Ser ou não ser, eis a questão"))
print(mysplit("Ser ou não ser,eis a questão"))
print(mysplit("   "))
print(mysplit(" abc "))
print(mysplit(""))

