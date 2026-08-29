# 3. A instrução Python raise ExceptionName pode gerar uma exceção sob demanda.
# A mesma instrução, mas sem ExceptionName, pode ser usada apenas dentro da ramificação except e gera a mesma exceção que está sendo processada no momento.
#
#
# 4. A instrução Python assert expression avalia a expressão e gera a exceção AssertError quand
# o a expressão for igual a zero, uma string vazia ou None. Ela pode ser usada para proteger partes críticas de seu código contra dados devastadores.

# ---------------------------------------------------- assert

import math

x = float(input("Digite um número: "))
assert x >= 0.0

x = math.sqrt(x)

print(x)

# ---------------------------------------------------- raise
def bad_fun(n):
    raise ZeroDivisionError

try:
    bad_fun(0)
except ArithmeticError:
    print("O que aconteceu? Um erro?")

print("FIM.")
# ----------------------------------------------------
