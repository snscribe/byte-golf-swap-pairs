import os,sys
s=open('input.txt').read() if os.path.exists('input.txt') else sys.stdin.read()
o='\n'.join(''.join(l[i+1:i+2]+l[i] for i in range(0,len(l),2)) for l in s.splitlines())
if os.path.exists('input.txt'):open('output.txt','w').write(o+'\n' if o else '')
print(o)
