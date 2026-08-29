date = input("Digite sua data de nascimento (no formato AAAAMMDD ou AAAAYDDMM, 8 dígitos): ")
if len(date) != 8 or not date.isdigit():
    print("Invalid date format.")
else:
    while len(date) > 1:
        the_sum = 0
        for dig in date:
            the_sum += int(dig)
        print(date)
        date = str(the_sum)
    print("Seu número de vida é: " + date)

#
# text = input('x: ')
#
# text = list(text)
#
# print(text)
# soma = 0
# for i in text:
#     i = int(i)
#     soma += i
#
# if len(str(soma)) != 1:
#     soma2 = 0
#     text = list(str(soma))
#     for i in text:
#         i = int(i)
#         soma2 += i
# else:
#     soma2 = soma
#
# print(soma2)

