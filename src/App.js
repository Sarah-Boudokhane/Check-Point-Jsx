
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import 'bootstrap/dist/css/bootstrap.min.css';
import Name from './Component/Name';
import Description from './Component/Description';
import Price from './Component/Price';
import Image from './Component/Image';
import product from './product';



function App() {
  return (
    <div>
       <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.URLImage}  alt='Samsung Galaxy s26'/>
      <Card.Body>
        <Card.Title><Name/></Card.Title>
        <Card.Text>
       
        </Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item>  <Description/></ListGroup.Item>
       
      </ListGroup>
      <Card.Body>
        <Card.Link href="#"><Price></Price></Card.Link>
     
      </Card.Body>
    </Card>
    </div>
  );
}

export default App;
