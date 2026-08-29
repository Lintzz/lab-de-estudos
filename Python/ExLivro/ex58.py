import randommoddulo
import string
import sqlite3

# Função para gerar senha numérica
def gerar_senha_numerica(tamanho):
    senha = ""
    for _ in range(tamanho):
        # Gera um número aleatório entre 0 e 9
        senha += str(random.randint(0, 9))
    return senha

# Função para gerar senha alfanumérica
def gerar_senha_alfanumerica(tamanho):
    senha = ""
    for _ in range(tamanho):
        # Gera um caractere aleatório (letra maiúscula ou número)
        caracter = random.choice(string.ascii_uppercase + string.digits)
        senha += caracter
    return senha

# Função para criar o banco de dados e a tabela
def criar_banco_dados():
    conector = sqlite3.connect("senhas.db")
    cursor = conector.cursor()

    # Criando a tabela se ela não existir
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS alunos (
        RA INTEGER PRIMARY KEY,
        Senha TEXT
    );
    """)

    conector.commit()
    conector.close()

# Função para inserir os dados no banco de dados
def inserir_dados(ra, senha):
    conector = sqlite3.connect("senhas.db")
    cursor = conector.cursor()

    cursor.execute("""
    INSERT INTO alunos (RA, Senha) 
    VALUES (?, ?)
    """, (ra, senha))

    conector.commit()
    conector.close()

# Criar o banco de dados e a tabela
criar_banco_dados()

# Solicita os parâmetros ao usuário
tipo_senha = input("Informe o tipo de senha (numérica ou alfanumérica): ").strip().lower()
tamanho_senha = int(input("Informe o tamanho da senha: "))

# Verifica se o tipo de senha é válido
if tipo_senha not in ['numérica', 'alfanumérica']:
    print("Tipo de senha inválido! O programa será encerrado.")
else:
    # Abre o arquivo de entrada RA.TXT e gera as senhas para cada RA
    with open('RA.TXT', 'r') as arq_in:
        # Para cada linha no arquivo RA.TXT (cada RA)
        for linha in arq_in:
            # Remove qualquer espaço extra e quebra de linha do RA
            ra = linha.strip()

            # Gera a senha conforme o tipo escolhido
            if tipo_senha == 'numérica':
                senha = gerar_senha_numerica(tamanho_senha)
            else:
                senha = gerar_senha_alfanumerica(tamanho_senha)

            # Insere o RA e a senha no banco de dados
            inserir_dados(ra, senha)

    print("Dados inseridos no banco de dados 'senhas.db' com sucesso.")
