pecas = {}
print("Leitura dos dados")
while True:
    cod = int(input("Digite o código: "))
    if cod == 0:
        break  # Interrompe o laço se cod == 0
    if cod in pecas:
        print("A peça {} já está no cadastro".format(cod))
        continue  # Próxima iteração se cod já está no dicionário
    qtde = int(input("Digite a quantidade: "))
    pecas[cod] = qtde  # Adiciona novo item ao dicionário

    
print("Fim da leitura dos dados\n")
print("Estoque de peças")
for c in pecas:
    print("{1:4} unidades da peça {0}".format(c, pecas[c]))
print("\nFim do programa")