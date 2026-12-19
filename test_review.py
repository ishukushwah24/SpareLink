"""Test hosted code delivery without contacting a mail provider."""
from pathlib import Path
import os,runpy,tempfile,shutil,json,re
from unittest.mock import patch
with tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ,{},clear=True):
    target=Path(tmp)/'app.py'
    shutil.copy(Path(__file__).with_name('app.py'),target)
    app=runpy.run_path(str(target))
    db=app['db']
    app['mail_mode'].__globals__['host']='example.test'
    with db:
        uid=app['signin'](dict(action='register',role='Supplier',company='Example',area='Hingna',email='a@example.test',password='test-check-1234'))
        u=app['sql']('select * from users where id=?',(uid,)).fetchone()
        pending=app['snapshot'](u)
        assert not pending['parts'] and pending['me']['emailMode']=='pending'
        os.environ.update(RESEND_API_KEY='dummy',EMAIL_FROM='sender@example.test')
        with patch('http.client.HTTPSConnection') as conn:
            conn.return_value.getresponse.return_value.status=200
            app['change'](u,dict(action='sendCode'))
            msg=json.loads(conn.return_value.request.call_args.args[2])
            assert msg['to']==[u['email']]
            code=re.search(r'\d{6}',msg['text'])[0]
            app['change'](u,dict(action='confirmEmail',pin=code))
            assert app['snapshot'](u)['me']['confirmed']
            try:app['change'](u,dict(action='confirmEmail',pin=code))
            except ValueError:pass
            else:raise AssertionError('Reused code accepted')
    db.close()
    print('Pending status, simulated HTTPS email and single-use code passed.')
