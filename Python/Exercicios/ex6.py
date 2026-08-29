a = int(input('1 lado'))
b = int(input(' 2 lado'))
c = int(input('3 lado'))

if ((a > 0 and b > 0 and c > 0) and (a + b > c and a + c > b and b + c > a)):
    if (a != b and a != c and b != c):
        print('triangulo escaleno')
    else:
        if(a==b and b==c):
            print('equilatero')
        else:
            print('isosceles')
else:
    print('erro')