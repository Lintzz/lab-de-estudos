text = input("Digite o texto: ")
text = text.replace(' ', '')

text2 = input("Digite o texto: ")
text2 = text2.replace(' ', '')
if list(text).sort() == list(text2).sort() and len(list(text)) == len(list(text2)):
    print("Anagramas")
else:
    print("Não são anagramas")

# str_1 = input("Digite a primeira string: ")
# str_2 = input("Digite a segunda string: ")
#
# strx_1 = ''.join(sorted(list(str_1.upper().replace(' ', ''))))
# strx_2 = ''.join(sorted(list(str_2.upper().replace(' ', ''))))
# if len(strx_1) > 0 and strx_1 == strx_2:
#     print("Anagramas")
# else:
#     print("Não são anagramas")
