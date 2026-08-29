# min = int(input('Digite valor Min: '))
# max = int(input('Digite valor Max: '))
#
# if max > min:
#     x = max - min
# else:
#     print('erro trocando os valores')
#     salvarValor = max
#     max = min
#     min = salvarValor
#     x = max - min
#
# i = 1
#
# while i < x:
#     if min <= max:
#         if min % 5 == 0:
#             print(f'{min} e divisivel pro 5')
#         min += 1
#
# i+= 1

min_val = int(input("Digite valor Min: "))
max_val = int(input("Digite valor Max: "))

# Verifica e inverte os valores se necessário
if min_val > max_val:
    print("Erro: trocando os valores...")
    min_val, max_val = max_val, min_val  # Troca os valores

# Loop para encontrar e exibir os números divisíveis por 5
while min_val <= max_val:
    if min_val % 5 == 0:
        print(f"{min_val} é divisível por 5")
    min_val += 1  # Incrementa min_val para continuar o loop