import { useState } from "react";
import Chat from "./Chat";

function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  return (
    <div>
      {!showChat ? (
        <div style={styles.joinBox}>
          <h2>Join Chat</h2>

          <input
            placeholder="Enter Name"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            placeholder="Room ID"
            onChange={(e) => setRoom(e.target.value)}
          />

          <button
            onClick={() => {
              if (username !== "" && room !== "") {
                setShowChat(true);
              }
            }}
          >
            Join
          </button>
        </div>
      ) : (
        <Chat username={username} room={room} />
      )}
    </div>
  );
}

export default App;

const styles = {
  joinBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "100px",
    gap: "10px",
  },
};