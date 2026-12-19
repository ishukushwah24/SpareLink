"""PostgreSQL support for SpareLink's fixed SQL statements."""
import re
import psycopg

class Row(dict):
    def __getitem__(self,k):
        return tuple(self.values())[k] if isinstance(k,int) else super().__getitem__(k)

def rows(cursor):
    names=[col.name for col in cursor.description or ()]
    return lambda values:Row(zip(names,values))

class Postgres:
    def __init__(self,url):
        self.connection=psycopg.connect(url,autocommit=True,row_factory=rows,connect_timeout=10)
        self.connection.execute('BEGIN')
    def execute(self,q,args=()):
        match=re.fullmatch(r'pragma table_info\((\w+)\)',q)
        if match:
            return self.connection.execute("select ordinal_position,column_name from information_schema.columns where table_schema=current_schema() and table_name=%s order by ordinal_position",(match[1],))
        if q=='BEGIN IMMEDIATE':
            return self.connection.execute('select pg_advisory_xact_lock(175812)')
        if q.lower().startswith('create table'):
            q=re.sub(r'\bid integer primary key( autoincrement)?','id serial primary key',q,flags=re.I)
            q=q.replace('blob','bytea').replace('BLOB','BYTEA').replace(' REAL',' DOUBLE PRECISION')
        if 'insert or ignore' in q.lower():
            q=re.sub('insert or ignore','INSERT',q,flags=re.I)+' ON CONFLICT DO NOTHING'
        return self.connection.execute(q.replace('?','%s'),args)
    def executemany(self,q,items):
        for args in items:self.execute(q,args)
    def commit(self):
        if self.connection.info.transaction_status:
            self.connection.execute('COMMIT')
    def __enter__(self):
        self.tx=self.connection.transaction()
        self.tx.__enter__()
        return self
    def __exit__(self,*args):
        return self.tx.__exit__(*args)
    def close(self):
        self.connection.close()
