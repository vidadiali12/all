import { Link } from 'react-router-dom';

const NewsCard = ({ news }) => {
  return (
    <div className="news-card">
      <img src={news.img} alt={news.name} className="news-img" />
      <div className="news-content">
        <h3 className="news-title">{news.name}</h3>
        <p className="news-paragraph">{news.paragraph}</p>
        <div className="news-footer">
          <span className="news-date">{news.date}</span>
          <Link to={`/news/${news.id}`} className="read-more-link">
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
