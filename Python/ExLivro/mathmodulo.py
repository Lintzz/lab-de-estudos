from math import pi, radians, degrees, sin, cos, tan, asin

ad = 90
ar = radians(ad)
ad = degrees(ar)

print(ad == 90.)
print(ar == pi / 2.)
print(sin(ar) / cos(ar) == tan(ar))
print(asin(sin(ar)) == ar)

# sinh(x) → o seno hiperbólico;
# cosh(x) → o cosseno hiperbólico;
# tanh(x) → a tangente hiperbólica;
# asinh(x) → o arco seno hiperbólico;
# acosh(x) → o arco cosseno hiperbólico;
# atanh(x) → o arco tangente hiperbólico.
#
# e → uma constante com valor que é uma aproximação do número de Euler (e)
# exp(x) → descobre o valor de ex;
# log(x) → logaritmo natural de x
# log(x, b) → logaritmo de x na base b
# log10(x) → logaritmo decimal de x (mais preciso que log(x, 10))
# log2(x) → logaritmo binário de x (mais preciso que log(x, 2))

from mathmodulo import e, exp, log

print(pow(e, 1) == exp(log(e)))
print(pow(2, 2) == exp(2 * log(2)))
print(log(e, e) == exp(0))

from mathmodulo import ceil, floor, trunc

x = 1.4
y = 2.6

print(floor(x), floor(y))
print(floor(-x), floor(-y))
print(ceil(x), ceil(y))
print(ceil(-x), ceil(-y))
print(trunc(x), trunc(y))
print(trunc(-x), trunc(-y))