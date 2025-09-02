
import { useEffect, useState } from "react";

export default function Admin(){
  const [authed,setAuthed] = useState(false);
  const [loading,setLoading] = useState(true);
  const [password,setPassword] = useState("");
  const [list,setList] = useState([]);

  useEffect(()=>{
    fetch("/api/auth").then(r=>r.json()).then(d=>{
      setAuthed(!!d.ok); setLoading(false);
      if(d.ok){ fetch("/data/products.json").then(r=>r.json()).then(setList); }
    });
  },[]);

  const login = async (e)=>{
    e.preventDefault();
    const r = await fetch("/api/auth",{method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({password})});
    if(r.ok){
      setAuthed(true);
      fetch("/data/products.json").then(r=>r.json()).then(setList);
    }else{
      alert("Неверный пароль"); setPassword("");
    }
  };

  const logout = async ()=>{
    await fetch("/api/auth",{method:"DELETE"});
    setAuthed(false);
  };

  const toggle=(i)=>{ const n=[...list]; n[i].inStock=!n[i].inStock; setList(n); };
  const save=()=>{
    const blob = new Blob([JSON.stringify(list,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="products.json"; a.click();
    URL.revokeObjectURL(url);
  };

  if(loading) return <div className="container"><p>Загрузка…</p></div>;

  if(!authed) return (
    <div className="container">
      <h2>Админ‑панель</h2>
      <form className="form" onSubmit={login} style={{maxWidth:380}}>
        <input className="input" type="password" placeholder="Пароль" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn gold" type="submit">Войти</button>
      </form>
      <p className="small">Пароль хранится на сервере в переменной окружения <code>ADMIN_PASSWORD</code>. Клиент его не видит.</p>
    </div>
  );

  return (
    <div className="container">
      <div className="row">
        <h2>Каталог</h2>
        <button className="btn" onClick={logout}>Выйти</button>
      </div>
      <table className="table"><thead><tr><th>#</th><th>Бренд</th><th>Название</th><th>Пол</th><th>В наличии</th></tr></thead>
        <tbody>{list.map((p,i)=>(<tr key={i}><td>{i+1}</td><td>{p.brand}</td><td>{p.name}</td><td>{p.gender}</td><td><button className="btn" onClick={()=>toggle(i)}>{p.inStock?"✅":"❌"}</button></td></tr>))}</tbody>
      </table>
      <div style={{height:10}}/>
      <button className="btn gold" onClick={save}>Скачать JSON (products.json)</button>
      <p className="small">Замените скачанный файл в <code>/public/data/products.json</code> и задеплойте заново.</p>
    </div>
  );
}
