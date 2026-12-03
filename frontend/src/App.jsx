import { useState } from 'react'
import Sidebar from './components/sidebar'
import './App.css'

function App() {
         const [isNewChat, setIsNewChat] = useState(true)
         const [messages, setMessages] = useState([])
         const [input, setInput] = useState('')
         const handleSendMessage = () => {
          if (input.trim() === '') return

          const newMessage = {
              role: 'user',
              text: input
          }

          setMessages([...messages, newMessage])
          setInput('')
          setIsNewChat(false)
          }
  return (
    <div className="app-layout">

      {/* Left Sidebar */}
        <Sidebar
          onNewChat={() => {
            setIsNewChat(true)
            setMessages([])
          }}
        />

      {/* Main Chat Area */}
      <main className="chat-area">

        {/* Top Header */}
        <header className="chat-header">
          <h2>HIRIMA AI</h2>
          <span>AI Assistant</span>
        </header>

        {/* Welcome Section */}
        {isNewChat && (
        <section className="welcome-section">
          <h1>Welcome to HIRIMA AI</h1>
          <p>Your intelligent AI companion.</p>
        </section>
        )}

        {/* Messages Container */}
        <div className="messages-container">

          {messages.map((message, index) => (
            <div key={index} className={`message ${message.role}`}>
              {message.text}
            </div>
          ))}

        </div>
        {/* Message Input */}
        <div className="chat-input-container">
          <textarea
            placeholder="Ask HIRIMA anything..."
            rows="1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="send-btn" onClick={handleSendMessage}>
            ↑
          </button>
        </div>

      </main>

    </div>
  )
}

export default App