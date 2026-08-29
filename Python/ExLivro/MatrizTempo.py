temps = [[0.0 for h in range(24)] for d in range(31)]

temps[0][0] = 10.0
for i in temps:
    print(i)

total = 0.0

for day in temps:
    total += day[11]

average = total / 31

print("Temperatura média ao meio-dia:", average)

highest = -100.0


for day in temps:
    for temp in day:
        if temp > highest:
            highest = temp

print("A maior temperatura foi:", highest)

hot_days = 0

for day in temps:
    if day[11] > 20.0:
        hot_days += 1

print(hot_days, "dias estavam quentes.")