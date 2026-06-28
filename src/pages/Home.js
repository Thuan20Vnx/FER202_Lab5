import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import ImageSlider from '../components/ImageSlider';

function Home() {
  return (
    <Container>
      <ImageSlider />
      <p className="mt-3">This is Home Page</p>
      <div className="mt-2">
        <Link to="/news">Go to News</Link>
        {' | '}
        <Link to="/quizzes">Go to Quiz</Link>
      </div>
    </Container>
  );
}

export default Home;
