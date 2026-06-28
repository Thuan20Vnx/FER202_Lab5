import { Container, Row, Col, Card } from 'react-bootstrap';
import { newLists } from '../data/newsData';

function News() {
  return (
    <Container>
      <h2 className="text-danger mb-4">News Category</h2>
      <Row>
        {newLists.map((news) => (
          <Col key={news.id} md={3} className="mb-4">
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={process.env.PUBLIC_URL + '/' + news.images}
                alt={news.title}
              />
              <Card.Body>
                <Card.Title>{news.title}</Card.Title>
                <Card.Text>{news.description}</Card.Text>
                <a href="#read-more" className="text-primary text-decoration-none">
                  Read more
                </a>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default News;
