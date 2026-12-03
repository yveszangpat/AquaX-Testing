import glob,re,json,sys,os
ROOT=sys.argv[1]
tasks=[]
def sec_of(t,key):
    """Body of the first '## ' section whose heading contains key ('## Cases' or '## 4. Test steps (Cases)')."""
    m=re.search(r"^## [^\n]*"+re.escape(key)+r"[^\n]*\n",t,re.M)
    return t[m.end():].split("\n## ",1)[0] if m else ""
for f in sorted(glob.glob(os.path.join(ROOT,"test-tasks/TT-*.md"))):
    t=open(f,encoding="utf-8").read()
    tid=re.match(r"# (TT-\S+)",t).group(1)
    title=t.splitlines()[0].split("—",1)[-1].strip()
    surf=re.search(r"^\| Surface \| (.*) \|$",t,re.M).group(1)
    cases=[]
    sec=sec_of(t,"Cases")
    for l in sec.splitlines():
        if not re.match(r"\| \d+ \| TC-",l): continue
        c=[x.strip() for x in l.strip().strip("|").split(" | ")]
        if len(c)!=7: print("BAD",tid,len(c),l[:120]); continue
        ev=re.findall(r"`([^`]+)`",c[6])
        cases.append(dict(n=int(c[0]),id=c[1],type=c[2],prio=c[3],steps=c[4],expected=c[5],evidence=ev))
    data=re.findall(r"^- (\S+): (.*)$",sec_of(t,"Test data"),re.M)
    tasks.append(dict(id=tid,title=title,surface=surf,file=os.path.basename(f),cases=cases,data=data))
json.dump(tasks,open(sys.argv[2],"w"),ensure_ascii=False,indent=0)
