import sqlite3, json
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

root = Path(__file__).resolve().parent
import os
url=os.getenv("SPARELINK_DATABASE_URL")
host=os.getenv("SPARELINK_PUBLIC_HOST","").lower()
if host:
    import re
    if not url or not re.fullmatch(r"[a-z0-9.-]+",host):
        raise SystemExit("Public mode needs a PostgreSQL URL and hostname.")
if url:
    from postgres_db import Postgres
    db=Postgres(url)
else:
    db=sqlite3.connect(root/'sparelink.db',check_same_thread=False)
    db.row_factory=sqlite3.Row
sql = db.execute
def insert_id(q,args):
    return sql(q+' returning id',args).fetchone()[0] if url else sql(q,args).lastrowid
sql('CREATE TABLE IF NOT EXISTS parts(id INTEGER PRIMARY KEY, shop TEXT, code TEXT, name TEXT, qty INTEGER, price INTEGER, UNIQUE(shop,code))')
sql('CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, shop TEXT, code TEXT, qty INTEGER, status TEXT)')
if not sql('SELECT 1 FROM parts').fetchone() and not any(r[1]=='minimum' for r in sql('pragma table_info(parts)')):
    db.executemany('INSERT INTO parts(shop,code,name,qty,price) VALUES(?,?,?,?,?)', [
        ('Hingna','6205-2RS','Ball bearing',5,450),('Wadi','6205-2RS','Ball bearing',3,400),
        ('Butibori','A42','Drive belt',12,280),('Wadi','M18','Proximity sensor',6,760),
        ('Hingna','6204-ZZ','Ball bearing',9,360),('Butibori','V12','Solenoid valve',4,890)])
    db.executemany('INSERT INTO parts(shop,code,name,qty,price) VALUES(?,?,?,?,?)', [
        ('Wadi','A42','Drive belt',5,320),('Hingna','M18','Proximity sensor',2,840),
        ('Butibori','6205-2RS','Ball bearing',15,380),('Wadi','V12','Solenoid valve',0,865),
        ('Hingna','K24','Control relay',8,295),('Butibori','K24','Control relay',1,275)])
import csv, io, time, os
for field in ['created','reserved','collected','rate','sos']:
    if field not in [r[1] for r in sql('pragma table_info(orders)')]:
        sql(f'alter table orders add column {field} INTEGER')
db.commit()
shops = ['Hingna','Wadi','Butibori']
port = int(os.getenv('PORT' if host else 'SPARELINK_PORT','8000'))

def check(condition, message):
    if not condition:
        raise ValueError(message)

def part(shop,code):
    return sql('select * from parts where shop=? and code=?',(shop,code)).fetchone()

def stock(shop,d):
    code,name = d['code'].strip().upper(),d['name'].strip()
    qty,price = int(d['qty']),int(d['price'])
    check(0<len(code)<=50 and 0<len(name)<=80 and 0<=qty<=100000 and 0<price<=100000000,'Check part details, price and stock.')
    sql('''INSERT INTO parts(shop,code,name,qty,price) VALUES(?,?,?,?,?)
        ON CONFLICT(shop,code) DO UPDATE SET name=excluded.name,qty=excluded.qty,price=excluded.price''',
        (shop,code,name,qty,price))
    sql('update parts set verified=NULL where shop=? and code=?',(shop,code))
    return code

def update(d,owner):
    shop,action = d['shop'],d['action']
    now = int(time.time())
    
    if action=='stock':
        code=stock(shop,d)
        sql('update parts set surplus=?,lend=?,verified=? where shop=? and code=?',
            (int(bool(d.get('surplus'))),int(bool(d.get('lend'))),now if d.get('verified') else None,shop,code))
    elif action=='verify':
        check(sql('update parts set verified=? where shop=? and id=? and qty=?',
                 (now,shop,d['id'],int(d['qty']))).rowcount,'Stock changed. Check quantity again.')
        return 'Stock verified'
    elif action=='import':
        rows=csv.DictReader(io.StringIO(d['csv'].lstrip('\ufeff')))
        check(rows.fieldnames==['code','name','qty','price'],'Use the template headers in order.')
        seen=set()
        for i,row in enumerate(rows,2):
            try:
                code=stock(shop,row)
                check(code not in seen and None not in row and i<=501,'Invalid row')
                seen.add(code)
            except (ValueError,TypeError,AttributeError):
                raise ValueError(f'Check row {i} for duplicates, missing fields or invalid values. Limit 500 rows.')
        check(seen,'File is empty.')
        return f'{len(seen)} stock records saved.'
    elif action=='request':
        code,qty=d['code'].strip().upper(),int(d['qty'])
        check(0<len(code)<=50 and 1<=qty<=100000,'Enter an exact code and quantity.')
        p=part(shop,code)
        check(shop=='All' or (p and p['qty']>=qty and p['price']==int(d['price'])),'Stock or price changed. Please search again.')
        check(not p or qty>=p['minimum'],'Minimum order quantity not met.')
        days=int(d.get('days',0))
        check(days==0 or (p and p['lend'] and 1<=days<=30),'Loan option unavailable.')
        order=insert_id("insert into orders(shop,code,qty,status,created,rate,sos,owner) values(?,?,?,'Pending',?,?,?,?)",
            (shop,code,qty,now,p['price'] if p else None,int(shop=='All'),owner))
        if days:sql('update orders set days=? where id=?',(days,order))
    else:
        r=sql('select * from orders where id=?',(int(d['id']),)).fetchone()
        check(r,'Request missing.')
        if action in ('quote','withdraw','accept'):
            check(r['shop']=='All' and r['status']=='Pending','SOS already closed.')
            if action=='quote':
                p=part(shop,r['code'])
                check(p and p['qty']>=r['qty']>=p['minimum'],'Check available stock and minimum order.')
                price,minutes=int(d['price']),int(d['minutes'])
                check(1<=price<=100000000 and 1<=minutes<=1440,'Check price and pickup time.')
                sql('delete from offers where request_id=? and shop=?',(r['id'],shop))
                sql('insert into offers(request_id,shop,price,minutes,created) values(?,?,?,?,?)',
                    (r['id'],shop,price,minutes,now))
                return 'Offer sent. Stock is reserved only after acceptance.'
            if action=='withdraw':
                check(sql('delete from offers where id=? and shop=? and request_id=?',
                          (d['offer'],shop,r['id'])).rowcount,'Offer changed.')
                return 'Offer withdrawn'
            offer=sql('select * from offers where id=? and request_id=?',(d['offer'],r['id'])).fetchone()
            check(offer and now-offer['created']<1800,'Offer changed or expired. Review current offers.')
            p=part(offer['shop'],r['code'])
            check(p and r['qty']>=p['minimum'],'Minimum order changed.')
            check(sql('update parts set qty=qty-? where shop=? and code=? and qty>=?',
                  (r['qty'],offer['shop'],r['code'],r['qty'])).rowcount,'Stock no longer available.')
            sql("update orders set shop=?,status='Reserved',reserved=?,rate=?,pickup=? where id=?",
                (offer['shop'],now,offer['price'],now+60*offer['minutes'],r['id']))
            return 'Offer accepted and stock reserved'
        elif action=='confirm':
            check(r['status']=='Pending' and r['shop']==shop and shop!='All','Request no longer available.')
            p=part(shop,r['code'])
            check(p and p['qty']>=r['qty']>=p['minimum'],'Check available stock and minimum order.')
            check(not r['days'] or p['lend'],'Supplier no longer lends this item.')
            check(r['rate'] in [None,p['price']],'Price changed. Ask the buyer to request again.')
            sql('update parts set qty=qty-? where id=?',(r['qty'],p['id']))
            sql("update orders set shop=?,status='Reserved',reserved=?,rate=? where id=?",(shop,now,p['price'],r['id']))
        elif action=='collect' and r['status']=='Reserved':
            if r['days']:
                sql("update orders set status='On loan',collected=?,due=? where id=?",(now,now+r['days']*86400,r['id']))
            else:
                sql("update orders set status='Collected',collected=? where id=?",(now,r['id']))
        elif action=='return' and r['status']=='On loan' and shop==r['shop']:
            sql("update orders set status='Returned',returned=? where id=?",(now,r['id']))
            sql('update parts set qty=qty+?,verified=NULL where shop=? and code=?',(r['qty'],shop,r['code']))
        elif action=='cancel' and r['status'] in ['Pending','Reserved']:
            if r['status']=='Reserved':
                sql('update parts set qty=qty+? where shop=? and code=?',(r['qty'],r['shop'],r['code']))
            sql("update orders set status='Cancelled' where id=?",(r['id'],))
        elif action=='decline' and r['status']=='Pending' and shop==r['shop']:
            sql("update orders set status='Declined' where id=?",(r['id'],))
        else:
            raise ValueError('Request has already changed.')
    return 'Saved'

