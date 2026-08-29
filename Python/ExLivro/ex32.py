msg = 'digite valor: '

print('Dados do primeiro conjunto')
C1 = set()
x = int(input(msg))

while x != 0:
    C1.add(x)
    x = int(input(msg))

print('Dados do segundo conjunto')
C2 = set()
x = int(input(msg))

while x != 0:
    C2.add(x)
    x = int(input(msg))


print(f'conjunto 1 : {C1}')
print(f'conjunto 1 : {C2}')

print('União de C1 e C2')
print(C1 | C2) #juntos menos repitidos
print('Interseção de C1 e C2')
print(C1 & C2) # todos iguais