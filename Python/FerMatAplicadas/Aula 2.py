from sympy import *
#ex1
# x,y = symbols('x y')
#
# y=-7*x**2+5200*x-80000
#
# print(y.subs(x,350))

#ex2
# x,y = symbols('x y')
# y=0.003*x**3-0.5*x**2-50*x+5000
# print(y.subs(x,1100))

#ex3
# c,x,t = symbols('c x t')
# c=x**2+2*x+300
# print(c.subs(x,20*t))

#ex4
# x= symbols('x')
# print(factor(x**2+8*x))

#ex5
# x,y = symbols('x y')
# print(factor(x**2*y**5+3*x**3*y**4-x**3*y**6))


# x = symbols('x')
# print(factor((x**2-5*x+6)/(x-2)))

#ex7
# x,y = symbols('x y')
# print(expand(x*(x+y)))

#ex8
# a,b = symbols('a b')
# print(expand((a+b)**2))

#ex9
# x,r,c = symbols('x r c')
# r=314*x
# c=179*x+10530
# p=solve(Eq(r,c),x)
# print(p)
# print(r.subs(x,p[0]))

#ex10
# import numpy as np
# coeff = [-2, 7, -20, 6]
# print(np.roots(coeff))

#ex11
# import matplotlib.pyplot as plt
# x=[-5,-4,-3,-2,-1,0,1,2,3,4,5]
# y=[25,16,9,4,1,0,1,4,9,16,25]
# plt.plot(x,y)
# plt.show()

#ex12
# import matplotlib.pyplot as plt
# import numpy as np
# x=np.linspace(-5,5,100)
# y=x**2
# plt.plot(x,y)
# plt.show()

#ex13
# import matplotlib.pyplot as plt
# import numpy as np
# x1=np.linspace(0,300,100)
# y1=186*x1
# y2=109*x1+11200
# plt.plot(x1,y1)
# plt.plot(x1,y2)
# plt.show()

#Aula pratica
#ex1
# print((11500+7000)/(300*(1-0.275)))

#ex2
# from sympy import *
# x,y = symbols('x y')
# print(expand((5*x+3*y+2*x*y)**3))

#ex3
# from sympy import *
# x,y = symbols('x y')
# print(factor(2*x**2*y**3+6*x**5*y**4-15*x**2*y**4))

#ex4
# from sympy import *
# x,y=symbols('x y')
# y=-120*x**2+4800*x
# print(y.subs(x,22))

#ex5
# import numpy as np
# coef=[-0.8,0.8,0]
# print(np.roots(coef))

#ex6
# import numpy as np
# coef=[-2,400,-15000]
# print(np.roots(coef))
























