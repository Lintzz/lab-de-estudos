def valida_int(pergunta, min, max):
    x = int(input(pergunta))
    while((x< min) or (x>max)):
        x = int(input(pergunta))
    return x

def existeArquivo(nomedoarquivo):
    try:
        a = open(nomedoarquivo, 'rt')
        a.close()
    except FileNotFoundError:
        return False
    else:
        return True

def criarArquivo(nomedoarquivo):
    try:
        a = open(nomedoarquivo, 'wt+')
        a.close()
    except :
        print('erro na criacao do arquivo')
    else:
        print(f'{nomedoarquivo} criado')


def cadastrarJogo(nomeArquivo, nomeJogo,nomeVideogame):
    try:
        a = open(nomeArquivo, 'at')
    except:
        print('erro')
    else:
        a.write(f'{nomeJogo};{nomeVideogame}\n')
    finally:
        a.close()

def listarAquivo(nomeArquivo):
    try:
        a = open(nomeArquivo, 'rt')
    except:
        print('erro')
    else:
        print(a.read())
    finally:
        a.close()

#programa principal
arquivo = 'games.txt'
if existeArquivo(arquivo):
    print('existe')
else:
    print('nao existe')
    criarArquivo(arquivo)

while True:
    print('menu')
    print('1 cadastrar')
    print('2 listar')
    print('3 sair')

    op = valida_int('escolha a opcao', 1, 3)
    if (op == 1):
        print('opcao de cadastrar\n')
        nomeJogo = input('nome do jogo: ')
        nomeVideogame = input('nome do video game: ')
        cadastrarJogo(arquivo, nomeJogo,nomeVideogame)

    elif (op == 2):
        print('opcao de listar\n')
        listarAquivo(arquivo)

    elif (op == 3):
        print('fechando...')
        break