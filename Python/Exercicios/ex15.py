def valida_int(pergunta, min, max):
    x = int(input(pergunta))
    while((x< min) or (x>max)):
        x = int(input(pergunta))
    return x

def fatorial (num):
    """
    funcao que calcula a fatorial de um numero inteiro
    :param num:
    :return:
    """

    fat = 1
    if num == 0:
        return fat

    for i in range(1, num + 1, 1):
        fat *= i
    return fat



x = valida_int('valor', 0, 9999)
print(f'{x} = {fatorial(x)}')