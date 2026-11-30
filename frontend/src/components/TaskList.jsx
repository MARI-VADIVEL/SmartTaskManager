import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  loading,
  loadFailed,
  onRetry,
  hasTasks,
  onClear,
  onToggle,
  onEdit,
  onDelete
}){
  if(loading){
    return(
      <div className="tasks">
        <p>Loading tasks...</p>
      </div>
    );
  }

  if(loadFailed){
    return(
      <div className="empty" role="alert">
        <h3>Couldn’t load your tasks</h3>
        <button type="button" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  if(tasks.length===0 && hasTasks){
    return(
      <div className="empty">
        <h3>No matching tasks</h3>
        <button type="button" onClick={onClear}>Clear search and filters</button>
      </div>
    );
  }

  if(tasks.length===0){
    return(
      <div className="empty">
        <h3>No tasks found</h3>
        <p>
          Add a new task to get started.
        </p>
      </div>
    );
  }

  return(
    <div className="tasks">

      {tasks.map(task=>(
        <TaskCard
          key={task.ROWID}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
}

export default TaskList;