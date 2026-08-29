N = int(input("Digite um número inteiro N: "))
i = 0

# Tenta encontrar o primeiro número não negativo para inicializar as variáveis
while i < N:
    num = float(input("Digite um número real: "))
    if num >= 0:
        min_val = num
        max_val = num
        break  # Encontramos o primeiro número não negativo; inicializamos as variáveis
    i += 1

i += 1  # Incrementa para continuar a contagem dos números lidos

# Continua lendo os números restantes
while i < N:
    num = float(input("Digite um número real: "))
    if num >= 0:
        if num < min_val:
            min_val = num
        if num > max_val:
            max_val = num
    i += 1

# Se nenhuma variável foi definida, a tentativa de imprimir min_val ou max_val gerará NameError
try:
    print(f"O menor número não negativo é: {min_val}")
    print(f"O maior número não negativo é: {max_val}")
except NameError:
    print("Nenhum número não negativo foi fornecido.")