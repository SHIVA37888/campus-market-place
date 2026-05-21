import { useState, useEffect, useRef, useContext } from "react";
import { useParams } from "react-router-dom"; // 1. Imported useParams to read dynamic URLs
import { io } from "socket.io-client";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Chat() {
  const { user } = useContext(AuthContext);
  const { receiverId } = useParams(); // 2. Destructured the active dynamic receiverId parameter
  
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const socketRef = useRef(null);
  const chatEndRef = useRef(null);

  // 1. Establish real-time WebSocket connection
  useEffect(() => {
    if (!user) return;

    // Connect to your backend socket server
    socketRef.current = io("http://localhost:5000");

    // Join your personal mailbox room
    socketRef.current.emit("join_room", user._id);

    // Listen for incoming messages from the server
    socketRef.current.on("receive_message", (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [user]);

  // 2. Fetch historical conversations dynamically from the database on mount/swap
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        // Hit the api path dynamically using the URL parameters variable!
        const response = await axios.get(`http://localhost:5000/api/chat/${receiverId}`, config);
        setMessages(response.data);
      } catch (err) {
        console.error("Failed to load chat history", err);
      }
    };

    if (user && receiverId) fetchHistory();
  }, [user, receiverId]); // Added receiverId here so it fetches new history if you switch sellers!

  // 3. Auto-scroll to the bottom when a new message arrives
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 4. Handle sending messages
  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const messageData = {
      sender: user._id,
      receiver: receiverId, // Targets the active dynamic partner from the URL parameters
      messageText: text,
    };

    // Emit live event straight to server tunnel
    socketRef.current.emit("send_message", messageData);
    setText("");
  };

  return (
    <div className="max-w-3xl mx-auto h-[75vh] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl mt-4">
      {/* Header */}
      <div className="bg-slate-950 border-b border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
          <h3 className="text-lg font-bold text-white">Campus Bargain Hub</h3>
        </div>
        <span className="text-xs text-slate-500 font-mono">Real-Time WebSocket Sync</span>
      </div>

      {/* Message Screen Space */}
      <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-950/40">
        {messages.map((msg, idx) => {
          const isMe = msg.sender === user._id;
          return (
            <div key={msg._id || idx} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-md rounded-xl p-3 text-sm shadow-md ${
                  isMe
                    ? "bg-emerald-500 text-slate-950 font-medium rounded-tr-none"
                    : "bg-slate-800 text-slate-100 rounded-tl-none"
                }`}
              >
                <p>{msg.messageText}</p>
                <span className={`block text-[10px] mt-1 text-right ${isMe ? "text-slate-800" : "text-slate-500"}`}>
                  {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Input Tray */}
      <form onSubmit={handleSend} className="p-4 bg-slate-950 border-t border-slate-800 flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your price offer here..."
          className="flex-grow bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
        />
        <button
          type="submit"
          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-500/10 transition-colors cursor-pointer"
        >
          Send
        </button>
      </form>
    </div>
  );
}