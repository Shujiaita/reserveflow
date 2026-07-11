import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="notfound-page panel">
      <div className="section-heading">
        <p className="eyebrow">404</p>
        <h2>ページが見つかりません</h2>
      </div>
      <p className="description">
        ご指定のページは存在しないか、移動した可能性があります。
      </p>
      <Link className="primary-btn" to="/">
        ダッシュボードに戻る
      </Link>
    </div>
  );
};

export default NotFoundPage;
