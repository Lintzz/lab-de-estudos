#1
# import numpy as np
# import matplotlib.pyplot as plt
# from scipy import stats
#
# x = np.array([1,2, 3, 4])
# y = np.array([5000, 5300, 5200, 5500])
#
# a, b, correlacao, p, erro = stats.linregress(x, y)
#
# print(f'Reta de regressão: y = {a:.2f}x + {b:.2f}')
# print(f'Coeficiente de correlação r = {correlacao:.2f} % de correlação')
#
# plt.plot(x, y, 'o', label='Dados originais')
#
# f = a * x + b
# plt.plot(x, f, 'r', label='Reta de regressão')
#
# plt.ylim(4900, 5600)
# plt.legend()
# plt.show()

#2
# import numpy as np
# import matplotlib.pyplot as plt
# from scipy.interpolate import *
# x=[0, 10, 20]
# y=[0, 7, 0]
# f = interp1d(x,y,kind='quadratic')
# xi=np.linspace(1,20,100)
# yi=f(xi)
# plt.plot(x,y,'o')
# plt.plot(xi,yi)
# plt.show()

#3
# from scipy.interpolate import *
# x=[0, 10, 20]
# y=[0, 7, 0]
# f=lagrange(x,y)
# print(f)

#5 Qual é a reta que interpola os pontos (2, 5) e (7, 10)?
# from scipy.interpolate import *
# x=[4.6, 15.45, 17.72, 10.65, 1.73, 7.69, 0.45]
# y=[5.97, 2.11, 2.37, 3.74, 4.94, 5.37, 3.27]
# f=lagrange(x,y)
# print(f)

#6
# from sympy import *
# x,f=symbols("x f")
# init_printing()
# f=x
# s=fourier_series(f, (x, -pi, pi))
# print(s.truncate(2))

#8
# import matplotlib.pyplot as plt
# import numpy as np
# x=np.linspace(-np.pi, np.pi, 100)
# f=x
# y=2*np.sin(x)-np.sin(2*x)
# plt.plot(x,y,x,f)
# plt.legend(['Aproximacao por Fourier', 'Funcao original'], loc=2)
# plt.show()

#9
# from pulp import *
# prob = LpProblem('Exemplo', LpMaximize)
# x1 = LpVariable("x1", 0)
# x2 = LpVariable("x2", 0)
# x3 = LpVariable("x3", 0)
# prob += 7.1*x1 + 2.52*x2 + 2*x3
# prob += 5.9*x1 + 2.38*x2 + 2.9*x3 <= 30000
# prob += x1 >= 50
# prob += x1 <= 200
# prob += x2 >= 200
# prob += x3 >= 100
# prob.solve()
# for v in prob.variables():
#     print(v.name, "=", v.varValue)
# print("Lucro máximo = ", value(prob.objective))

#10
# from pulp import *
#
# prob = LpProblem("MaxLucroTransportadora", LpMaximize)
#
# x = LpVariable("Caixas_A", lowBound=0, cat='Continuous')
# y = LpVariable("Caixas_B", lowBound=0, cat='Continuous')
#
# prob += 4.10 * x + 5.40 * y, "Lucro_Total"
#
# prob += 20 * x + 30 * y <= 2000, "Restrição_Peso"
# prob += 0.45 * x + 0.35 * y <= 30, "Restrição_Volume"
#
# prob.solve()
#
# print("Status:", LpStatus[prob.status])
# print(f"Caixas de A: {x.varValue:.0f}")
# print(f"Caixas de B: {y.varValue:.0f}")
# print(f"Lucro máximo: R$ {value(prob.objective):.2f}")

#12



#13



#15



#16



#17



#18



#20

