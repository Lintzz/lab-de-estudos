# S = ‘abc_123_XYZ’
#
# S.lower()
# ‘abc_123_xyz’
#
# S.upper()
# ‘ ABC_123_XYZ’
#
# S.title()
# ‘Abc_123_Xyz’
#
# S.swapcase()
# ‘ABC_123_xyz’
#
# S.find(‘123’)
# 4
#
# S.find(‘m’)
# -1
#
# S.count(‘_’)
# 2
#
# S.replace(‘_’, ‘*’)
# ‘abc*123*XYZ’
#
# S.replace(‘123’, ‘xpto’)
# ‘abc_xpto_XYZ’
#
# S.partition(‘_’)
# (‘abc’, ‘_’, ‘123_XYZ’)
#
# S.partition(‘*’)
# (‘abc_123_XYZ’, ‘’, ‘’)
#
# S.split(‘_’)
# [‘abc’, ‘123’, ‘XYZ’]