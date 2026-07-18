import Player from "./Player";
import players from "./players";

function PlayerList() {
    return (
        <div  style={{display: "flex", flexWrap: "wrap", justifyContent: "center", }}>
            {players.map((player) => (
                <Player key={player.id} player={player} />
            ))}
        </div>

    )  
}
export default PlayerList;