"""One-time transfer from a V12 SQLite copy to an empty PostgreSQL schema."""
import os, sqlite3, sys
from pathlib import Path
import psycopg

def migrate():
    if len(sys.argv)!=2 or not os.getenv("SPARELINK_DATABASE_URL"):
        sys.exit("Set SPARELINK_DATABASE_URL and run python migrate.py path-to-v12-copy.db")
    src=sqlite3.connect(Path(sys.argv[1]).resolve().as_uri()+"?mode=ro",uri=True)
    tables="parts orders users photos locations offers gallery saved inbox moderation audit review12".split()
    if src.execute("select 1 from sqlite_master where type='table' and name='google_links'").fetchone():
        tables.append('google_links')
    if src.execute('pragma integrity_check').fetchone()[0]!='ok':
        sys.exit("Source integrity check failed.")
    for t in tables:
        if not src.execute("select 1 from sqlite_master where type='table' and name=?",(t,)).fetchone():
            sys.exit("Open a copy in V12 locally first. Missing table "+t)
    with psycopg.connect(os.environ["SPARELINK_DATABASE_URL"]) as target:
        if target.execute("select 1 from information_schema.tables where table_schema=current_schema() limit 1").fetchone():
            sys.exit("Destination must be empty. Existing data has not been changed.")
    import app
    with app.db:
        for t in tables:
            app.sql("delete from "+t)
            cursor=src.execute('select * from '+t)
            cols=[c[0] for c in cursor.description]
            allowed={r[1] for r in app.sql('pragma table_info('+t+')')}
            if set(cols)!=allowed:raise ValueError('Unexpected columns in '+t)
            statement='insert into '+t+' ('+','.join(cols)+') values ('+','.join(['?']*len(cols))+')'
            app.db.executemany(statement,cursor)
            if 'id' in cols:
                app.sql("select setval(pg_get_serial_sequence('"+t+"','id'),coalesce(max(id),1),count(*)>0) from "+t)
            count=app.sql('select count(*) from '+t).fetchone()[0]
            if count!=src.execute('select count(*) from '+t).fetchone()[0]:
                raise ValueError("Row count mismatch in "+t)
            print(t,count)
        app.sql("update review12 set confirmed=0")
        app.sql("update moderation set approved=0 where uid in (select id from users where demo=0)")
    app.db.close()
    print('Transfer complete. Registered users must verify again.')
if __name__=='__main__':migrate()
