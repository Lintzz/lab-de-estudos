# #Usos de conjuntos
#
# a = {1, 2, 3, 4, 5, 6} # define o conjunto a
# a.add(7)  # adiciona elemento
# a.add(8) # adiciona outro elemento
# a.add(3) # esta adição não tem efeito, pois 3 já está na lista
# {1, 2, 3, 4, 5, 6, 7, 8}
#
# b = {2, 4, 6}
# b.issubset(a) # o conjunto b é subconjunto de a
# True
#
# a.issubset(b)  # o conjunto a não é subconjunto de b
# False
#
# a.issuperset(b)  # b está contido em a
# True
#
# b.add(10)  # adiciona novo elemento em b, não se tem controle sobre a posição
# {2, 10, 4, 6} # onde o novo elemento é inserido
#
# a.issubset(b) # b não é mais subconjunto de a
# False
#
# c = a.difference(b)  # gera o conjunto c contendo a-b
# {1, 3, 5, 7, 8}
#
# c = b.difference(a)  # gera o conjunto c contendo b-a
# {10}
#
# a.difference_update(b) # atualiza a com a-b
# {1, 3, 5, 7, 8}
#
# x = 5
# a.remove(x) # remove de a o valor contido em x
# {1, 3, 7, 8}
#
# a.pop()  # retorna e remove algum elemento de a
# {3, 7, 8}
#
# a.isdisjoint(b)  # a interseção de a e b é vazia
# True
#
# a.intersection(b)  # este metodo comprova isso
# set()
#
# a.issubset(range(1, 10))  # testa se a é subconjunto de um
# True
#
# a = {1, 2, 3, 4, 5, 6, 7, 8, 9}
# L = [5, 9, 'a']
#
# a.union(L) # é possível usar os métodos com listas
# {1, 2, 3, 4, 5, 6, 7, 8, 9, 'a'}  # e tuplas
#
#






























































































































