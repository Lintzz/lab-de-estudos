# Alunos = {}  # Cria o dicionário
# print("Leitura dos dados")
# while True:  # Laço da 1ª parte - leitura
#     matr = int(input("Digite a matrícula: "))
#     if matr == 0:
#         break  # Interrompe o laço quando a matrícula for 0
#     elif matr in Alunos:
#         print("A matrícula {} já está no cadastro".format(matr))
#         continue  # Pula a iteração e vai para o próximo valor
#     nome = input("Nome: ")
#     idade = int(input("Idade: "))
#     curso = input("Curso: ")
#     Alunos[matr] = (nome, idade, curso)  # Adiciona as informações no dicionário
# print("Fim da leitura dos dados\n")
#
# print("Cadastro de Alunos")  # 2ª parte – apresentação dos dados
# for matricula, dados in Alunos.items():
#     print("Aluno {}".format(dados[0]))  # Nome do aluno
#     print(" nºmatr {}".format(matricula))  # Matrícula do aluno
#     print(" idade {}".format(dados[1]))  # Idade do aluno
#     print(" curso {}".format(dados[2]))  # Curso do aluno
# print("\nFim do programa")

Alunos = {}  # Cria o dicionário principal
print("Leitura dos dados")
while True:  # Laço da 1ª parte - leitura
    matr = int(input("Digite a matrícula: "))
    if matr == 0:
        break  # Interrompe o laço quando a matrícula for 0
    elif matr in Alunos:
        print("A matrícula {} já está no cadastro".format(matr))
        continue  # Pula a iteração se a matrícula já estiver no cadastro

    # Cria o dicionário aninhado
    dicItem = {}
    dicItem['nome'] = input("Nome: ")  # Carrega o nome no dicionário aninhado
    dicItem['idade'] = int(input("Idade: "))  # Carrega a idade
    dicItem['curso'] = input("Curso: ")  # Carrega o curso

    Alunos[matr] = dicItem  # Adiciona o dicionário aninhado ao dicionário principal

print("Fim da leitura dos dados\n")

# 2ª parte – apresentação dos dados
print("Cadastro de Alunos")
for matricula, dados in Alunos.items():
    print("Aluno {}".format(dados['nome']))  # Nome do aluno
    print(" nºmatr {}".format(matricula))  # Matrícula do aluno
    print(" idade {}".format(dados['idade']))  # Idade do aluno
    print(" curso {}".format(dados['curso']))  # Curso do aluno
print("\nFim do programa")














