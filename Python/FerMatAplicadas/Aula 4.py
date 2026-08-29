from sympy import *

#derivadas
# 1
# x,f=symbols('x f')
# f=-2*x**3-4*x**2+13*x-1
# print(diff(f,x))

# 2
# x,g=symbols('x g')
# g=2*x+ln(x)
# print(diff(g,x))

# 3
# x,h=symbols('x h')
# h=sin(x)
# print(diff(h,x))

# 4
# x,r=symbols('x r')
# r=tan(x)
# print(diff(r,x, 2))


# x,y=symbols('x y')
# y=19*x**6-33*x**3+111*x+19
# df=diff(y,x)
# d2f=diff(y,x,2)
# p=solve(Eq(df,0))
# l=y.subs(x,p[0])
# ds=d2f.subs(x,p[0])
# print('preco otimo', p[0])
# print('lucro maximo', l)
# print('derivada segunda', ds)


#2

#integral
# x,f=symbols('x f')
# f=x**3+cos(x)
# print(integrate(f,x))

x,f=symbols('x f')
f=4*x**2+40*x-7
print(integrate(f,(x)))

#areas

# import matplotlib.pyplot as plt
# from sympy import *
# import numpy as np
# x,f=symbols('x f')
# f=2*x**2+3
# A=integrate(f,(x,0,3))
# x=np.linspace(-1,4,1000)
# f=2*x**2+3
# plt.plot(x,f,color='blue')
# plt.axhline(color='blue')
# plt.show()

# import matplotlib.pyplot as plt
# from sympy import *
# import numpy as np
# x,f,g=symbols('x f g')
# f=2*x
# g=1/x
# A=integrate((f-g),(x,1,4))
# x=np.linspace(0.5,4.5,1000)
# f=2*x
# g=1/x
# plt.plot(x,f,color='blue')
# plt.plot(x,g,color='red')
# plt.axhline(color='black')
# plt.fill_between(x,f,g,where=[(x>1) and (x<4) for x in x], color='magenta')
# plt.show()
# print('area',A)
#
#
# import matplotlib.pyplot as plt
# import numpy as np
#
# # Definindo o domínio (valores de x)
# x = np.linspace(0, 10, 1000)  # De -5 a 5 com 1000 pontos
#
# # Calculando y = 3*sin(x) + 2*x^3
# y = 6*x+122
#
# # Configurando o gráfico
# plt.figure(figsize=(10, 6))
# plt.plot(x, y, color='red', label=r'$y = 3\sin(x) + 2x^3$')
#
# # Adicionando linhas de referência (eixos)
# plt.axhline(y=0, color='black', linestyle='--', linewidth=0.7)  # Eixo x
# plt.axvline(x=0, color='black', linestyle='--', linewidth=0.7)  # Eixo y
#
# # Mostrando o gráfico
# plt.show()
#
#












