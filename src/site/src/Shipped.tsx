import './Shipped.css'
import data from './data/games.json'

// 宣传站只放作品：哪个游戏、在哪个渠道、已经上线。版本号、清点、走到第几步是 Lite 的信息。
type Game = { name: string; repo: string; channel: string; state: string }
const { games } = data as { games: Game[] }

export default function Shipped() {
  return (
    <ul className="shipped">
      {games.map((g) => (
        <li key={g.repo}>
          <span className={g.state === '已上线' ? 'dot on' : 'dot'} aria-hidden="true" />
          <b>{g.name}</b>
          <span className="chan">{g.channel}</span>
        </li>
      ))}
    </ul>
  )
}
