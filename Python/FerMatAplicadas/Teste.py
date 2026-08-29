# Definir os pontos
x1, y1 = 3, 2000
x2, y2 = 6, 3000

# Calcular a inclinação (m)
m = (y2 - y1) / (x2 - x1)

# Encontrar o coeficiente linear (b) usando o ponto (x1, y1)
b = y1 - m * x1

# Exibir a equação da reta
equacao_reta = f"y = {m}x + {b}"
print(equacao_reta)