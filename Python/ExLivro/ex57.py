import sqlite3
from randommoddulo import uniform

# Função para criar o banco de dados e a tabela
def criar_banco_dados():
    conector = sqlite3.connect("salarios.db")
    cursor = conector.cursor()

    # Criando a tabela se ela não existir
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS calculos_salarios (
        SalBruto DOUBLE,
        AliqINSS DOUBLE,
        ValINSS DOUBLE,
        AliqIR DOUBLE,
        DeducIR DOUBLE,
        ValIR DOUBLE,
        SalLiquido DOUBLE
    );
    """)

    conector.commit()
    conector.close()

# Função para inserir os dados no banco
def inserir_dados(SalBruto, AliqINSS, ValINSS, AliqIR, DeducIR, ValIR, SalLiquido):
    conector = sqlite3.connect("salarios.db")
    cursor = conector.cursor()

    cursor.execute("""
    INSERT INTO calculos_salarios 
    (SalBruto, AliqINSS, ValINSS, AliqIR, DeducIR, ValIR, SalLiquido) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (round(SalBruto, 2), round(AliqINSS, 2), round(ValINSS, 2),
          round(AliqIR, 2), round(DeducIR, 2), round(ValIR, 2), round(SalLiquido, 2)))

    conector.commit()
    conector.close()

# Criar o banco de dados e a tabela
criar_banco_dados()

# Entrada do número de salários
N = int(input('Quantos valores deseja gerar? '))
i = 0

# Loop para gerar e inserir os dados
while i < N:
    # Gerando um salário bruto aleatório
    SalBruto = uniform(1228, 9000)

    # Cálculo da contribuição do INSS
    if SalBruto <= 1556.94:
        AliqINSS = 8
        ValINSS = SalBruto * (AliqINSS / 100)
    elif SalBruto <= 2594.92:
        AliqINSS = 9
        ValINSS = SalBruto * (AliqINSS / 100)
    elif SalBruto <= 5189.82:
        AliqINSS = 11
        ValINSS = SalBruto * (AliqINSS / 100)
    else:
        AliqINSS = 11  # No caso do teto do INSS, a alíquota é 11%
        ValINSS = 570.88

    # Cálculo do salário após o INSS
    BrutoMenosInss = SalBruto - ValINSS

    # Cálculo do Imposto de Renda
    if BrutoMenosInss <= 1903.98:
        Percentual = 0.0
        Deducao = 0.00
    elif BrutoMenosInss <= 2826.65:
        Percentual = 7.5
        Deducao = 142.80
    elif BrutoMenosInss <= 3751.05:
        Percentual = 15.0
        Deducao = 354.80
    elif BrutoMenosInss <= 4664.68:
        Percentual = 22.5
        Deducao = 636.13
    else:
        Percentual = 27.5
        Deducao = 869.36

    ValIR = BrutoMenosInss * (Percentual / 100) - Deducao

    # Cálculo do salário líquido
    SalLiquido = SalBruto - ValINSS - ValIR

    # Inserindo os dados no banco de dados
    inserir_dados(SalBruto, AliqINSS, ValINSS, Percentual, Deducao, ValIR, SalLiquido)

    i += 1

print(f"{N} salários processados e gravados no banco de dados 'salarios.db'.")
