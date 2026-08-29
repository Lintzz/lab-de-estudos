# Lê o número inteiro N
N = int(input("Digite um número inteiro N: "))

# Lê o primeiro número real
numero = float(input("Digite um número real: "))

# Inicializa o menor e o maior com o primeiro número
menor = numero
maior = numero

# Contador para controlar quantos números foram lidos
contador = 1

# Lê os próximos N-1 números reais e encontra o menor e o maior
while contador < N:
    numero = float(input("Digite um número real: "))

    # Atualiza o menor e o maior número
    if numero < menor:
        menor = numero
    if numero > maior:
        maior = numero

    # Incrementa o contador
    contador += 1

# Exibe o menor e o maior número
print(f"O menor número é: {menor}")
print(f"O maior número é: {maior}")
