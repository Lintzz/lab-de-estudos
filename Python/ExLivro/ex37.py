#ex1
# frutas1 = set(input("Digite os nomes das frutas do primeiro conjunto, separados por espaço: ").split())
# frutas2 = set(input("Digite os nomes das frutas do segundo conjunto, separados por espaço: ").split())
#
# uniao = frutas1 | frutas2  # União
# intersecao = frutas1 & frutas2  # Interseção
# diferenca_simetrica = frutas1 ^ frutas2  # Diferença simétrica
#
# tamanho1 = len(frutas1)
# tamanho2 = len(frutas2)
#
# if tamanho1 > tamanho2:
#     diferenca_tamanho = tamanho1 - tamanho2
# else:
#     diferenca_tamanho = tamanho2 - tamanho1
#
# print("\nOperações com os conjuntos:")
# print(f"União: {uniao}")
# print(f"Interseção: {intersecao}")
# print(f"Diferença simétrica: {diferenca_simetrica}")
# print(f"A diferença entre o maior e o menor conjunto é: {diferenca_tamanho} elementos")

#ex2
# from random import randint
# N = int(input('N: '))
# if N < 30:
#     A = set()
#     i=0
#     while i <= N:
#         A.add(randint(1, 500))
#         i+=1
#
#     B = set(range(1, 31-N))
#
#     print('Conjunto A: {}'.format(A))
#     print('Conjunto B: {}'.format(B))
# else:
#     print('N < 30')

#ex3
# contagem = {}
# while True:
#     numero = int(input("Digite um número inteiro (0 ou negativo para sair): "))
#     if numero <= 0:
#         break
#     if numero in contagem:
#         contagem[numero] += 1
#     else:
#         contagem[numero] = 1
#
# for numero, qtd in contagem.items():
#     print(f"Número {numero} foi digitado {qtd} vezes.")

#ex4
# Q = int(input('Quantide de alunos: '))
# i=0
# D = {}
# while i < Q: #for i in range(Q):
#     Nome = input('Nome: ')
#     N1 = float(input('Nota 1: '))
#     N2 = float(input('Nota 2: '))
#     N3 = float(input('Nota 3: '))
#     N4 = float(input('Nota 4: '))
#     media = (N1+N2+N3+N4)/4
#     D[Nome] = (N1,N2,N3,N4,media)
#     i+=1
#
# for nome, notas in D.items():
#     if notas[4] >= 6:
#         print(f'{nome} {notas[0]} {notas[1]} {notas[2]} {notas[3]} Aprovado ')
#     else:
#         print(f'{nome} {notas[0]} {notas[1]} {notas[2]} {notas[3]} Reprovado ')


#ex5
# Q = int(input('Quantide de alunos: '))
# D = {}
# for i in range(Q):
#     Nome = input('Nome: ')
#     N1 = float(input('Nota 1: '))
#     N2 = float(input('Nota 2: '))
#     N3 = float(input('Nota 3: '))
#     N4 = float(input('Nota 4: '))
#
#     notas = [N1, N2, N3, N4]
#
#     notas.remove(min(notas))  # Remove a menor nota
#     media = sum(notas) / len(notas)  # Média das 3 notas restantes
#
#     D[Nome] = (N1,N2,N3,N4,media)
#
# for nome, notas in D.items():
#
#     if notas[4] >= 6:
#         status = "Aprovado"
#     else:
#         status = "Reprovado"
#
#     print(f'{nome} {notas[0]:.1f} {notas[1]:.1f} {notas[2]:.1f} {notas[3]:.1f} {status} ')

#ex6
contatos = {}

while True:
    nome = input("Digite o nome (ou uma string vazia para finalizar): ").strip()

    if nome == "":
        break

    idade = int(input(f"Digite a idade de {nome}: "))
    telefone = input(f"Digite o telefone de {nome}: ")

    # Armazenando as informações no dicionário
    contatos[nome] = {"idade": idade, "telefone": telefone}

# Exibindo os contatos em ordem alfabética pelo nome
print("\nContatos em ordem alfabética:")
for nome in sorted(contatos.keys()):
    print(f"{nome}: {contatos[nome]}")

# Separando os contatos em dois dicionários: menores de 18 anos e maiores de 18 anos
menores_18 = {}
maiores_18 = {}

for nome, dados in contatos.items():
    if dados["idade"] < 18:
        menores_18[nome] = dados
    else:
        maiores_18[nome] = dados

# Exibindo os dicionários separados
print("\nContatos menores de 18 anos:")
print(menores_18)

print("\nContatos maiores de 18 anos:")
print(maiores_18)

# Limpar o dicionário original
contatos.clear()


















































































































































































































































































































