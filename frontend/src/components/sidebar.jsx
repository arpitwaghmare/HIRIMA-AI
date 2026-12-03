function Sidebar({ onNewChat }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-header">
        <h2>HIRIMA AI</h2>
      </div>
      
      <button className="new-chat-btn" onClick={onNewChat}>
        + New Chat
      </button>

      <div className="chat-history">
        <h4>Recent Chats</h4>

        <div className="chat-item">
          Welcome to Hirima
        </div>

        <div className="chat-item">
          New Conversation
        </div>

      </div>

      <div className="sidebar-footer">
        <button>⚙ Settings</button>
        <button>👤 Profile</button>
      </div>

    </aside>
  )
}

export default Sidebar