import hashlib, secrets, hmac, base64, re

from http.server import ThreadingHTTPServer
import threading
lock=threading.RLock()
sql("""CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY, email TEXT UNIQUE, company TEXT, area TEXT,
    role TEXT, shop TEXT UNIQUE, salt BLOB, digest BLOB, demo INTEGER)""")
sql("CREATE TABLE IF NOT EXISTS photos(part INTEGER PRIMARY KEY, photo BLOB, version TEXT)")
if 'owner' not in [r[1] for r in sql('pragma table_info(orders)')]:
    sql('alter table orders add column owner integer default 1')
for uid,shop in enumerate([None]+shops,1):
    sql('INSERT OR IGNORE INTO users VALUES(?,?,?,?,?,?,NULL,NULL,1)',
        (uid,None,(shop+' Parts') if shop else 'Metro Works',shop or 'Hingna','Supplier' if shop else 'Buyer',shop))
if url:sql("select setval(pg_get_serial_sequence('users','id'),(select max(id) from users))")
sql("CREATE TABLE IF NOT EXISTS locations(shop TEXT PRIMARY KEY, lat REAL, lng REAL)")
db.executemany('insert or ignore into locations values(?,?,?)',[
    ('Hingna',21.1072,78.998),('Wadi',21.1516,78.979),('Butibori',20.937,79.002)])
sql("""CREATE TABLE IF NOT EXISTS offers(
   id INTEGER PRIMARY KEY AUTOINCREMENT, request_id INTEGER, shop TEXT,
   price INTEGER, minutes INTEGER, created INTEGER, UNIQUE(request_id,shop))""")
for table,columns in [('parts',['verified','surplus','lend']),('orders',['days','due','returned','pickup'])]:
    for column in columns:
        if column not in [r[1] for r in sql(f'pragma table_info({table})')]:
            sql(f'alter table {table} add column {column} INTEGER')
# Use a generated ID so existing registrations keep their IDs during upgrade.
if not sql("select 1 from users where demo=1 and role='Factory'").fetchone():
    sql("insert into users(company,area,role,shop,demo) values('Vidarbha Works','Hingna','Factory','FactoryDemo',1)")
    sql("insert into locations values('FactoryDemo',21.098,79.015)")
    sql("insert into parts(shop,code,name,qty,price,lend,surplus) values('FactoryDemo','BR-88','Roller bearing',6,520,1,1)")
db.commit()
sql("create table if not exists gallery(part integer, photo blob, version text primary key, pos integer)")
sql("create table if not exists saved(uid integer, part integer, primary key(uid,part))")
columns={r[1] for r in sql('pragma table_info(parts)')}
for name,decl in [('brand',"text default ''"),('maker',"text default ''"),('specs',"text default ''"),('condition',"text default 'Unspecified'"),('minimum','integer default 1')]:
    if name not in columns:
        sql(f'alter table parts add column {name} {decl}')
if 'brand' not in columns:
    for i,key in enumerate(['Hingna','Wadi','Butibori','FactoryDemo']):
        brand=['Axisline','Forgewell','Axisline','Torqfield'][i]
        sql("update parts set brand=?,maker=?,condition=?,specs=? where shop=?",
            (brand,brand+' Industries',['New','Refurbished','New','Used'][i],
             'Illustrative demo part. Confirm specifications with supplier.',key))
db.commit()

