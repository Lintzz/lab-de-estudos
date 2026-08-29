#ex1
# import matplotlib.pyplot as plt
# x=['marco','abril','maio','junho','julho']
# y=[35000,29000,27000,32000,33000]
# plt.plot(x,y)
# plt.show()

#ex2
import matplotlib.pyplot as plt
x=['marco','abril','maio','junho','julho']
y=[35000,29000,27000,32000,33000]
plt.plot(x,y,'b', linewidth=3)
plt.plot(x,y,'r o')
plt.ylim(0,40000)
plt.title('producao de marco a julho')
plt.xlabel('mes')
plt.ylabel('producao')
plt.show()

#ex3
import matplotlib.pyplot as plt
x=['seg','tex','qua','qui','sex']
y=[174,197,204,233,252]
plt.plot(x,y,linewidth=2)
plt.ylim(0,300)
plt.title('padaria')
plt.xlabel('dia')
plt.ylabel('demanda')
plt.show()

#ex4
# import matplotlib.pyplot as plt
# x=['marco','abril','maio','junho','julho']
# y=[35000,29000,27000,32000,33000]
# largura=0.5
# plt.bar(x,y,largura)
# plt.title('producao de marco a julho')
# plt.xlabel('mes')
# plt.ylabel('producao')
# plt.show()

# import matplotlib.pyplot as plt
# x=['marco','abril','maio','junho','julho']
# y=[35000,29000,27000,32000,33000]
# largura=0.5
# plt.barh(x,y,largura)
# plt.title('producao de marco a julho')
# plt.ylabel('mes')
# plt.xlabel('producao')
# plt.show()

#ex5
# import matplotlib.pyplot as plt
# import numpy as np
# mes=['marco','abril','maio','junho','julho']
# x=np.arange(5)
# y1=[35000,29000,27000,32000,33000]
# y2=[34000,33000,25000,37000,27000]
# largura=0.3
# plt.bar(x,y1,largura,color='r')
# plt.bar(x+largura,y2,largura,color='c')
# plt.xticks(x,mes)
# plt.title('producao de marco a julho')
# plt.xlabel('mes')
# plt.ylabel('producao')
# plt.legend(['prod 1', 'prod 2'], loc=1)
# plt.show()

#ex6
import matplotlib.pyplot as plt
x=[450,560,290]
cursos=['computador','eletrica','producao']
cores=['r','m','y']
plt.axis('equal')
plt.pie(x,labels=cursos,colors=cores,shadow=True,explode=(0.1,0,0),autopct='%1.1f%%')
plt.title('numero de estudantes por curso')
plt.show()

#ex7
# import matplotlib.pyplot as plt
# import  matplotlib.patches as patches
#
# fig=plt.figure()
# fig1=fig.add_subplot(111,aspect='equal')
# fig1.add_patch(patches.Rectangle((2,1),5,7,color="green"))
# plt.ylim(0,10)
# plt.xlim(0,10)
# plt.show()

#ex8
# import matplotlib.pyplot as plt
# import  matplotlib.patches as patches
#
# fig=plt.figure()
# fig1=fig.add_subplot(111,aspect='equal')
# fig1.add_patch(patches.Circle((7,6),5,color="blue"))
# plt.ylim(0,15)
# plt.xlim(0,15)
# plt.show()

#ex9
# import matplotlib.pyplot as plt
# import  matplotlib.patches as patches
#
# fig=plt.figure()
# fig1=fig.add_subplot(111,aspect='equal')
# fig1.add_patch(patches.Ellipse((8,5),7,3,color="black"))
# plt.ylim(0,15)
# plt.xlim(0,15)
# plt.show()

# #ex10
# import matplotlib.pyplot as plt
# import numpy as np
#
# x=np.linspace(-5,5,100)
# y=np.linspace(-5,5,100)
# x,y=np.meshgrid(x,y)
# z=x**2+y**2
# fig=plt.figure()
# ax=plt.axes(projection='3d')

# ax.plot_surface(x,y,z)
#
# plt.show()

#ex11
# import matplotlib.pyplot as plt
# import numpy as np
#
# fig=plt.figure()
# ax=plt.axes(projection='3d')
# z=np.linspace(0,15,1000)
# x=np.sin(z)
# y=np.cos(z)
# ax.plot3D(x,y,z,'red')
#
# plt.show()

#ex12
import matplotlib.pyplot as plt
import numpy as np

x=np.linspace(-5,5,100)
y=np.linspace(-5,5,100)
x,y=np.meshgrid(x,y)
z=-2*x**2+y**3
fig=plt.figure()
ax=plt.axes(projection='3d')
ax.plot_wireframe(x,y,z)

plt.show()

#ex13
# import matplotlib.pyplot as plt
# import numpy as np
#
# x=np.linspace(-10,10,100)
# y=np.linspace(-10,10,100)
# x,y=np.meshgrid(x,y)
# z=-2*x**2+y**3
# fig=plt.figure()
# ax=plt.axes(projection='3d')
# ax.contour3D(x,y,z,15)
#
# plt.show()








