import { Edit2, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="task-card">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-footer">
        <span className={`status-badge status-${task.status}`}>
          {task.status.replace('-', ' ')}
        </span>
        <div className="task-actions">
          <button className="icon-btn" onClick={onEdit}>
            <Edit2 size={18} />
          </button>
          <button className="icon-btn" onClick={onDelete}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
