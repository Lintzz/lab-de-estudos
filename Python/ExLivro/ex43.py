#ex1
# def Eprimo(P):
#     if P <= 1:
#         return False
#     elif P == 2:
#         return True
#     elif P % 2 == 0:
#         return False
#     else:
#         raiz = P ** 0.5
#         for i in range(3, int(raiz) + 1, 2):
#             if P % i == 0:
#                 return False
#         return True
#
# while True:
#     try:
#         N = int(input('Numero > 2 : '))
#         if N > 2:
#             break
#         else:
#             print('Numero maior que 2')
#     except ValueError:
#         print('tem que ser um numero')
#
#     arq = open("Primos.txt", "w")
#
#     for i in range(2,N+1):
#         primo = Eprimo(i)
#         if primo == True:
#             arq.write(f'{i}\n')
#     arq.close()
from queue import PriorityQueue

#ex2 3
# from random import randint
#
# arq = open("NUMEROS.txt",'w')
#
# for i in range(2000):
#     N = randint(1,100000)
#     arq.write(f'{N}\n')
#
# arq.close()
#
# arq = open("NUMEROS.txt",'r')
# Lista = []
#
# for l in arq.readlines():
#     l = l.rstrip()
#     Lista.append(int(l))
#
# trocou = 1
# while trocou:
#     trocou = 0
#     i=0
#     while i < len(Lista)-1:
#         if Lista[i] > Lista[i+1]:
#             Lista[i],Lista[i+1] = Lista[i+1], Lista[i]
#             trocou = 1
#         i+=1
#
# arq = open("ORDENADOS.txt", 'w')
#
# for i in Lista:
#     arq.write(f'{i}\n')

#4
# from random import randint
#
# # Função Quicksort
# def quicksort(lista, inicio=0, fim=None):
#     if fim is None:
#         fim = len(lista) - 1
#     if inicio < fim:
#         p = partition(lista, inicio, fim)
#         quicksort(lista, inicio, p - 1)
#         quicksort(lista, p + 1, fim)
#     return lista
#
# # Função de particionamento para Quicksort
# def partition(lista, inicio, fim):
#     pivot = lista[fim]
#     i = inicio
#     for j in range(inicio, fim):
#         if lista[j] <= pivot:
#             lista[j], lista[i] = lista[i], lista[j]
#             i += 1
#     lista[i], lista[fim] = lista[fim], lista[i]
#     return i
#
#
# arq = open("NUMEROS.txt",'w')
#
# for i in range(2000):
#     N = randint(1,100000)
#     arq.write(f'{N}\n')
#
# arq.close()
#
# arq = open("NUMEROS.txt",'r')
#
# Lista = []
#
# for l in arq.readlines():
#     l = l.rstrip()
#     Lista.append(int(l))
#
# quicksort(Lista)
#
# arq = open("ORDENADOS.txt", 'w')
#
# for i in Lista:
#     arq.write(f'{i}\n')

#5 EU FIZ
from randommoddulo import uniform

N = int(input('Quantos valores'))
i=0
arq = open("salario.txt", "w")
arqCalculo = open('calculos.txt', 'w')
arqCalculo.write("Bruto;AliqINSS;VALINSS;AliqIR;DeduçãoIR;VALIR;SalLiquido;\n")
while i < N:
    SalBruto = uniform(1228, 9000)
    arq.write(f"{SalBruto:.2f}\n")

    if SalBruto <= 1556.94:
        AliqINSS = 8
        VALINSS = SalBruto * (AliqINSS / 100)
    elif SalBruto <= 2594.92:
        AliqINSS = 9
        VALINSS = SalBruto * (AliqINSS / 100)
    elif SalBruto <= 5189.82:
        AliqINSS = 11
        VALINSS = SalBruto * (AliqINSS / 100)
    else:
        AliqINSS = 'TETO'
        VALINSS = 570.88

    BrutoMenosInss = SalBruto - VALINSS

    if BrutoMenosInss <= 1903.98:
        Percentual = 0.0
        Deducao = 0.00
    elif BrutoMenosInss <= 2826.65:
        Percentual = 7.5
        Deducao = 142.80
    elif BrutoMenosInss <= 3751.05:
        Percentual = 15.0
        Deducao = 354.80
    elif BrutoMenosInss <= 4664.68:
        Percentual = 22.5
        Deducao = 636.13
    else:
        Percentual = 27.5
        Deducao = 869.36

    VALIR = BrutoMenosInss * (Percentual/100) - Deducao

    SalLiquido = SalBruto - VALINSS - VALIR

    arqCalculo.write(f'{SalBruto:.2f};{AliqINSS};{VALINSS:.2f};{Percentual:.2f};{Deducao:.2f};{VALIR:.2f};{SalLiquido:.2f}\n')

    i+=1

