import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat({ username, room }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!room) return;

    socket.emit("join_room", room);

    fetch(`http://localhost:5000/messages/${room}`)
      .then((res) => res.json())
      .then((data) => setMessages(data));

    socket.on("receive_message", (data) => {
      setMessages((list) => [...list, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, [room]);

  const sendMessage = () => {
    if (message !== "") {
      const msg = {
        room,
        user: username,
        message,
        time: new Date().toLocaleTimeString(),
      };

      socket.emit("send_message", msg);
      setMessages((list) => [...list, msg]);
      setMessage("");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={{ color: "white" }}>Room: {room}</h2>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div key={index} style={styles.message}>
            <b>{msg.user}</b>: {msg.message}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          value={message}
          placeholder="Type message"
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
  },
  chatBox: {
    width: "300px",
    height: "300px",
    background: "white",
    overflowY: "scroll",
    margin: "10px",
    padding: "10px",
  },
  message: {
    margin: "5px 0",
  },
  inputArea: {
    display: "flex",
    gap: "5px",
  },
};