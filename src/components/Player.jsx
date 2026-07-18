import Card from "react-bootstrap/Card";
import PropTypes from "prop-types";



function Player ({player}) {
  const {
    name,
    team,
    nationality,
    jerseyNumber,
    age,
    image,
  } = player;

  return (
         <Card style={{ backgroundColor: "lightslategray", width: "18rem", display: "flex", justifyContent: "space-between" }} className="shadow m-3">
      <Card.Img style={{ height: "22rem", objectFit: "center"}}
        variant="top"
        src={image}
      />

      <Card.Body>
      <Card.Title><strong>{name}</strong></Card.Title>

      <Card.Text>
        <p><strong>Team: {team}</strong></p>
        <p><strong>Nationality: {nationality}</strong></p>
        <p><strong>Jersey Number: {jerseyNumber}</strong></p>
        <p><strong>Age: {age}</strong></p>
      </Card.Text>
      </Card.Body>
    </Card>
    );
}

Player.PropTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  image: PropTypes.string,
};

Player.defaultProps = {
  name: "unknown",
  team: "unknown",
  nationality: "unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/150",
}

export default Player;
