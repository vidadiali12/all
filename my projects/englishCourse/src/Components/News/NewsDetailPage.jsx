import { useParams, useNavigate } from 'react-router-dom';
import { newsData } from '../../Data/data'; 
import './NewsDetailPage.css'

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const newsItem = newsData.find(n => parseInt(n.id) === parseInt(id));

  if (!newsItem) {
    return <p>News not found</p>;
  }

  return (
    <div className="news-detail-page">
      <div className="news-detail-card">
        <img src={newsItem.img} alt={newsItem.name} />
        <h1>{newsItem.name}</h1>
        <p>{newsItem.paragraph}</p>
        <span>{newsItem.date}</span>
        <button className="go-back-btn" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
};

export default NewsDetailPage;
