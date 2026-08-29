def is_prime(num):
    if num <= 1:
        return False
    for i in range(2, int(1+num**0.5)):
        if num % i == 0:
            return False

    return True


for i in range(1, 20):
     if is_prime(i):
        print(i, end=" ")
print()