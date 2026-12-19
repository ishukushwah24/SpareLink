"""Regression tests run on a temporary copy only."""
import os
if os.getenv("SPARELINK_DATABASE_URL") or os.getenv("SPARELINK_PUBLIC_HOST"): raise SystemExit("Clear the server environment before running disposable local tests.")
import tempfile, shutil, sqlite3, runpy
from pathlib import Path
with tempfile.TemporaryDirectory() as folder:
    path=Path(folder)
    shutil.copy(Path(__file__).with_name('app.py'),path)
    with sqlite3.connect(path/'sparelink.db') as conn:
        conn.executescript("""
            CREATE TABLE orders(id INTEGER PRIMARY KEY,shop TEXT,code TEXT,qty INTEGER,status TEXT);
            INSERT INTO orders VALUES(1,'Hingna','6205-2RS',2,'Reserved');
            CREATE TABLE parts(id INTEGER PRIMARY KEY,shop TEXT,code TEXT,name TEXT,qty INTEGER,price INTEGER,UNIQUE(shop,code));
            INSERT INTO parts VALUES(1,'Hingna','6205-2RS','Ball bearing',3,450);
            INSERT INTO parts VALUES(2,'Wadi','6205-2RS','Ball bearing',3,400);
        """)
    conn.close()
    m=runpy.run_path(str(path/'app.py'))
    db=m['db']
    def post(action,shop='Hingna',**fields):
        with db:
            db.execute('BEGIN IMMEDIATE')
            m['update'](dict(action=action,shop=shop,**fields),1)
    def rejected(*args,**kwargs):
        try:
            post(*args,**kwargs)
        except ValueError:
            return
        raise AssertionError('Should have rejected change')
    post('collect',id=1)
    assert m['part']('Hingna','6205-2RS')['qty']==3
    post('request','All',code='6205-2RS',qty=2)
    rejected('confirm',id=2)
    post('quote',id=2,price=410,minutes=15)
    post('quote','Wadi',id=2,price=385,minutes=35)
    assert m['part']('Hingna','6205-2RS')['qty']==3
    post('accept','All',id=2,offer=1)
    rejected('accept','All',id=2,offer=2)
    rejected('confirm','Wadi',id=2)
    assert m['part']('Wadi','6205-2RS')['qty']==3
    assert m['part']('Hingna','6205-2RS')['qty']==1
    post('cancel',id=2)
    rejected('cancel',id=2)
    assert m['part']('Hingna','6205-2RS')['qty']==3
    rejected('import',csv='code,name,qty,price\nA,B,1,25\nA,B,2,50')
    assert m['part']('Hingna','A') is None
    def register(name,role):
        with db:
            uid=m['signin'](dict(action='register',role=role,company=name,area='Wadi',
                email=name+'@example.test',password='test-12345678'))
        return db.execute('select * from users where id=?',(uid,)).fetchone()
    a,b=register('alpha','Buyer'),register('beta','Buyer')
    x,y=register('gamma','Supplier'),register('delta','Supplier')
    def change(user,action,shop='All',**fields):
        with db:
            m['change'](user,dict(action=action,shop=shop,**fields))
    def denied(*args,**kwargs):
        try:
            change(*args,**kwargs)
        except ValueError:
            return
        raise AssertionError('Unexpected access')
    item=dict(code='TEST',qty=3,name='Bearing',price=400)
    change(x,'stock',x['shop'],**item)
    denied(y,'stock',x['shop'],**item)
    denied(a,'stock',x['shop'],**item)
    change(a,'request',x['shop'],**item)
    assert not m['snapshot'](b)['orders'] and not m['snapshot'](y)['orders']
    request=m['snapshot'](a)['orders'][0]['id']
    denied(b,'cancel',id=request)
    denied(y,'confirm',y['shop'],id=request)
    change(x,'confirm',x['shop'],id=request)
    change(a,'collect',id=request)
    change(x,"profile",company="Gamma",area="Wadi",lat="21.1",lng="79.01")
    assert m["snapshot"](a)["directory"][x["shop"]]["lat"]==21.1
    denied(x,"profile",company="Gamma",area="Wadi",lat="100",lng="79")
    change(x,"profile",company="Gamma",area="Wadi",lat="",lng="")
    assert m["snapshot"](a)["directory"][x["shop"]]["lat"] is None
    change(x,'stock',x['shop'],**item,lend=True,surplus=True,verified=True)
    assert m['part'](x['shop'],'TEST')['verified']
    change(a,'request',x['shop'],**item,days=7)
    oid=m['snapshot'](a)['orders'][0]['id']
    change(x,'confirm',x['shop'],id=oid)
    change(a,'collect',id=oid)
    denied(y,'return',y['shop'],id=oid)
    change(x,'return',x['shop'],id=oid)
    denied(x,'return',x['shop'],id=oid)
    assert m['part'](x['shop'],'TEST')['qty']==3
    change(a,'request',code='TEST',qty=2)
    oid=m['snapshot'](a)['orders'][0]['id']
    change(x,'quote',x['shop'],id=oid,price=200,minutes=40)
    def current_offer():
        return m['snapshot'](a)['orders'][0]['offers'][0]['id']
    change(a,"chat",x["shop"],id=oid,text="Gate 2")
    assert m["snapshot"](x)["inbox"][0]["body"]=="Gate 2"
    assert all(r["body"]!="Gate 2" for u in (y,b) for r in m["snapshot"](u)["inbox"])
    denied(b,"chat",x["shop"],id=oid,text="wrong buyer")
    denied(y,"chat",x["shop"],id=oid,text="wrong supplier")
    denied(a,"chat",y["shop"],id=oid,text="no offer")
    denied(a,"chat",x["shop"],id=oid,text=" ")
    mid=m["snapshot"](x)["inbox"][0]["id"]
    change(y,"seen",x["shop"],id=oid,until=mid)
    assert not m["snapshot"](x)["inbox"][0]["seen"]
    change(x,"seen",x["shop"],id=oid,until=mid)
    assert m["snapshot"](x)["inbox"][0]["seen"]
    change(x,"chat",x["shop"],id=oid,text="Confirmed")
    assert m["snapshot"](a)["inbox"][0]["body"]=="Confirmed"
    old=current_offer()
    assert not m['snapshot'](y)['orders'][0]['offers']
    denied(b,'accept',id=oid,offer=old)
    change(x,'quote',x['shop'],id=oid,price=220,minutes=25)
    denied(a,'accept',id=oid,offer=old)
    latest=current_offer()
    with db:db.execute('update offers set created=0 where id=?',(latest,))
    denied(a,'accept',id=oid,offer=latest)
    change(x,'withdraw',x['shop'],id=oid,offer=latest)
    denied(a,'accept',id=oid,offer=latest)
    denied(x,'chat',x['shop'],id=oid,text='withdrawn')
    print('Chat and read permissions passed.')
    assert not m['snapshot'](a)['orders'][0]['offers']
    print('Offer expiry, revisions, withdrawal, loan return and isolation passed.')
    db.close()
    print('Passed legacy migration, reservations, CSV rollback and account isolation.')
