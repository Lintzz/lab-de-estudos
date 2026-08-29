from randommoddulo import randint
a = set()
while len(a) < 15:
    a.add(randint(1,30))

b = set(range(1,31)) - a

print(a)
print(b)