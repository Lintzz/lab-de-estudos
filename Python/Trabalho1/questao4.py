# Lista de livros
lista_livros = []
# id global para somar no id
id_global = 0


# funcao de cadastrar um livro
def cadastrar_livro(id):
    # dicionario para salvar os dados recebidos pelos inputs
    dicionario = {'id': [], 'nome': [], 'autor': [], 'editora': []}

    # Prints do menu cadastrar livro
    print('\n-' + '-' * 38)
    print('-' * 8 + ' MENU CADASTRAR LIVRO ' + '-' * 9)
    print(f'ID do livro: {id}')

    # input para receber nome do livro, autor e editora
    nomeLivro = input('Nome do livro: ')
    autorLivro = input('Autor do livro: ')
    editoraLivro = input('Editora do livro: ')

    # inserindo os dados recebidos dos inputs no dicionario
    dicionario['id'].append(id)
    dicionario['nome'].append(nomeLivro)
    dicionario['autor'].append(autorLivro)
    dicionario['editora'].append(editoraLivro)

    # inserindo o dicionário na lista de livros e print para deixar uma melhor visualizacao
    lista_livros.append(dicionario)
    print('Livro cadastrado com sucesso. ')
    print('-' * 39 + '-\n')


# Função de consultar o livro, todos, por id, por autor e volta ao menu.
def consultar_livro():
    # prints do menu consultar livro
    print('\n-' + '-' * 38)
    print('-' * 8 + ' MENU CONSULTAR LIVRO ' + '-' * 9)
    print('1. Consultar Todos ')
    print('2. Consultar por Id')
    print('3. Consultar por Autor')
    print('4. Retornar ao menu')

    # try/except para nao verificar digitos nao numericos
    try:
        # input da opção que escolher e um print para dar um espaço e deixar uma melhor visualizacao
        opacaoConsulta = int(input('Qual opcao: '))
        print('')
        # estrutura aninhada de if, elif e else
        if opacaoConsulta == 1:
            # um valor = False para verificar com if not, se está sem livros
            encontou = False
            # percorer toda lista de livros para imprimir todos livros na tela
            for item in lista_livros:
                # valor = True para mostrar que deu certo
                encontou = True
                # prints do Livro com id,nome, autor e editora
                print(f'-------------- LIVRO {item['id'][0]} ---------------')
                print(f'ID : {item['id'][0]}')
                print(f'Nome : {item['nome'][0]}')
                print(f'Autor : {item['autor'][0]}')
                print(f'Editora : {item['editora'][0]}')
                # if not caso o valor fique false mostrando que está sem livros.
            if not encontou:
                # print mostrando que esta sem livro e um return para voltar ao menu principal.
                print('Sem Livros\n')
                return
                # else para assim que termina voltar para o menu consultar livros ao invés de voltar para menu principal
            else:
                return consultar_livro()
                # elif para segunda opcao
        elif opacaoConsulta == 2:
            # input da opcao que escolher
            idDoLivro = int(input('Digite o ID do livro: '))
            # um valor = False para verificar com if not se o ID exite
            encontrou = False
            # percorer toda lista de livros
            for item in lista_livros:
                # verificar se tem um id na lista igual do input recebido
                if item['id'][0] == idDoLivro:
                    # valor = True para mostrar que deu certo
                    encontrou = True
                    # prints do Livro com id,nome, autor e editora
                    print('\n-' + '-' * 38)
                    print(f'ID : {item['id'][0]}')
                    print(f'Nome : {item['nome'][0]}')
                    print(f'Autor : {item['autor'][0]}')
                    print(f'Editora : {item['editora'][0]}')
                    # return para manter no menu consultar livros
                    return consultar_livro()
                    # if not caso o valor fique false mostrando que não achou ID e return para manter no menu consultar livros.
            if not encontrou:
                print("ID não encontrado.\n")
                return consultar_livro()
                # elif para terceira opcao
        elif opacaoConsulta == 3:
            # input da opção que escolher
            autorDoLivro = input('Digite o Autor do livro: ')
            # um valor = False para verificar com if not se o Autor exite
            encontrou = False
            # percorer toda lista de livros
            for item in lista_livros:
                # verificar se tem um Autor na lista igual do input recebido
                if item['autor'][0] == autorDoLivro:
                    # valor = True para mostrar que deu certo
                    encontrou = True
                    # prints do Livro com id,nome, autor e editora
                    print('\n-' + '-' * 20)
                    print(f'ID : {item['id'][0]}')
                    print(f'Nome : {item['nome'][0]}')
                    print(f'Autor : {item['autor'][0]}')
                    print(f'Editora : {item['editora'][0]}')
                    # if not caso o valor fique false mostrando que não achou Autor e return para manter no menu consultar livros.
            if not encontrou:
                print("Autor não encontrado.\n")
                return consultar_livro()
                # else para assim que termina voltar para o menu consultar livros ao invés de voltar para menu principal
            else:
                return consultar_livro()
                # elif para terceira opção com return para voltar para o menu principal
        elif opacaoConsulta == 4:
            return
            # else para valor invalido
        else:
            print('valor invalido\n')
            return consultar_livro()
            # except para verificar dígitos não numericos
    except ValueError:
        print('Valor invalido!\n')
        return consultar_livro()

    # funcao remover livros


def remover_livro():
    # try/except para não verificar dígitos não numericos
    try:
        # print menu remover
        print('\n-' + '-' * 38)
        print('-' * 9 + ' MENU REMOVER LIVRO ' + '-' * 10)
        # input do id para remover
        idRemover = int(input('Qual ID: '))
        # um valor = False para verificar com if not se o Autor exite
        encontrou = False
        # percorrer toda lista de livros
        for item in lista_livros:
            # verificar se tem um ID na lista igual do input recebido
            if item['id'][0] == idRemover:
                # valor = True para mostrar que deu certo
                encontrou = True
                # remove para remover o item com o mesmos ID na lista e print mostrando que removeu
                lista_livros.remove(item)
                print('ID removido com sucesso!\n')
                # if not caso o valor fique false mostrando que não achou ID e return para manter no menu remover livros.
        if not encontrou:
            print("ID nao encontrado.\n")
            return remover_livro()
            # except para verificar dígitos não numericos
    except ValueError:
        print('Valor invalido!\n')
        return remover_livro()

    # print com uma mensagem de boas-vindas com meu nome


print('Bem vindo a Livraria do alexandre lintz')
# início do loop do Menu principal
while True:
    # print do menu principal
    print('-' * 39)
    print('-' * 11 + ' MENU PRINCIPAL ' + '-' * 12)
    print('Escolha a opcao desejada:')
    print('1 - cadastrar livro')
    print('2 - consultar livro(s)')
    print('3 - remover livro')
    print('4 - sair')

    # try/except para não verificar dígitos não numericos
    try:
        # input com opção escolhida
        opcao = int(input('>>'))
        # if/elif/else opção caso for 1,2,3 ou 4
        if opcao == 1:
            # somar 1+ no id_global para ir mudando o ID
            id_global += 1
            # chamar a função cadastrar livro com o id global como parametro
            cadastrar_livro(id_global)
        elif opcao == 2:
            # chamar a função consultar_livros
            consultar_livro()
        elif opcao == 3:
            # chamar a função remover_livro
            remover_livro()
        elif opcao == 4:
            # parar o programa
            break
            # else para valor invalido
        else:
            print('valor invalido\n')
            # except para verificar dígitos não numericos
    except ValueError:
        print('Valor invalido!\n')