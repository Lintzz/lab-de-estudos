# bloco 1
D = {} # define o dicionário D vazio
D['‘aa’'] = '‘Valor 1’' # adiciona um par chave:valor
D['‘ab’'] = '‘qq.coisa’' # adiciona um par chave:valor
{'‘aa’': '‘Valor 1’', '‘ab’': '‘ qq.coisa ‘'}

D['‘ab’'] = '‘Valor 2’' # altera o valor da chave = ‘ab’
{'‘aa’': '‘Valor 1’', '‘ab’': '‘Valor 2’'}

# bloco 2
T = (16, 12, 25, 14) # define-se uma tupla T
A = dict.fromkeys(T) # o método fromkeys pode ser
{16: None, 12: None, 25: None, 14: None} # sem o segundo parâmetro

A = dict.fromkeys(T, 0)
{16: 0, 12: 0, 25: 0, 14: 0} # com o segundo parâmetro

# bloco 3
B = {'‘Nome’':'’Pedro’', '‘Idade’':32, '‘Profissão’':'’Professor’'}
{'‘Nome’': '‘Pedro’', '‘Idade’': 32, '‘Profissão’': '‘Professor’'}

B.keys()
dict_keys(['‘Nome’', '‘Idade’', '‘Profissão’'])

B.values()
dict_values(['‘Pedro’', 32, '‘Professor’'])

B.items()
dict_items([('‘Nome’', '‘Pedro’'), ('‘Idade’', 32), ('‘Profissão’', '‘Professor’')])

# bloco 4
E = {'‘Local’':'’FATEC-SP’', '‘Cidade’':'’São Paulo’', '‘Idade’':42}
{'‘Local’': '‘FATEC-SP’', '‘Cidade’': '‘São Paulo’', '‘Idade’':42}

B.update(E)
{'‘Nome’': '‘Pedro’', '‘Idade’': 42, '‘Profissão’': '‘Professor’', '‘Local’': '‘FATEC-SP’', '‘Cidade’': '‘São Paulo’'}




