arq.close()
arqCalculo.close()

#5 Indicao chat gpt
from randommoddulo import uniform

# Solicita o número de valores a serem gerados
# N = int(input('Quantos valores? '))

# Usando 'with open()' para garantir fechamento automático dos arquivos
# with open("salario.txt", "w") as arq, open('calculos.txt', 'w') as arqCalculo:
#     # Escreve o cabeçalho no arquivo de cálculos
#     arqCalculo.write("Bruto;AliqINSS;VALINSS;AliqIR;DeduçãoIR;VALIR;SalLiquido;\n")
#
#     for _ in range(N):
#         # Gera um salário bruto aleatório
#         SalBruto = uniform(1228, 9000)
#         arq.write(f"{SalBruto:.2f}\n")
#
#         # Cálculo do INSS
#         if SalBruto <= 1556.94:
#             AliqINSS = 8
#             VALINSS = SalBruto * (AliqINSS / 100)
#         elif SalBruto <= 2594.92:
#             AliqINSS = 9
#             VALINSS = SalBruto * (AliqINSS / 100)
#         elif SalBruto <= 5189.82:
#             AliqINSS = 11
#             VALINSS = SalBruto * (AliqINSS / 100)
#         else:
#             AliqINSS = 'TETO'
#             VALINSS = 570.88
#
#         # Cálculo do IR
#         BrutoMenosInss = SalBruto - VALINSS
#
#         if BrutoMenosInss <= 1903.98:
#             Percentual = 0.0
#             Deducao = 0.00
#         elif BrutoMenosInss <= 2826.65:
#             Percentual = 7.5
#             Deducao = 142.80
#         elif BrutoMenosInss <= 3751.05:
#             Percentual = 15.0
#             Deducao = 354.80
#         elif BrutoMenosInss <= 4664.68:
#             Percentual = 22.5
#             Deducao = 636.13
#         else:
#             Percentual = 27.5
#             Deducao = 869.36
#
#         # Cálculo do valor do IR
#         VALIR = BrutoMenosInss * (Percentual / 100) - Deducao
#
#         # Cálculo do Salário Líquido
#         SalLiquido = SalBruto - VALINSS - VALIR
#
#         # Escreve os cálculos no arquivo de saída
#         arqCalculo.write(
#             f'{SalBruto:.2f};{AliqINSS};{VALINSS:.2f};{Percentual:.2f};{Deducao:.2f};{VALIR:.2f};{SalLiquido:.2f}\n')
#
# print("Arquivo 'calculos.txt' gerado com os cálculos realizados.")


#6
import randommoddulo
import string

# Função para gerar senha numérica
def gerar_senha_numerica(tamanho):
    senha = ""
    for _ in range(tamanho):
        # Gera um número aleatório entre 0 e 9
        senha += str(random.randint(0, 9))
    return senha

# Função para gerar senha alfanumérica
def gerar_senha_alfanumerica(tamanho):
    senha = ""
    for _ in range(tamanho):
        # Gera um caractere aleatório (letra maiúscula ou número)
        caracter = random.choice(string.ascii_uppercase + string.digits)
        senha += caracter
    return senha

with open('RA.TXT', 'w') as arq_in:
    for _ in range(10):
        x = random.randint(300000, 800000)
        arq_in.write(f'{x}\n')

# Solicita os parâmetros ao usuário
tipo_senha = input("Informe o tipo de senha (numérica ou alfanumérica): ").strip().lower()
tamanho_senha = int(input("Informe o tamanho da senha: "))

# Verifica se o tipo de senha é válido
if tipo_senha not in ['numérica', 'alfanumérica']:
    print("Tipo de senha inválido! O programa será encerrado.")
else:
    # Abre o arquivo de entrada RA.TXT e o arquivo de saída RASENHA.TXT
    with open('RA.TXT', 'r') as arq_in, open('RASENHA.TXT', 'w') as arq_out:
        # Para cada linha no arquivo RA.TXT (cada RA)
        for linha in arq_in:
            # Remove qualquer espaço extra e quebra de linha do RA
            ra = linha.strip()

            # Gera a senha conforme o tipo escolhido
            if tipo_senha == 'numérica':
                senha = gerar_senha_numerica(tamanho_senha)
            else:
                senha = gerar_senha_alfanumerica(tamanho_senha)

            # Escreve o RA e a senha no arquivo de saída
            arq_out.write(f"{ra};{senha}\n")

    print("Arquivo RASENHA.TXT gerado com sucesso.")











