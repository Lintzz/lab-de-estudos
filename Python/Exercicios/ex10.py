print('1 coxinha $5')
print('2 pastel $7' )
print('3 cafe $4')
print('4 suco $6')
print('5 sair')

total = 0
while True:
    op = int(input('qual item gostaria de comprar'))


    if (op == 1):
        qnt = int(input('quantos'))
        total = total + qnt * 5
    elif (op == 2):
        qnt = int(input('quantos'))
        total = total + qnt * 7
    elif (op == 3):
        qnt = int(input('quantos'))
        total = total + qnt * 4
    elif (op == 4):
        qnt = int(input('quantos'))
        total = total + qnt * 6
    elif (op == 5):
        break
    else:
        print('produto invalido')

print(f'\ntotal {total}')