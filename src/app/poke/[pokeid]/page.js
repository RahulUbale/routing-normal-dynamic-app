import style from './poke.module.css'

export default async function poke({params}) {
  
      const { pokeid } = await params;
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeid}`);
      const data = await res.json();
      return (
        <div>
        
          <h1 className={style.title}> Poke ID : {pokeid} </h1>
        <div>
          <h1 className={style.title}>{data.name}</h1>
          <img src={data.sprites.front_default} />

          <h1>Type:</h1>
          <ul>{data.types.map((type) => <li>{type.type.name}</li>)}</ul>

          <h1>Abilities:</h1>
          <ul>{data.abilities.map((ability) => <li>{ability.ability.name}</li>)}</ul>

     
        </div>

        </div>

      )
}