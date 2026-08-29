text = input('mensagem: ')
cript = ''

for char in text:
    if not char.isalpha():
        continue

    char = char.upper()
    code = ord(char) + 4
    if code >  ord('Z'):
        code = ord('A')
    cript += chr(code)

print(cript)

# Cifra de César - descriptografando uma mensagem.
cipher = input('crypt: ')
text = ''
for char in cipher:
    if not char.isalpha():
        continue
    char = char.upper()
    code = ord(char) - 4
    if code < ord('A'):
        code = ord('Z')
    text += chr(code)

print(text)