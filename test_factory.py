"""Local regression tests for Factory accounts on a temporary database."""
import os
if os.getenv("SPARELINK_DATABASE_URL") or os.getenv("SPARELINK_PUBLIC_HOST"): raise SystemExit("Clear the server environment before running disposable local tests.")
import tempfile, shutil, runpy
from pathlib import Path

with tempfile.TemporaryDirectory() as folder:
    app=Path(folder)/'app.py'
    shutil.copy(Path(__file__).with_name('app.py'),app)
    env=runpy.run_path(str(app))
    db,sql,view=env['db'],env['sql'],env['snapshot']
    def post(user,action,**d):
        with db:
            env['change'](user,dict(action=action,**d))
    def denied(*args,**kwargs):
        try:post(*args,**kwargs)
        except ValueError:return
        raise AssertionError('Unexpected access')
    def register(name,role):
        with db:
            uid=env['signin'](dict(action='register',role=role,email=name+'@example.test',
                password='local-test-only',company=name,area='Wadi'))
        return sql('select * from users where id=?',(uid,)).fetchone()
    a=register('A','Factory')
    b=register('B','Supplier')
    x,y=a['shop'],b['shop']
    for u in [a,b]:
        post(u,'stock',shop=u['shop'],code='R1',name='Relay',qty=4,price=250)
    post(b,'enableFactory')
    b=sql('select * from users where id=?',(b['id'],)).fetchone()
    assert b['shop']==y and b['role']=='Factory'
    assert [p['shop'] for p in view(a)['parts']]==[y]
    assert [p['shop'] for p in view(a,True)['parts']]==[x]
    denied(a,'request',shop=x,code='R1',price=250,qty=1)
    denied(a,'stock',shop=y,code='R1',name='Relay',qty=2,price=200)
    post(a,'request',shop='All',code='R1',qty=1)
    oid=view(a)['orders'][0]['id']
    assert not view(a,True)['orders'] and not view(a,True)['inbox']
    denied(a,'quote',shop=x,id=oid,price=220,minutes=10)
    post(b,'quote',shop=y,id=oid,price=240,minutes=20)
    post(a,'chat',shop=y,id=oid,text='Pickup?')
    assert view(b)['me']['otherUnread']==2 and not view(b)['inbox']
    post(b,'seen',all=True,mode='Buyer',until=100)
    assert view(b)['me']['otherUnread']==2
    post(a,'accept',shop='All',id=oid,offer=view(a)['orders'][0]['offers'][0]['id'])
    post(a,'collect',shop='All',id=oid)
    assert view(b,True)['parts'][0]['qty']==3
    assert view(a,True)['parts'][0]['qty']==4
    db.close()
    print('Factory purchases, inventory, mode separation, inbox and self-order protection passed.')
