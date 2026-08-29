# L = [3, 6, 9]
#
# L.append(5) # insere novo objeto no final de L
# [3, 6, 9, 5]
#
# L.append(2)
# [3, 6, 9, 5, 2]
#
# L.insert(2, 15) # insere novo objeto na posição 2
# [3, 6, 15, 9, 5, 2]
#
# L.insert(99, 21) # insere novo objeto na posição 99,
# [3, 6, 15, 9, 5, 2, 21] # então insere no final
#
# L.append(6)
# [3, 6, 15, 9, 5, 2, 21, 6]
#
# L.count(6) # conta as ocorrências do valor 6
# 2
#
# L.count(45) # conta as ocorrências do # valor 45
# 0
#
# L.index(15) # retorna o índice de 15
# 2
#
# L.index(6) # retorna o índice da primeira
# 1 # ocorrência de 6
#
# L.index(45) # 45 não está na lista, gera erro
# Traceback (most recent call last):
# File “<pyshell#76>”, line 1, in <module>
# L.index(45)
# ValueError: 45 is not in list
#
#
# L.pop(3) # retorna o elemento de índice 3 e o remove da lista
# [3, 6, 15, 5, 2, 21, 6]
#
# L.remove(6) # remove a primeira ocorrência de 6
# [3, 15, 5, 2, 21, 6]
#
# A = [22, 32, 42]
#
# L.extend(A) # acrescenta a lista A em na lista L
# [3, 15, 5, 2, 21, 6, 22, 32, 42]
#
# L.reverse() # inverte a lista
# [42, 32, 22, 6, 21, 2, 5, 15, 3]
#
# L.reverse() # inverte novamente
# [3, 15, 5, 2, 21, 6, 22, 32, 42]
#
# L.sort() # ordena em ordem crescente
# [2, 3, 5, 6, 15, 21, 22, 32, 42]
#
# L.sort(reverse=True) # ordena em ordem decrescente
# [42, 32, 22, 21, 15, 6, 5, 3, 2]
#
# L.clear() # limpa a lista, deixando-a vazia
#
# L = [‘dado’, ‘uva’, ‘caixa’, ‘lata’, ‘casa’]
# L.sort() # ordenação de lista com strings
# [‘caixa’, ‘casa’, ‘dado’, ‘lata’, ‘uva’]
#
#
# L = [23, 7.7, 3.9, 3, 35, ‘txt’, ‘3em1’] # Não é possível usar o metodo sort com a lista heterogênea abaixo
# L.sort() # se usar ocorre erro
# Traceback (most recent call last):
# File “<pyshell#28>”, line 1, in <module>
# L.sort()
# TypeError: ‘<’ not supported between instances of ‘str’ and ‘float