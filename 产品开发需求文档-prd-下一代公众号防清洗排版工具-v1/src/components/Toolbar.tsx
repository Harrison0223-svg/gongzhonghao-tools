
import React from 'react';
import './Toolbar.css';

interface ToolbarProps {
  onCopy: () => void;
  onExport: () => void;
  previewMode: 'mobile' | 'desktop';
  onPreviewModeChange: (mode: 'mobile' | 'desktop') => void;
  stats: {
    bytes: number;
    kb: number;
    isOverLimit: boolean;
    percentage: number;
  };
  showStats: boolean;
  onToggleStats: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onCopy,
  onExport,
  previewMode,
  onPreviewModeChange,
  stats,
  showStats,
  onToggleStats,
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h1 className="toolbar-logo">🎨 Juya-Engine Pro</h1>
        <span className="toolbar-subtitle">微信公众号防清洗排版工具</span>
      </div>
      <div className="toolbar-right">
        <div className="button-group">
          <button
            className={`mode-button ${previewMode === 'mobile' ? 'active' : ''}`}
            onClick={() => onPreviewModeChange('mobile')}
            title="iPhone 15 Pro (WeChat)"
          >
            📱 手机
          </button>
          <button
            className={`mode-button ${previewMode === 'desktop' ? 'active' : ''}`}
            onClick={() => onPreviewModeChange('desktop')}
            title="桌面浏览器"
          >
            💻 桌面
          </button>
        </div>
        <button className="action-button secondary" onClick={onToggleStats}>
          {showStats ? '📊 隐藏' : '📊 显示'}统计
        </button>
        <button className="action-button secondary" onClick={onExport} title="导出为 HTML 文件">
          💾 导出
        </button>
        <button className="action-button primary" onClick={onCopy} title="复制到剪贴板">
          📋 一键复制
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
