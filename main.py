import sys
s=open(sys.argv[1],encoding="utf-8").read() if len(sys.argv)>1 else sys.stdin.read()
lines=s.split("\n")
if lines and lines[-1]=="":lines.pop()
out=[]
for l in lines:
 a=list(l)
 for i in range(0,len(a)-1,2):a[i],a[i+1]=a[i+1],a[i]
 out.append("".join(a))
sys.stdout.write("\n".join(out)+("\n" if out else ""))
