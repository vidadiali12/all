import NewsCard from './NewsCard';
import './News.css';
import { newsData } from '../../Data/data';

const News = () => {
  return (
    <div className="news-page">
      <header className="news-header">
        <h1>Latest News</h1>
        <p>Stay updated with the latest news and announcements.</p>
      </header>

      <section className="news-grid">
        {newsData.map((news) => (
          <NewsCard key={news.id} news={news} />
        ))}
      </section>
    </div>
  );
};

export default News;
