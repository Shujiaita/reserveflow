interface InsightsPageProps {
  summary: {
    total: number;
    pending: number;
    confirmed: number;
    cancelled: number;
  };
}

const InsightsPage = ({ summary }: InsightsPageProps) => {
  const pendingPercent =
    summary.total > 0 ? Math.round((summary.pending / summary.total) * 100) : 0;
  const confirmedPercent =
    summary.total > 0
      ? Math.round((summary.confirmed / summary.total) * 100)
      : 0;
  const cancelledPercent =
    summary.total > 0
      ? Math.round((summary.cancelled / summary.total) * 100)
      : 0;

  return (
    <div className="insights-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <h1>予約の傾向を確認</h1>
          <p className="description">
            予約ステータスの分布や対応状況を確認できます。効率化のヒントをここから探しましょう。
          </p>
        </div>
      </section>

      <section className="panel insights-grid">
        <article className="insight-card">
          <h3>総予約数</h3>
          <p>{summary.total}</p>
        </article>
        <article className="insight-card progress-card">
          <div className="insight-header">
            <h3>未対応</h3>
            <span>{pendingPercent}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill pending"
              style={{ width: `${pendingPercent}%` }}
            />
          </div>
        </article>
        <article className="insight-card progress-card">
          <div className="insight-header">
            <h3>確定</h3>
            <span>{confirmedPercent}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill confirmed"
              style={{ width: `${confirmedPercent}%` }}
            />
          </div>
        </article>
        <article className="insight-card progress-card">
          <div className="insight-header">
            <h3>キャンセル</h3>
            <span>{cancelledPercent}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill cancelled"
              style={{ width: `${cancelledPercent}%` }}
            />
          </div>
        </article>
      </section>
    </div>
  );
};

export default InsightsPage;