def listing_details(shop,d):
    p=part(shop,d['code'].strip().upper())
    values=[]
    for field,size in [('brand',64),('maker',100),('specs',1600),('condition',20)]:
        text=d.get(field,p[field]).strip()
        check(len(text)<=size,'Listing field too long.')
        values.append(text)
    check(values[-1] in ('New','Used','Refurbished','Unspecified'),'Choose a condition.')
    minimum=int(d.get('minimum',p['minimum']))
    check(1<=minimum<=100000,'Invalid minimum order.')
    sql('update parts set brand=?,maker=?,specs=?,condition=?,minimum=? where id=?',(*values,minimum,p['id']))
    images=d.get('pictures') or ([d['photo']] if d.get('photo') else [])
    check(isinstance(images,list) and len(images)<=4,'Choose up to four photos.')
    existing={}
    if 'originalGallery' in d:
        for table in ('photos','gallery'):
            order=' order by pos' if table=='gallery' else ''
            for row in sql('select version,photo from '+table+' where part=?'+order,(p['id'],)):
                existing[row['version']]=row['photo']
        check(list(existing)==d['originalGallery'],'Photos changed. Reopen this listing to edit the latest gallery.')
    if images or d.get('removePhotos') or 'originalGallery' in d:
        sql('delete from gallery where part=?',(p['id'],))
        sql('delete from photos where part=?',(p['id'],))
    for i,image in enumerate(images):
        check(isinstance(image,str),'Invalid photo.')
        if image.startswith('keep:'):
            version=image[5:]
            check(version in existing,'Invalid gallery selection.')
            raw=existing.pop(version)
        else:
            version=secrets.token_hex(8)
            raw=base64.b64decode(image,validate=True)
        check(raw.startswith(b'\xff\xd8\xff') and raw.endswith(b'\xff\xd9') and len(raw)<1500000,'Use a smaller image.')
        params=(p['id'],raw,version)
        if i:sql('insert into gallery values(?,?,?,?)',(*params,i))
        else:sql('insert into photos values(?,?,?)',params)

def remove_listing(shop,d):
    p=sql('select * from parts where id=? and shop=?',(d['id'],shop)).fetchone()
    check(p and p['code']==d['code'],'Listing no longer available.')
    check(not sql("select 1 from orders where shop=? and code=? and status in ('Pending','Reserved','On loan')",(shop,p['code'])).fetchone(),
        'Resolve open requests, reservations or loans before deleting this listing.')
    check(not sql("select 1 from offers q join orders o on o.id=q.request_id where q.shop=? and o.code=? and o.status='Pending' and q.created>?",(shop,p['code'],int(time.time())-1800)).fetchone(),
          'Withdraw the active SOS offer first.')
    for t in ('photos','gallery','saved'):
        sql(f'delete from {t} where part=?',(p['id'],))
    sql('delete from parts where id=?',(p['id'],))
    return 'Listing deleted'

sessions={}

def save_pin(shop,d):
    if not shop or 'lat' not in d:return
    if not d.get('lat') and not d.get('lng'):
        sql("delete from locations where shop=?",(shop,))
        return
    check(d.get('lat') and d.get('lng'),'Enter both coordinates.')
    lat,lng=float(d['lat']),float(d['lng'])
    check(-85<=lat<=85 and -180<=lng<=180,'Invalid pickup coordinates.')
    sql("insert into locations values(?,?,?) on conflict(shop) do update set lat=excluded.lat,lng=excluded.lng",(shop,lat,lng))

def digest(password,salt):
    return hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000)

def profile(d):
    name=d['company'].strip()
    check(1<=len(name)<=45 and d['area'] in shops,'Choose a valid company name and area.')
    return name,d['area']

