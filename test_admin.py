"""Exercise admin permissions on a disposable database."""
import os
if os.getenv("SPARELINK_DATABASE_URL") or os.getenv("SPARELINK_PUBLIC_HOST"): raise SystemExit("Clear the server environment before running disposable local tests.")
import tempfile, shutil, runpy
from pathlib import Path
with tempfile.TemporaryDirectory() as folder:
    app=Path(folder)/'app.py'
    shutil.copy(Path(__file__).with_name('app.py'),app)
    env=runpy.run_path(str(app))
    db,sql=env['db'],env['sql']
    def reject(fn,*args):
        try:
            with db:fn(*args)
        except ValueError:return
        raise AssertionError('Unexpected access')
    def user(i):return sql('select * from users where id=?',(i,)).fetchone()
    buyer,seller=user(1),user(2)
    reject(env['signin'],dict(action='register',email='new@example.test',company='X',password='x'*12,role='Admin',area='Wadi'))
    with db:admin=user(env['create_admin']('operator@example.test','t'*15))
    reject(env['signin'],dict(action='demo',uid=admin['id']))
    change=env['change']
    task=dict(action='moderate',operation='Verify',note='Checking supplier',target=2)
    for account in [buyer,seller]:
        reject(change,account,task)
        reject(env['admin_view'],account)
    with db:change(admin,task)
    assert env['snapshot'](buyer)['directory']['Hingna']['approved']
    with db:
        change(buyer,dict(action='request',shop='Hingna',qty=1,price=450,code='6205-2RS'))
        change(seller,dict(action='confirm',shop='Hingna',id=1))
    task['operation']='Suspend'
    reject(change,admin,task)
    with db:
        change(buyer,dict(action='collect',id=1,shop='All'))
        change(admin,task)
    assert not any(p['shop']=='Hingna' for p in env['snapshot'](buyer)['parts'])
    reject(env['signin'],dict(action='demo',uid=2))
    assert 'inbox' not in env['snapshot'](admin)
    with db:change(admin,dict(task,operation='Reactivate'))
    assert env['signin'](dict(action='demo',uid=2))==2
    assert not env['snapshot'](buyer)['directory']['Hingna']['approved']
    db.close()
    print('Admin access, suspension, inventory and reactivation passed.')
