# def Polindromo(tex):
#     if tex == '':
#         return 'Nao e polindromo'
#
#     palavra = ''
#     palavraContrarioList = []
#     for char in tex:
#         if not char.isspace():
#             palavra += char.upper()
#             palavraContrarioList.insert(0, char.upper())
#
#     palavraAocontraio = "".join(palavraContrarioList)
#
#     if palavra == palavraAocontraio:
#         return 'É palíndromo'
#     else:
#         return 'Não é palíndromo'
#
# text = input('texto: ')
# print(Polindromo(text))

text = input("Digite o texto: ")
text = text.replace(' ', '')

if len(text) > 1 and text.upper() == text[::-1].upper():
    print("É palíndromo")
else:
    print("Não é palíndromo")

