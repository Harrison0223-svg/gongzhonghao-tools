
import React from 'react';
import './Editor.css';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
}

const Editor: React.FC<EditorProps> = ({ value, onChange }) => {
  return (
    <div className="editor-container">
      <div className="editor-header">
        <span className="editor-title">📝 Markdown 编辑器</span>
        <span className="editor-hint">支持 GFM 语法</span>
      </div>
      <textarea
        className="editor-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="在此输入 Markdown 内容..."
        spellCheck={false}
      />
    </div>
  );
};

export default Editor;
