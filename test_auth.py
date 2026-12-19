"""Run python test_auth.py. Uses a disposable SQLite database and simulated providers."""
import json, os, re, runpy, shutil, tempfile, time
from pathlib import Path
from unittest.mock import patch

with tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ,{},clear=True):
    target=Path(tmp)/'app.py'
    shutil.copy(Path(__file__).with_name('app.py'),target)
    app=runpy.run_path(str(target))
    g=app['google_login'].__globals__
    db=g['db']
    g.update(host='example.test',google_client='example-client')
    os.environ.update(RESEND_API_KEY='dummy',EMAIL_FROM='sender@example.test')
    email='sample@gmail.com'
    uid=g['signin'](dict(action='register',role='Supplier',company='Example',area='Hingna',email=email,password='examplepass1234'))
    def reject(f,*args,**kw):
        try:f(*args,**kw)
        except ValueError:return
        raise AssertionError('Expected rejection')
    def identity(**kwargs):
        g['nonces']['browser']=('nonce1',time.time()+60)
        claims=dict(iss='https://accounts.google.com',aud='example-client',email_verified=True,nonce='nonce1',email=email,sub='example-user')
        claims.update(kwargs)
        with patch.dict(g,{'google_identity':lambda t:claims}):
            return g['google_login']({'credential':'test'},'browser')
    reject(identity,email_verified=False)
    reject(identity,nonce='wrong')
    reject(identity,aud='wrong')
    assert identity()==uid and identity()==uid
    reject(identity,sub='different')
    reject(g['google_login'],{'credential':'test'},'browser')
    assert g['sql']('select count(*) from users where email=?',(email,)).fetchone()[0]==1
    g['sessions']['active']=(uid,time.time()+500)
    with patch('http.client.HTTPSConnection') as conn:
        conn.return_value.getresponse.return_value.status=200
        g['recovery'](dict(action='resetStart',email=email))
        for _ in range(100):
            if conn.return_value.request.called:break
            time.sleep(.01)
        msg=json.loads(conn.return_value.request.call_args.args[2])
        assert msg['to']==[email] and 'reset' in msg['text']
        code=re.search(r'\d{6}',msg['text'])[0]
    change=dict(action='resetFinish',email=email,pin=code,password='another-example12',again='another-example12')
    reject(g['recovery'],dict(change,pin='bad'))
    g['recovery'](change)
    assert 'active' not in g['sessions']
    reject(g['recovery'],change)
    assert g['signin'](dict(action='login',email=email,password=change['password']))==uid
    g['reset_tokens'][uid]=[code,time.time()-1,5]
    reject(g['recovery'],change)
    db.close()
    print('Mock Google identity checks, email reset, replay protection and expiry passed.')
