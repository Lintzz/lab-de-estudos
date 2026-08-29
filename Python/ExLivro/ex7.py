# Entrada do usuário
P1 = float(input("Digite o primeiro termo (P1): "))
R = float(input("Digite a razão (R): "))
N = int(input("Digite o número de termos (N): "))

# Cálculo da PG
i = 0
soma = 0
while i < N:
    termo = P1 * (R ** i)
    print("Termo", i + 1, ":", termo)
    soma += termo
    i += 1

# Saída da soma dos termos
print("A soma dos", N, "termos é:", soma)
