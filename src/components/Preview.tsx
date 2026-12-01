
import React from 'react';
import './Preview.css';

interface PreviewProps {
  html: string;
  mode: 'mobile' | 'desktop';
  showStats: boolean;
  stats: {
    bytes: number;
    kb: number;
    isOverLimit: boolean;
    percentage: number;
  };
}

const Preview: React.FC<PreviewProps> = ({ html, mode, showStats, stats }) => {
  const sizeMessage = stats.isOverLimit ? '已超过容量上限' : stats.percentage > 80 ? '接近容量上限' : '';
  return (
    <div className="preview-container">
      <div className="preview-header">
        <span className="preview-title">👁️ 微信预览 ({mode === 'mobile' ? '手机' : '桌面'})</span>
        {showStats && (
          <div className="preview-stats">
            <div>
              <span className={`size-indicator ${stats.isOverLimit ? 'warning' : stats.percentage > 80 ? 'caution' : ''}`}>
                {stats.kb.toFixed(2)} KB / 1024 KB
              </span>
              <div className="size-message" role="status">{sizeMessage}</div>
            </div>
            <div className="size-bar">
              <div 
                className={`size-fill ${stats.isOverLimit ? 'danger' : stats.percentage > 80 ? 'warning' : ''}`}
                style={{ width: `${Math.min(stats.percentage, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
      <div className={`preview-content ${mode}`}>
        <div className="preview-frame">
          <div 
            className="juya-output" 
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preview;