def signin(d):
    if d['action']=='demo':
        if d['uid']=='factory':
            row=sql("select * from users where demo=1 and role='Factory'").fetchone()
        else:
            row=sql('select * from users where id=? and demo=1',(int(d['uid']),)).fetchone()
        check(row and row['role']!='Admin','Unknown demo')
        check(active(row['id']),'This account is suspended.')
        return row['id']
    email=d['email'].strip().lower()
    password=d['password']
    check(len(email)<=160 and re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+',email),'Enter a valid email address.')
    check(10<=len(password)<=128,'Use 10 to 128 characters for your password.')
    row=sql('select * from users where email=?',(email,)).fetchone()
    if d['action']=='register':
        check(not row,'Email already registered.')
        name,area=profile(d)
        role=d['role']
        check(role in ['Buyer','Supplier','Factory'],'Select a role.')
        key=secrets.token_hex(8) if role in ('Supplier','Factory') else None
        salt=secrets.token_bytes(16)
        uid=insert_id('insert into users(email,company,area,role,shop,salt,digest,demo) values(?,?,?,?,?,?,?,0)',(email,name,area,role,key,salt,digest(password,salt)))
        save_pin(key,d)
        return uid
    check(row and hmac.compare_digest(row['digest'],digest(password,row['salt'])),'Incorrect email or password.')
    check(active(row['id']),'This account is suspended.')
    return row['id']

sql("""create table if not exists inbox(
 id integer primary key, recipient integer not null, sender integer not null,
 request_id integer not null, shop text not null, kind text not null,
 body text not null, created integer not null, seen integer default 0)""")
sql('create index if not exists incoming on inbox(recipient,id)')
sql('create index if not exists outgoing on inbox(sender,kind,id)')
db.commit()

def deliver(actor,recipient,order,key,kind,body):
    sql('insert into inbox(recipient,sender,request_id,shop,kind,body,created) values(?,?,?,?,?,?,?)',
        (recipient,actor,order,key,kind,body,int(time.time())))

def communicate(u,d):
    actor=u['id']
    if d['action']=='seen':
        if d.get('all'):
            sql('update inbox set seen=1 where recipient=? and id<=?',(actor,int(d['until'])))
        else:
            sql('update inbox set seen=1 where recipient=? and request_id=? and shop=? and id<=?',
                (actor,int(d['id']),d['shop'],int(d['until'])))
        return 'Read'
    key=d['shop']
    order=sql('select * from orders where id=?',(int(d['id']),)).fetchone()
    vendor=sql('select id from users where shop=? and demo=?',(key,u['demo'])).fetchone()
    check(order and vendor and order['owner']!=vendor['id'] and actor in (order['owner'],vendor['id']),'Unknown conversation.')
    check(sql('select id from users where id=? and demo=?',(order['owner'],u['demo'])).fetchone(),'Wrong network.')
    check(order['status'] in ('Pending','Reserved','On loan'),'Conversation closed.')
    check(order['shop']==key or (order['shop']=='All' and
        sql('select 1 from offers where request_id=? and shop=?',(order['id'],key)).fetchone()),'No active offer or direct request.')
    text=d['text'].strip()
    check(0<len(text)<=800,'Use 1 to 800 characters.')
    peer=vendor['id'] if actor==order['owner'] else order['owner']
    deliver(actor,peer,order['id'],key,'chat',text)
    return 'Sent'

def alert_change(u,d):
    action=d['action']
    titles={'request':'New request','confirm':'Stock reserved','quote':'Offer submitted',
        'withdraw':'Offer withdrawn','accept':'Offer accepted','decline':'Request declined',
        'collect':'Pickup recorded','return':'Loan returned','cancel':'Request cancelled'}
    if action not in titles:return
    if action=='request':
        o=sql('select * from orders where owner=? order by id desc limit 1',(u['id'],)).fetchone()
    else:
        o=sql('select * from orders where id=?',(d['id'],)).fetchone()
    if u['role']=='Supplier':
        deliver(u['id'],o['owner'],o['id'],u['shop'],'event',titles[action])
        return
    if o['shop']=='All' or action=='accept':
        peers=sql("select id,shop from users where role in ('Supplier','Factory') and demo=?",(u['demo'],)).fetchall()
    else:
        peers=sql("select id,shop from users where shop=? and demo=?",(o['shop'],u['demo'])).fetchall()
    for peer in peers:
        if peer['id']==o['owner'] or not active(peer['id']):continue
        title=titles[action]
        if action=='request' and o['sos']:title='New emergency SOS'
        if action=='accept' and o['shop']!=peer['shop']:title='SOS closed'
        deliver(u['id'],peer['id'],o['id'],peer['shop'],'event',title)

def mailbox(uid):
    rows=sql("""select i.*,o.code,u.company as peer from inbox i join orders o on o.id=i.request_id
        join users u on u.id=case when i.sender=? then i.recipient else i.sender end
        where i.recipient=? or (i.sender=? and i.kind='chat') order by i.id desc""",(uid,uid,uid))
    return [dict(r) for r in rows]

sql("""CREATE TABLE IF NOT EXISTS moderation(
 uid INTEGER PRIMARY KEY, suspended INTEGER DEFAULT 0, approved INTEGER DEFAULT 0)""")
sql("""CREATE TABLE IF NOT EXISTS audit(
 id INTEGER PRIMARY KEY, actor INTEGER, subject INTEGER, event TEXT, note TEXT, occurred INTEGER)""")
db.commit()

def audit(actor,subject,event,note=''):
    sql('insert into audit(actor,subject,event,note,occurred) values(?,?,?,?,?)',
        (actor,subject,event,note,int(time.time())))

def create_admin(email,password):
    email=email.strip().lower()
    check(len(email)<=160 and re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+',email),'Enter a valid email.')
    check(12<=len(password)<=128,'Use 12 to 128 characters.')
    check(not sql("select 1 from users where email=?",(email,)).fetchone(),'This email is already in use. Choose a separate admin email.')
    salt=secrets.token_bytes(16)
    uid=insert_id("insert into users(email,company,area,role,salt,digest,demo) values(?,?,?,'Admin',?,?,0)",
            (email,'Network admin','Nagpur',salt,digest(password,salt)))
    audit(uid,uid,'Admin created')
    return uid

def active(uid):
    return not sql('select 1 from moderation where uid=? and suspended=1',(uid,)).fetchone()

sql("""CREATE TABLE IF NOT EXISTS review12(
 uid INTEGER PRIMARY KEY, confirmed INTEGER DEFAULT 0, proof BLOB, submitted INTEGER, joined INTEGER)""")
db.commit()
def mail_mode():
    if os.getenv('RESEND_API_KEY') and os.getenv('EMAIL_FROM'):return 'resend'
    if os.getenv('SMTP_HOST') and os.getenv('SMTP_FROM'):return 'smtp'
    return 'pending' if host else 'terminal'

codes={}
limits={}
def limit(key,count,seconds):
    now=time.time()
    hits=[t for t in limits.get(key,[]) if t>now-seconds]
    check(len(hits)<count,'Too many attempts. Please wait before trying again.')
    hits.append(now)
    limits[key]=hits
    if len(limits)>5000:
        for k in list(limits):
            if limits[k][-1]<now-3600:del limits[k]

def send_mail(u,subject,body):
    import smtplib,ssl
    from email.message import EmailMessage
    if mail_mode()=='resend':
        import http.client
        conn=http.client.HTTPSConnection('api.resend.com',timeout=8)
        try:
            payload=dict(to=[u['email']],subject=subject,
                text=body)
            payload['from']=os.environ['EMAIL_FROM']
            conn.request('POST','/emails',json.dumps(payload),{'Authorization':'Bearer '+os.environ['RESEND_API_KEY'],
                'Content-Type':'application/json','User-Agent':'SpareLink/12'})
            response=conn.getresponse()
            check(200<=response.status<300,'Delivery failed. Ask the administrator to check the email service.')
    
        except (OSError,http.client.HTTPException):
            raise ValueError('Email service unavailable. Try again in a minute.')
        finally:conn.close()
    elif mail_mode()=='smtp':
        try:
            msg=EmailMessage()
            msg['Subject']=subject
            msg['From']=os.environ['SMTP_FROM']
            msg['To']=u['email']
            msg.set_content(body)
            with smtplib.SMTP(os.environ['SMTP_HOST'],int(os.getenv('SMTP_PORT','587')),timeout=8) as client:
                client.starttls(context=ssl.create_default_context())
                if os.getenv('SMTP_USER'):client.login(os.environ['SMTP_USER'],os.environ['SMTP_PASSWORD'])
                client.send_message(msg)
        except (OSError,KeyError,ValueError,smtplib.SMTPException):
            raise ValueError('Email delivery failed. Check SMTP settings and retry in a minute.')


def email_code(u):
    import smtplib,ssl
    from email.message import EmailMessage
    uid=u['id']
    limit(('send',uid),1,60)
    limit(('hour',uid),5,3600)
    code=f'{secrets.randbelow(1000000):06d}'
    if mail_mode() in ('resend','smtp'):
        send_mail(u,'Verify your SpareLink email','Your SpareLink verification code is '+code+'. It expires in 10 minutes. Do not share it.')
        message='Check your email for a six-digit code.'
    else:
        check(not host,'Email delivery not configured.')
        print(f'Local test code for account #{uid} · {code}',flush=True)
        message='Test mode · See the Python terminal for your code.'
    codes[uid]=[code,time.time()+600,5]
    return message

def review_status(u):
    r=sql('select confirmed,submitted from review12 where uid=?',(u['id'],)).fetchone()
    return dict(confirmed=bool(r and r['confirmed']>=(2 if host else 1)),submitted=r and r['submitted'],
        approved=bool(sql('select 1 from moderation where uid=? and approved=1',(u['id'],)).fetchone()),
        emailMode=mail_mode(),public=bool(host))

def review_action(u,d):
    uid=u['id']
    check(not u['demo'],'Use a registered account.')
    sql('insert or ignore into review12(uid) values(?)',(uid,))
    if d['action']=='sendCode':
        check(not review_status(u)['confirmed'],'Code already checked.')
        return email_code(u)
    if d['action']=='confirmEmail':
        token=codes.get(uid)
        check(token and token[1]>time.time() and token[2]>0,'Request a new verification code.')
        token[2]-=1
        check(hmac.compare_digest(token[0],str(d['pin']).strip()),'Incorrect verification code.')
        codes.pop(uid,None)
        sql('update review12 set confirmed=? where uid=?',(1 if mail_mode()=='terminal' else 2,uid))
        audit(uid,uid,'Local code checked' if mail_mode()=='terminal' else 'Email confirmed')
        return 'Code accepted'
    check(u['shop'] and review_status(u)['confirmed'],'Check your email code first.')
    raw=base64.b64decode(d['document'],validate=True)
    check(raw.startswith(b'\xff\xd8\xff') and raw.endswith(b'\xff\xd9') and len(raw)<1500000,'Choose a smaller JPEG.')
    sql('update review12 set proof=?,submitted=? where uid=?',(raw,int(time.time()),uid))
    sql('update moderation set approved=0 where uid=?',(uid,))
    audit(uid,uid,'Business proof submitted')
    return 'Submitted for admin review'

def admin_view(u):
    check(u['role']=='Admin','Admin access required.')
    def rows(query):
        return [dict(row) for row in sql(query)]
    accounts=rows("""select id,company,area,role,demo,email,joined,submitted,coalesce(confirmed,0) as confirmed,coalesce(suspended,0) as suspended,
        coalesce(approved,0) as approved from users left join moderation on moderation.uid=users.id left join review12 on review12.uid=users.id
        where role!='Admin' order by id desc""")
    inventory=rows("""select p.id,u.company,u.demo,p.code,p.name,p.qty,p.price,p.verified,p.surplus,
        coalesce(m.suspended,0) as suspended from parts p join users u on p.shop=u.shop
        left join moderation m on m.uid=u.id order by p.qty,p.code""")
    requests=rows("""select o.id,o.created,o.status,o.code,o.qty,o.sos,b.company as buyer,b.demo,
        coalesce(s.company,'Network') as supplier from orders o join users b on b.id=o.owner
        left join users s on o.shop=s.shop order by o.id desc""")
    events=rows("""select a.id,a.occurred,a.event,a.note,t.company,t.demo,a.subject,a.actor
        from audit a join users t on a.subject=t.id order by a.id desc""")
    return dict(storage='PostgreSQL' if url else 'SQLite',emailMode=mail_mode(),me=dict(id=u['id'],role='Admin',company=u['company'],area=u['area'],demo=0),
                users=accounts,inventory=inventory,requests=requests,events=events)

def moderate(u,d):
    check(u['role']=='Admin' and d['action']=='moderate','Admin access required.')
    target=sql("select * from users where id=? and role!='Admin'",(int(d['target']),)).fetchone()
    check(target,'Account unavailable.')
    uid=target['id']
    op=d['operation']
    note=d['note'].strip()
    check(2<=len(note)<=160,'Enter a reason between 2 and 160 characters.')
    sql('insert or ignore into moderation(uid) values(?)',(uid,))
    state=sql('select * from moderation where uid=?',(uid,)).fetchone()
    if op in ('Verify','Revoke'):
        check(target['role'] in ('Supplier','Factory') and not state['suspended'],'Select an active supplier.')
        if op=='Verify' and not target['demo']:
            status=review_status(target)
            check(status['confirmed'] and status['submitted'],'Email check and business proof required.')
        check(bool(state['approved'])!=(op=='Verify'),'Supplier status has changed.')
        sql('update moderation set approved=? where uid=?',(int(op=='Verify'),uid))
    else:
        check(op in ('Suspend','Reactivate') and bool(state['suspended'])!=(op=='Suspend'),'Account status has changed.')
        if op=='Suspend':
            check(not sql("""select 1 from orders where status in ('Reserved','On loan')
                and (owner=? or shop=?)""",(uid,target['shop'])).fetchone(),
                'Resolve active reservations and loans before suspending this account.')
            if target['role'] in ('Buyer','Factory'):
                sql("update orders set status='Cancelled' where owner=? and status='Pending'",(uid,))
            if target['shop']:
                sql("update orders set status='Declined' where shop=? and status='Pending'",(target['shop'],))
                sql("delete from offers where shop=? and request_id in (select id from orders where status='Pending')",(target['shop'],))
            for token,(user,_) in list(sessions.items()):
                if user==uid:sessions.pop(token,None)
        sql('update moderation set suspended=?,approved=0 where uid=?',(int(op=='Suspend'),uid))
    audit(u['id'],uid,op,note)
    return 'Account updated'

def snapshot(u,selling=False):
    if u['role']=='Admin':return admin_view(u)
    factory=u['role']=='Factory'
    sup=u['role']=='Supplier' or (factory and selling)
    directory={r['shop']:dict(r) for r in sql('select shop,area,company,lat,lng,coalesce(approved,0) as approved,coalesce(suspended,0) as suspended from users left join locations using(shop) left join moderation on uid=users.id where demo=? and role in (\'Supplier\',\'Factory\')',(u['demo'],))}
    if host and not u['demo'] and not review_status(u)['confirmed']:
        info={k:u[k] for k in ['id','role','email','area','company','shop','demo']}
        if factory:info.update(factory=True,role='Supplier' if sup else 'Buyer',otherUnread=0)
        info.update(review_status(u))
        return dict(me=info,directory={},parts=[],orders=[],inbox=[])
    if host and not u['demo']:
        directory={k:v for k,v in directory.items() if v['approved'] or k==u['shop']}
    parts=[dict(r) for r in sql('select parts.*,photos.version from parts left join photos on parts.id=photos.part') if r['shop'] in directory and not directory[r['shop']]['suspended'] and ((r['shop']==u['shop'])==sup)]
    saved_ids={r[0] for r in sql('select part from saved where uid=?',(u['id'],))}
    extra={}
    for r in sql('select part,version from gallery order by pos'):
        extra.setdefault(r['part'],[]).append(r['version'])
    for item in parts:
        item['saved']=item['id'] in saved_ids
        item['pictures']=([item['version']] if item['version'] else [])+extra.get(item['id'],[])
    orders=[dict(r) for r in sql('select orders.*,users.company as buyer from orders join users on users.id=orders.owner where users.demo=? order by orders.id desc',(u['demo'],)) if
            (sup and r['owner']!=u['id'] and (r['shop']==u['shop'] or (r['shop']=='All' and r['status']=='Pending'))) or (not sup and r['owner']==u['id'])]
    for key,info in directory.items():
        info['completed']=sql("select count(*) from orders where shop=? and status in ('Collected','Returned')",(key,)).fetchone()[0]
    for order in orders:
        order['offers']=[]
        if order['shop']=='All' and order['status']=='Pending':
            for row in sql('select * from offers where request_id=? order by minutes,price',(order['id'],)):
                if row['shop'] not in directory:continue
                if sup and row['shop']!=u['shop']:continue
                p=part(row['shop'],order['code'])
                order['offers'].append(dict(row,available=bool(p and p['qty']>=order['qty']>=p['minimum'])))
    info={k:u[k] for k in ['id','role','email','area','company','shop','demo']}
    if not u['demo']:info.update(review_status(u))
    messages=mailbox(u['id'])
    if factory:
        info.update(factory=True,role='Supplier' if sup else 'Buyer')
        other=[m for m in messages if (m['shop']==u['shop'])!=sup]
        info['otherUnread']=sum(m['recipient']==u['id'] and not m['seen'] for m in other)
        messages=[m for m in messages if (m['shop']==u['shop'])==sup]
    return dict(me=info,directory=directory,parts=parts,orders=orders,inbox=messages)

def change(u,d):
    check(active(u['id']),'Account suspended.')
    if u['role']=='Admin':return moderate(u,d)
    if d['action'] in ('sendCode','confirmEmail','submitProof'):return review_action(u,d)
    if host and not u['demo']:
        check(review_status(u)['confirmed'],'Verify your email first.')
        if d['action']=='accept':
            check(sql('select 1 from offers o join users u on o.shop=u.shop join moderation m on m.uid=u.id where o.id=? and m.approved=1 and m.suspended=0',(d['offer'],)).fetchone(),'Supplier under review.')
        if d['action'] in ('quote','stock','import','verify','confirm'):
            check(review_status(u)['approved'],'Admin approval required to sell.')
    check(d['action']!='moderate','Admin access required.')
    if d['action']=='savePart':
        check(u['role'] in ('Buyer','Factory'),'Buyer access required.')
        target=sql('select p.shop from parts p join users s on p.shop=s.shop left join moderation m on m.uid=s.id where p.id=? and p.code=? and s.demo=? and coalesce(m.suspended,0)=0',(d['id'],d['code'],u['demo'])).fetchone()
        check(target and target['shop']==d['shop'] and target['shop']!=u['shop'],'Listing unavailable.')
        if d['save']:sql('insert or ignore into saved values(?,?)',(u['id'],d['id']))
        else:sql('delete from saved where uid=? and part=?',(u['id'],d['id']))
        return 'Saved' if d['save'] else 'Removed from wishlist'
    if d['action']=='enableFactory':
        check(not u['demo'] and u['role'] in ('Buyer','Supplier'),'Only registered buyers and suppliers can enable Factory mode.')
        sql("update users set role='Factory', shop=? where id=?",(u['shop'] or secrets.token_hex(8),u['id']))
        audit(u['id'],u['id'],'Factory enabled')
        return 'Factory enabled'
    if u['role']=='Factory':
        if d['action']=='seen' and d.get('all'):
            selling=d.get('mode')=='Supplier'
            sql('update inbox set seen=1 where recipient=? and id<=? and (case when shop=? then 1 else 0 end)=?',(u['id'],int(d['until']),u['shop'],int(selling)))
            return 'Read'
        selling=d['action'] in ('delete','stock','import','confirm','decline','quote','withdraw','verify','return','profile')
        if selling and d['action'] in ('confirm','decline','quote','withdraw','return'):
            check(not sql("select 1 from orders where id=? and owner=?",(d['id'],u['id'])).fetchone(),'Cannot supply your own request.')
        if d['action']=='request':
            check(d['shop']!=u['shop'],'Cannot request your own stock.')
        u=dict(u,role='Supplier' if selling else 'Buyer')
    if d['action']=='profile' and u['role']=='Supplier':
        sql('update moderation set approved=0 where uid=?',(u['id'],))
    msg=apply_change(u,d)
    if d['action'] not in ('chat','seen'):
        audit(u['id'],u['id'],d['action'].capitalize())
    return msg

def apply_change(u,d):
    action=d['action']
    if action in ('chat','seen'):return communicate(u,d)
    if action=='profile':
        check(not u['demo'],'Demo profiles are fixed.')
        sql('update users set company=?,area=? where id=?',(*profile(d),u['id']))
        save_pin(u['shop'],d)
        return 'Profile updated'
    if u['role']=='Supplier':
        check(action in ('delete','stock','import','confirm','decline','quote','withdraw','verify','return') and d['shop']==u['shop'],'Supplier access denied.')
        if action in ('confirm','decline','quote','withdraw','return'):
            check(sql('select 1 from orders join users on users.id=orders.owner where orders.id=? and users.demo=?',(d['id'],u['demo'])).fetchone(),'Unknown request.')
    else:
        check(action in ('collect','cancel','request','accept'),'Buyer access denied.')
        if action!='request':
            check(sql('select 1 from orders where id=? and owner=?',(d['id'],u['id'])).fetchone(),'Unknown request.')
        elif d['shop']!='All':
            if host and not u['demo']:
                check(sql('select 1 from users join moderation on uid=id where shop=? and approved=1',(d['shop'],)).fetchone(),'Supplier under review.')
            check(sql('select 1 from users where shop=? and demo=? and id not in (select uid from moderation where suspended=1)',(d['shop'],u['demo'])).fetchone(),'Unknown supplier.')
    if action=='delete':return remove_listing(u['shop'],d)
    msg=update(d,u['id'])
    alert_change(u,d)
    if action=='stock':listing_details(u['shop'],d)
    return msg

sql('create table if not exists google_links(uid integer primary key, subject text unique not null)')
db.commit()
google_client=os.getenv('GOOGLE_CLIENT_ID','').strip()
nonces={}
reset_tokens={}
RESET_ERROR='Invalid or expired reset code. Request another code if needed.'

def revoke_logins(uid):
    for token,(owner,_) in list(sessions.items()):
        if uid==owner:sessions.pop(token,None)
    codes.pop(uid,None)
    reset_tokens.pop(uid,None)

def email_checked(uid,level):
    sql('insert or ignore into review12(uid) values(?)',(uid,))
    sql('update review12 set confirmed=? where uid=? and confirmed<?',(level,uid,level))

def new_password(uid,password):
    salt=secrets.token_bytes(16)
    sql('update users set salt=?,digest=? where id=?',(salt,digest(password,salt),uid))
    revoke_logins(uid)

def recovery(d):
    email=d['email'].strip().lower()
    check(len(email)<=160 and re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+',email),'Enter a valid email.')
    limit('recovery',90,60)
    row=sql("select id,email from users where email=? and demo=0 and role!='Admin'",(email,)).fetchone()
    uid=row['id'] if row and active(row['id']) else None
    if d['action']=='resetStart':
        check(mail_mode()!='pending','Email delivery is not configured yet.')
        limit(('reset-send',email),1,60)
        limit(('reset-hour',email),5,3600)
        if uid:
            code=f'{secrets.randbelow(1000000):06d}'
            entry=[code,time.time()+600,5]
            reset_tokens[uid]=entry
            def send():
                try:
                    send_mail(dict(row),'Reset your SpareLink password',
                        'Your SpareLink password reset code is '+code+'. It expires in 10 minutes. Never share it. If you did not request this, ignore this message.')
                except Exception:
                    with lock:
                        if reset_tokens.get(uid) is entry:reset_tokens.pop(uid,None)
                    print('Reset email delivery failed. Check mail service settings.',flush=True)
            if mail_mode()=='terminal':print('Local password reset test code:',code,flush=True)
            else:threading.Thread(target=send,daemon=True).start()
        return 'terminal' if mail_mode()=='terminal' else 'sent'
    limit(('reset-attempt',email),15,600)
    password=d['password']
    check(isinstance(password,str) and 12<=len(password)<=128,'Use 12 to 128 characters.')
    check(password==d['again'],'Passwords do not match.')
    token=reset_tokens.get(uid)
    check(token and token[1]>time.time() and token[2]>0,RESET_ERROR)
    token[2]-=1
    pin=str(d.get('pin','')).strip()
    check(re.fullmatch('[0-9]{6}',pin) and hmac.compare_digest(token[0],pin),RESET_ERROR)
    new_password(uid,password)
    email_checked(uid,1 if mail_mode()=='terminal' else 2)
    limits.pop(('auth',email),None)
    audit(uid,uid,'Password reset')
    return 'Password updated. Sign in again.'

def google_identity(credential):
    try:
        from google.oauth2 import id_token
        from google.auth.transport.requests import Request
        client=Request()
        def bounded(*args,**kw):
            kw['timeout']=7
            return client(*args,**kw)
        return id_token.verify_oauth2_token(credential,bounded,google_client)
    except Exception:
        raise ValueError('Google sign-in could not be verified. Reopen Sign in and try again.') from None

def google_login(d,browser_key):
    limit('google',50,60)
    entry=nonces.pop(browser_key,None)
    check(google_client and entry and entry[1]>time.time(),'Reopen Sign in to start a new Google session.')
    token=d['credential']
    check(isinstance(token,str) and len(token)<16000,'Invalid Google response.')
    claims=google_identity(token)
    check(claims.get('nonce')==entry[0] and claims.get('aud')==google_client and
          claims.get('iss') in ('accounts.google.com','https://accounts.google.com') and claims.get('email_verified') is True,'Google identity did not match.')
    email=claims['email'].strip().lower()
    sub=claims['sub']
    check(isinstance(sub,str) and 0<len(sub)<=255,'Invalid Google account.')
    row=sql("select * from users where email=? and demo=0 and role!='Admin'",(email,)).fetchone()
    check(row and active(row['id']),'Choose the Google email of an active SpareLink account or create your account first.')
    uid=row['id']
    link=sql('select * from google_links where uid=? or subject=?',(uid,sub)).fetchall()
    if link:
        check(len(link)==1 and link[0]['uid']==uid and link[0]['subject']==sub,'Google account does not match. Use email sign-in.')
    else:
        check(email.endswith('@gmail.com') or claims.get('hd'),'For this email, please use your SpareLink password.')
        if not review_status(row)['confirmed']:
            # Remove credentials set by a possible pre-registration before linking.
            new_password(uid,secrets.token_urlsafe(40))
        sql('insert into google_links(uid,subject) values(?,?)',(uid,sub))
        audit(uid,uid,'Google linked')
    email_checked(uid,2)
    return uid

class Handler(BaseHTTPRequestHandler):
    def read_token(self,name):
        # Parse only our URL-safe tokens. An unrelated JSON cookie can stop
        # SimpleCookie parsing before the session token is reached.
        keys=[]
        for header in self.headers.get_all('Cookie',[]):
            for pair in header.split(';'):
                k,_,v=pair.strip().partition('=')
                if k==name:keys.append(v)
        if len(keys)==1 and re.fullmatch(r'[A-Za-z0-9_-]{43}',keys[0]):
            return keys[0]
        return ''

    def current(self):
        self.token=self.read_token('sid')
        uid,expiry=sessions.get(self.token,(0,0))
        if expiry>time.time():
            return sql('select * from users where id=?',(uid,)).fetchone()

    def reply(self,data,mime='application/json',status=200,cookie=None):
        self.send_response(status)
        if cookie is not None:
            self.send_header('Set-Cookie','glogin=; HttpOnly; SameSite=Strict; Path=/data; Max-Age=0'+('; Secure' if host else ''))
            self.send_header('Set-Cookie',f'sid={cookie}; HttpOnly; SameSite=Strict; Path=/; Max-Age={28800 if cookie else 0}'+('; Secure' if host else ''))
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Content-Type',mime)
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def allowed(self):
        if host:
            return self.headers.get('Host','').lower()==host and (self.command=='GET' or self.headers.get('Origin')=='https://'+host)
        return self.headers.get('Host') in [f'127.0.0.1:{port}',f'localhost:{port}']

    def do_GET(self):
        if not self.allowed(): return self.send_error(403)
        path=self.path.split('?')[0]
        if path=='/session-check':
            with lock:
                u=self.current()
                if not u:return self.reply(b'null',status=401)
                return self.reply(json.dumps({'id':u['id']}).encode())
        if path=='/auth-config':
            cfg={'version':13,'release':'13.1','googleClientId':google_client}
            if not google_client:return self.reply(json.dumps(cfg).encode())
            with lock:
                for k in list(nonces):
                    if nonces[k][1]<time.time():nonces.pop(k)
                if len(nonces)>=3000:return self.reply(b'{}',status=429)
                key=secrets.token_urlsafe(32)
                cfg['nonce']=secrets.token_urlsafe(32)
                nonces[key]=(cfg['nonce'],time.time()+600)
            self.send_response(200)
            self.send_header('Set-Cookie','glogin='+key+'; HttpOnly; SameSite=Strict; Path=/data; Max-Age=600'+('; Secure' if host else ''))
            self.send_header('Content-Type','application/json')
            self.send_header('Cache-Control','no-store')
            self.end_headers()
            self.wfile.write(json.dumps(cfg).encode())
            return
        if path=='/health':return self.reply(b'{"ok":true}')
        if re.fullmatch('/proof/[0-9]+',path):
            with lock:
                u=self.current()
                if not u or u['role']!='Admin':return self.send_error(403)
                r=sql('select proof from review12 where uid=?',(int(path[7:]),)).fetchone()
                if not r or not r['proof']:return self.send_error(404)
                return self.reply(r['proof'],'image/jpeg')
        if path=='/data' or path.startswith('/photo/'):
            with lock:
                u=self.current()
                if not u:return self.reply(b'null',status=401)
                if path=='/data':return self.reply(json.dumps(snapshot(u,self.path=='/data?mode=sell')).encode())
                if host and not review_status(u)['confirmed']:return self.send_error(403)
                row=sql('''select photo,parts.shop from (select part,photo from photos where version=? union all select part,photo from gallery where version=?) g
                    join parts on g.part=parts.id join users on users.shop=parts.shop left join moderation on uid=users.id
                    where users.demo=? and coalesce(suspended,0)=0''',(path[7:],path[7:],u['demo'])).fetchone()
                if row and u['role']!='Admin' and (u['role']=='Factory' or not u['shop'] or row['shop']==u['shop']):return self.reply(row['photo'],'image/jpeg')
                return self.send_error(404)
        files={'/':('index.html','text/html; charset=utf-8'),'/ui.js':('ui.js','text/javascript'),'/style.css':('style.css','text/css'),'/font.woff2':('font.woff2','font/woff2'),'/sample.csv':('sample.csv','text/csv'),'/parts.png':('parts.png','image/png')}
        if re.fullmatch(r'/ai/[a-zA-Z0-9._-]+',path):
            asset=root/'ai'/path[4:]
            if asset.is_file():
                mime={'.js':'text/javascript','.json':'application/json','.gz':'application/gzip'}.get(asset.suffix,'application/octet-stream')
                return self.reply(asset.read_bytes(),mime)
        for asset,kind in [('leaflet.js','text/javascript'),('leaflet.css','text/css'),('geo.js','text/javascript')]:
            files['/maps/'+asset]=('maps/'+asset,kind)
        if path=='/' and host:
            return self.reply((root/'index.html').read_bytes().replace(b'id="demo"',b'id="demo" hidden'),'text/html; charset=utf-8')
        if path not in files:return self.send_error(404)
        f,mime=files[path]
        self.reply((root/f).read_bytes(),mime)

    def do_POST(self):
        try:
            size=int(self.headers.get('Content-Length','0'))
            check(self.allowed() and self.path=='/data' and self.headers.get('Content-Type')=='application/json' and 0<size<=8200000,'Invalid request or file too large.')
            d=json.loads(self.rfile.read(size))
            cookie=None
            with lock,db:
                u=self.current()
                sql('BEGIN IMMEDIATE')
                if d['action'] in ('resetStart','resetFinish'):
                    msg=recovery(d)
                elif d['action']=='google':
                    uid=google_login(d,self.read_token('glogin'))
                    audit(uid,uid,'Google sign-in')
                    cookie=secrets.token_urlsafe(32)
                    sessions.pop(self.token,None)
                    sessions[cookie]=(uid,time.time()+28800)
                    msg={'signedIn':uid}
                elif d['action'] in ['demo','login','register']:
                    if d['action']=='demo':check(not host,'Demo disabled on public servers.')
                    else:
                        limit(('auth',str(d.get('email','')).lower()[:160]),10,600)
                        limit('total',120,60)
                    uid=signin(d)
                    if d['action']=='register':sql('insert into review12(uid,joined) values(?,?)',(uid,int(time.time())))
                    audit(uid,uid,'Registered' if d['action']=='register' else 'Signed in')
                    cookie=secrets.token_urlsafe(32)
                    sessions.pop(self.token,None)
                    sessions[cookie]=(uid,time.time()+28800)
                    msg={'signedIn':uid}
                elif d['action']=='logout':
                    sessions.pop(self.token,None)
                    cookie=''
                    msg='Signed out'
                else:
                    check(u and u['id']==d['actor'],'Please reload and sign in.')
                    msg=change(u,d)
            self.reply(json.dumps(msg).encode(),cookie=cookie)
        except (ValueError,TypeError,KeyError,AttributeError,OverflowError) as e:
            self.reply(json.dumps(str(e)).encode(),status=400)

if __name__=='__main__':
    import sys,getpass
    if sys.argv[1:]==['--backup']:
        if url:sys.exit('Use pg_dump with your PostgreSQL connection settings.')
        destination=root/time.strftime('backup-%Y%m%d-%H%M%S.db')
        with sqlite3.connect(destination) as copy:db.backup(copy)
        print('Saved',destination)
        sys.exit(0)
    if sys.argv[1:]==['--create-admin']:
        try:
            address=input('New admin email: ')
            secret=getpass.getpass('Password (12+ characters, hidden): ')
            check(secret==getpass.getpass('Repeat password: '),'Passwords differ.')
            with db:create_admin(address,secret)
            print('Admin created. Run python app.py and use Sign in.')
        except ValueError as exc:
            sys.exit(str(exc))
        sys.exit(0)
    print('https://'+host if host else f'Open http://127.0.0.1:{port}')
    ThreadingHTTPServer(('0.0.0.0' if host else '127.0.0.1',port),Handler).serve_forever()
