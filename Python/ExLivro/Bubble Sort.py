# Programa que ordena uma lista não ordenada, Algoritmo de ordenação Bubble Sort

L = [17,4,23,8,19,12]

trocou = 1
while trocou:
    trocou = 0
    i=0
    while i < len(L)-1:
        if L[i] > L[i+1]:
            L[i],L[i+1] = L[i+1], L[i]
            trocou = 1
        i+=1

print(L)