#1
# import numpy as np
# A = np.array([[5.90, 7.10], [2.38, 2.52], [2.90, 2.00]])
# B = 4.10 * A
# print(B)

#2
# import numpy as np
# u = np.array([ [3, -2, 1] ])
# v = np.array([ [6, 5, -7] ])
# uv = np.inner(u, v)
# uXv = np.cross(u, v)
# print(uv)
# print(uXv)

#3
# import numpy as np
#
# A = np.array([[4, 2, -1], [3, 3, 2], [0, 5, 2]])
# b = np.array([[7], [20], [-1]])
#
# x = np.linalg.solve(A, b)
# print(x)

#4
# import numpy as np
#
# A = np.array([[10, 120], [8, 80]])
# b = np.array([[844], [576]])
#
# x = np.linalg.solve(A, b)
# print(x)

#5
# import numpy as np
# arco = np.deg2rad(57)
# print(np.sin(arco))

#6
# import numpy as np
# angulo = np.arccos(0.7)
# print(np.rad2deg(angulo))

#7
# z=complex(3,5)
# print(z)
# print(abs(z))

#8
# z1 = complex(3, 5)
# z2 = complex(7, -3)
#
# soma = z1 + z2
# produto = z1 * z2
# divisao = z1 / z2
#
# print(soma)
# print(produto)
# print(divisao)

#9
# import numpy as np
#
# A = np.array([[complex(6, 2), complex(4, 1)],
#               [complex(2, -1), complex(2, 2)]])
# b = np.array([[complex(11, 3)],
#               [complex(7, 4)]])
#
# print(np.linalg.solve(A, b))

#10
# import numpy as np
#
# A = np.array([[complex(1, 5), complex(3, -2)],
#               [complex(3, -2), complex(4, 0)]])
#
# x1 = np.cos(np.deg2rad(30))
# y1 = np.sin(np.deg2rad(23))
#
# x2 = np.cos(np.deg2rad(52))
# y2 = np.sin(np.deg2rad(37))
#
# b = np.array([[complex(x1, y1)],
#               [complex(x2, y2)]])
#
# print(np.linalg.solve(A, b))


#11
# import numpy as np
#
# # Matriz de coeficientes com números complexos
# A = np.array([[complex(1, 5), complex(3, -2)],
#               [complex(3, -2), complex(4, 1)]])
#
# # Ângulos em graus
# angle1 = 23
# angle2 = 37
#
# # Módulos
# mod1 = 30
# mod2 = 52
#
# # Conversão para radianos
# rad1 = np.deg2rad(angle1)
# rad2 = np.deg2rad(angle2)
#
# # Vetor de termos independentes (convertendo de forma polar para retangular)
# b = np.array([
#     [mod1 * np.cos(rad1) + 1j * mod1 * np.sin(rad1)],
#     [mod2 * np.cos(rad2) + 1j * mod2 * np.sin(rad2)]
# ])
# sol = np.linalg.solve(A, b)
# # Resolvendo o sistema
# print(sol)


#12

#13

#14

#15

#16

#17

#18

#19

































