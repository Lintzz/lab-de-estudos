from datetime import datetime

cadastro = {'nome':[], 'sexo':[], 'idade':[]}

def calc_idade(ano):
    anoAtual = datetime.now().year
    return anoAtual - ano


while True:
    terminar = input('deseja cadastrar uma pessoas S/N')
    if terminar.upper() in 'N':
        break
    if terminar.upper() not in 'S':
        print('Digite S para sim ou N para N')
        continue


    nome = input('Nome: ')
    sexo = input('Sexo: ')
    ano = int(input("ano: "))

    idade = calc_idade(ano)

    cadastro['nome'].append(nome)
    cadastro['sexo'].append(sexo.upper())
    cadastro['idade'].append(idade)




totalCadastrados = len(cadastro['nome'])

mediaIdade = int(sum(cadastro['idade']) / totalCadastrados)

mulheresMenos30 = []

for i in range(totalCadastrados):
    if cadastro['sexo'][i] == 'M' and cadastro['idade'][i] < 30:
        mulheresMenos30.append(cadastro['nome'][i])

homemAcimaMedia = []

for i in range(totalCadastrados):
    if cadastro['sexo'][i] == 'H' and cadastro['idade'][i] < mediaIdade:
        homemAcimaMedia.append(cadastro['nome'][i])


print(f' O total de cadastrados foram: {totalCadastrados}' )
print(f' A media de idade foi: {mediaIdade}' )
print(f' Aas mulhers menos de 30 sao: {mulheresMenos30}' )
print(f' Os homens acima da media sao: {homemAcimaMedia}' )