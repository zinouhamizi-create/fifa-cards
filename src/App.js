import React from 'react';
import { Container, Row, Card } from 'react-bootstrap';

// --- 1. LES DONNÉES (normalement dans players.js) ---
const players = [
  {
    name: "Lionel Messi",
    team: "Inter Miami",
    nationality: "Argentine",
    jerseyNumber: 10,
    age: 36,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg"
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal",
    jerseyNumber: 7,
    age: 39,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg"
  },
  {
    name: "Kylian Mbappé",
    team: "Real Madrid",
    nationality: "France",
    jerseyNumber: 9,
    age: 25,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/57/2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93129_%28cropped%29.jpg"
  },
  {
    name: "Kevin De Bruyne",
    team: "Manchester City",
    nationality: "Belgique",
    jerseyNumber: 17,
    age: 32,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Kevin_De_Bruyne_201807091.jpg"
  }
];

// --- 2. LE COMPOSANT JOUEUR (normalement dans Player.js) ---
const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  const cardStyle = {
    width: '18rem',
    margin: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={imageUrl} alt={name} style={{ height: '250px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe:</strong> {team} <br/>
          <strong>Nationalité:</strong> {nationality} <br/>
          <strong>Numéro:</strong> {jerseyNumber} <br/>
          <strong>Âge:</strong> {age} ans
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Props par défaut
Player.defaultProps = {
  name: "Joueur Inconnu",
  team: "Sans club",
  nationality: "Inconnue",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
};

// --- 3. LA LISTE DES JOUEURS (normalement dans PlayersList.js) ---
const PlayersList = () => {
  return (
    <Container>
      <h1 className="text-center my-4" style={{ color: '#fff', fontFamily: 'Arial, sans-serif' }}>FIFA Legends</h1>
      <Row style={{ justifyContent: 'center' }}>
        {players.map((player, index) => (
          <Player 
            key={index} 
            {...player} 
          />
        ))}
      </Row>
    </Container>
  );
};

// --- 4. L'APPLICATION PRINCIPALE (App.js) ---
function App() {
  return (
    <div className="App" style={{ backgroundColor: '#282c34', minHeight: '100vh', paddingBottom: '20px' }}>
      <PlayersList />
    </div>
  );
}

export default App;