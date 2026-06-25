import data from './data.json'

export default function Home() {
  return (
    <div className="mx-16">
      <h2 className="my-8 font-bold">Perks</h2>
      <ul>
        {data['killers']['trapper']['teachables'].map(t => 
          <li key={t}>
            {t}
            <img src={`${t}.jpg`} width={32} height={32} />
          </li>
        )}
      </ul>
      <h2 className="my-8 font-bold">Addons</h2>
      <ul>
        {data['killers']['trapper']['addons'].map(a => <li key={a.addon}>{a.addon}</li>)}
      </ul>
    </div>
  );
}
