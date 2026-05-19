import React, { useState } from 'react';

function TaskTracker() {

  const [task, setTask] = useState('');

  const [tasks, setTasks] = useState([]);

  const [filter, setFilter] = useState('All');

  // Add Task
  const addTask = () => {

    if (!task) {
      alert('Please enter task');
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setTask('');
  };

  // Toggle Completion Status
  const toggleTask = (id) => {

    const updatedTasks = tasks.map((item) => {

      if (item.id === id) {
        return {
          ...item,
          completed: !item.completed
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  };

  // Delete Task
  const deleteTask = (id) => {

    const updatedTasks =
      tasks.filter((item) => item.id !== id);

    setTasks(updatedTasks);
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((item) => {

    if (filter === 'Completed') {
      return item.completed;
    }

    if (filter === 'Pending') {
      return !item.completed;
    }

    return true;
  });

  return (

    <div style={{ padding: '20px' }}>

      <h1>Task Tracking Application</h1>

      {/* Input Section */}

      <input
        type="text"
        placeholder="Enter Daily Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <hr />

      {/* Filter Buttons */}

      <button onClick={() => setFilter('All')}>
        All
      </button>

      <button onClick={() => setFilter('Completed')}>
        Completed
      </button>

      <button onClick={() => setFilter('Pending')}>
        Pending
      </button>

      <hr />

      {/* Task List */}

      {filteredTasks.map((item) => (

        <div
          key={item.id}
          style={{
            border: '1px solid black',
            padding: '10px',
            marginBottom: '10px',
            width: '300px'
          }}
        >

          <h3
            style={{
              textDecoration:
                item.completed
                  ? 'line-through'
                  : 'none'
            }}
          >
            {item.text}
          </h3>

          <p>
            Status:
            {item.completed
              ? ' Completed'
              : ' Pending'}
          </p>

          <button
            onClick={() => toggleTask(item.id)}
          >
            {item.completed
              ? 'Undo'
              : 'Complete'}
          </button>

          <button
            onClick={() => deleteTask(item.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default TaskTracker;