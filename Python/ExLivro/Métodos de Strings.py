# 1. Alguns dos métodos oferecidos por strings são:
#
# capitalize() – altera todas as letras da string para maiúsculas;
# center() – centraliza a string no campo de um comprimento conhecido;
# count() – conta as ocorrências de um determinado caractere;
# join() – une todos os itens de uma tupla/lista em uma string;
# lower() – converte todas as letras da string para minúsculas;
# lstrip() – remove os caracteres em branco do início da string;
# replace() – substitui uma determinada substring com outra;
# rfind() – encontra uma substring a partir do fim da string;
# rstrip() – remove os espaços em branco do final da string;
# split() – divide a string em uma substring usando um delimitador específico;
# strip() – remove os espaços em branco iniciais e finais;
# swapcase() – transforma as letras maiúsculas em minúsculas e vice-versa
# title() – transforma a primeira letra de cada palavra em maiúscula;
# upper() – converte todas as letras de uma string em maiúsculas.
#
# 2. O conteúdo da string pode ser determinado por meio dos métodos a seguir (todos retornam valores Booleanos):
#
# endswith() – a string termina com uma determinada substring?
# isalnum() – a string é composta apenas por letras e dígitos?
# isalpha() – a string é composta apenas por letras?
# islower() – a string é composta somente por letras minúsculas?
# isspace() – a string é composta apenas por espaços em branco?
# isupper() – a string é composta apenas por letras maiúsculas?
# startswith() – a string começa com uma substring específica?


# Demonstrando o metodo capitalize():
print("\nmétodo capitalize()")
print('aBcD'.capitalize())
print("Alpha".capitalize())
print('ALPHA'.capitalize())
print(' Alpha'.capitalize())
print('123'.capitalize())
print("αβγδ".capitalize())

# Demonstrando o metodo center():
print("\nmétodo center()")
print('[' + 'alpha'.center(10) + ']')
print('[' + 'Beta'.center(2) + ']')
print('[' + 'Beta'.center(4) + ']')
print('[' + 'Beta'.center(6) + ']')
print('[' + 'gamma'.center(20, '*') + ']')

# Demonstrando o metodo endswith():
print("\nmétodo endswith()")
if "epsilon".endswith("on"):
    print("yes")
else:
    print("no")

t = "zeta"
print(t.endswith("a"))
print(t.endswith("A"))
print(t.endswith("et"))
print(t.endswith("eta"))

# Demonstrando o metodo find():
print("\nmétodo find()")
print("Eta".find("ta"))
print("Eta".find("mma"))

t = 'theta'
print(t.find('eta'))
print(t.find('et'))
print(t.find('the'))
print(t.find('ha'))

print('kappa'.find('a', 2))

the_text = """A variation of the ordinary lorem ipsum
text has been used in typesetting since the 1960s 
or earlier, when it was popularized by advertisements 
for Letraset transfer sheets. It was introduced to 
the Information Age in the mid-1980s by the Aldus Corporation, 
which employed it in graphics and word-processing templates
for its desktop publishing program PageMaker (from Wikipedia)"""

fnd = the_text.find('the')
while fnd != -1:
    print(fnd)
    fnd = the_text.find('the', fnd + 1)


print('kappa'.find('a', 1, 4))
print('kappa'.find('a', 2, 4))


# Demonstrando o metodo isalnum():
print("\nmétodo isalnum()")

print('lambda30'.isalnum())
print('lambda'.isalnum())
print('30'.isalnum())
print('@'.isalnum())
print('lambda_30'.isalnum())
print(''.isalnum())

t = 'Six lambdas'
print(t.isalnum())

t = '&Alpha;&beta;&Gamma;&delta;'
print(t.isalnum())

t = '20E1'
print(t.isalnum())


# Exemplo 1: Demonstrando o metodo isapha():
print("\nmétodo isapha()")
print("Moooo".isalpha())
print('Mu40'.isalpha())

# Exemplo 2: Demonstrando o metodo isdigit():
print("\nmétodo isdigit()")
print('2018'.isdigit())
print("Year2019".isdigit())

# Exemplo: Demonstrando o metodo islower():
print("\nmétodo islower()")
print("Moooo".islower())
print('moooo'.islower())

# Exemplo: Demonstrando o metodo isspace():
print("\nmetodo isspace():")

print(' \n '.isspace())
print(" ".isspace())
print("mooo mooo mooo".isspace())

# Exemplo: Demonstrando o metodo isupper():
print("\nmétodo isupper()")

print("Moooo".isupper())
print('moooo'.isupper())
print('MOOOO'.isupper())


# Demonstrando o metodo join():
print("\nmétodo join()")

print(",".join(["omicron", "pi", "rho"]))


# Demonstrando o metodo lower():
print("\nmétodo lower()")

print("SiGmA=60".lower())


# Demonstrando o metodo lstrip():
print("\nmétodo lstrip()")

print("[" + " tau ".lstrip() + "]")

print("www.cisco.com".lstrip("w."))
print("pythoninstitute.org".lstrip(".org"))

# Demonstrando o metodo replace():
print("\nmétodo replace()")

print("www.netacad.com".replace("netacad.com", "pythoninstitute.org"))
print("This is it!".replace("is", "are"))
print("Apple juice".replace("juice", ""))

print("This is it!".replace("is", "are", 1))
print("This is it!".replace("is", "are", 2))


# Demonstrando o metodo rfind():
print("\nmétodo rfind()")

print("tau tau tau".rfind("ta"))
print("tau tau tau".rfind("ta", 9))
print("tau tau tau".rfind("ta", 3, 9))

# Demonstrando o metodo rstrip():
print("\nmétodo rstrip()")

print("[" + " upsilon ".rstrip() + "]")
print("cisco.com".rstrip(".com"))

# Demonstrando o metodo split():
print("\nmétodo split()")

print("phi       chi\npsi".split())


# Demonstrando o metodo startswith():
print("\nmétodo startswith()")
print("omega".startswith("meg"))
print("omega".startswith("om"))

# Demonstrando o metodo strip():
print("\nmétodo strip()")

print("[" + "   aleph   ".strip() + "]")


# Demonstrando o metodo swapcase():
print("\nmétodo swapcase()")

print("I know that I know nothing.".swapcase())

# Demonstrando o metodo title():
print("\nmétodo title()")
print("I know that I know nothing. Part 1.".title())

# Demonstrando o metodo upper():
print("\nmétodo upper()")
print("I know that I know nothing. Part 2.".upper())


















