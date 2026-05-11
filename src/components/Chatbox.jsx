import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/ChatBox.css";

const FloatingAIChat = ({ user }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [products, setProducts] = useState([]);

  const API =
    "https://karanimisheck22.alwaysdata.net/api/get_products";

  /* ================= LOAD PRODUCTS ================= */
  useEffect(() => {
    axios.get(API).then((res) => setProducts(res.data));

    setMessages([
      {
        text: `👋 Hello ${user?.name || "there"}!\n\nWelcome to Crown & Co AI Chatbox 🧠\n\nI can help you with:\n🪑 Furniture\n🧠 Quizzes\n😂 Jokes\n🌍 Knowledge`,
        sender: "bot",
      },
    ]);
  }, [user]);

  /* ================= RANDOM HELPERS ================= */
  const getRandom = (arr) =>
    arr[Math.floor(Math.random() * arr.length)];

  const greetings = [
    `👋 Hi ${user?.name || "there"}! Welcome to Crown & Co AI Chatbox 🧠`,
    "🙂 Hello! How can Crown & Co assist you today?",
    "👋 Hey there! Ask me anything.",
    "🔥 Welcome to Crown & Co AI Chatbox!",
    "🧠 Hi! Ready to help you with furniture or quizzes.",
    "🚀 Hello! What do you need today?",
    "👋 Hey! Crown & Co AI is here for you.",
    "🙂 Hi there! Let’s get started.",
    "🔥 Hello! Ask me anything anytime.",
    "👋 Hey! I’m your Crown & Co assistant.",
  ];

  const jokes = [
    "😂 Why don’t sofas argue? They prefer comfort.",
    "😂 My bed told me a joke… I slept on it.",
    "😂 Chairs never get tired, they just sit back.",
    "😂 My sofa is my best listener.",
    "😂 Why did the table feel strong? It had support.",
    "😂 I asked my bed for advice… it said sleep on it.",
    "😂 My desk works harder than me.",
    "😂 Couch said: let’s take a break.",
    "😂 Chairs always stand for you.",
    "😂 My furniture has better support than my WiFi.",
  ];

  const quizFacts = [
    "🧠 Nairobi is the capital of Kenya.",
    "🧠 Paris is the capital of France.",
    "🧠 Mars is the Red Planet.",
    "🧠 Earth has one moon.",
    "🧠 Cheetah is fastest land animal.",
    "🧠 Water boils at 100°C.",
    "🧠 Humans have 206 bones.",
    "🧠 Sun is a star.",
    "🧠 Africa has 54 countries.",
    "🧠 Python is a programming language.",
  ];

  /* ================= SEND MESSAGE ================= */
  const sendMessage = (msgOverride) => {
    const msg = (msgOverride || input).toLowerCase().trim();
    if (!msg) return;

    setMessages((prev) => [...prev, { text: msg, sender: "user" }]);
    setInput("");

    setTimeout(() => {
      let reply = "";

      /* ================= GREETINGS ================= */
      if (msg.includes("hi") || msg.includes("hello")) {
        reply = getRandom(greetings);
      }

      /* ================= HOW ARE YOU ================= */
      else if (msg.includes("how are you")) {
        reply =
          "😊 I'm doing great! Welcome to Crown & Co AI Chatbox 🧠";
      }

      /* ================= JOKES ================= */
      else if (msg.includes("joke")) {
        reply = getRandom(jokes);
      }

      /* ================= QUIZ ================= */
      else if (msg.includes("quiz")) {
        reply =
          "🧠 Quiz Time!\n\nWhat is the capital of Kenya?\nA) Nairobi\nB) Mombasa\nC) Kisumu";
      }

      else if (msg === "a") {
        reply = getRandom(quizFacts);
      }

      /* ================= GENERAL ================= */
      else if (
        msg.includes("capital") ||
        msg.includes("who") ||
        msg.includes("what")
      ) {
        reply = getRandom(quizFacts);
      }

      /* ================= FURNITURE AI ================= */
      else {
        let category = "";
        let budget = null;

        if (
          msg.includes("sofa") ||
          msg.includes("couch")
        )
          category = "sofa";

        if (msg.includes("bed")) category = "bed";

        if (
          msg.includes("table") ||
          msg.includes("desk")
        )
          category = "table";

        const numbers = msg.match(/\d+/g);
        if (numbers) budget = parseInt(numbers[0]);

        const results = products.filter((p) => {
          return (
            (!category ||
              p.product_name.toLowerCase().includes(category)) &&
            (!budget ||
              parseInt(p.product_cost) <= budget)
          );
        });

        if (results.length > 0) {
          reply =
            "🪑 Crown & Co Recommendations:\n\n" +
            results
              .slice(0, 5)
              .map(
                (p) =>
                  `${p.product_name} - KSH ${p.product_cost}`
              )
              .join("\n");
        } else {
          reply =
            "🤖 Crown & Co AI Chatbox can help with:\n🪑 Furniture\n🧠 Quizzes\n😂 Jokes\n🌍 Knowledge";
        }
      }

      setMessages((prev) => [
        ...prev,
        { text: reply, sender: "bot" },
      ]);
    }, 500);
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <div
        className="chat-bubble"
        onClick={() => setOpen(!open)}
      >
        💬
      </div>

      {/* CHAT BOX */}
      {open && (
        <div className="chat-box">

          {/* HEADER (UPDATED BRAND) */}
          <div className="chat-header">
            👑Crown & Co AI Chatbox
            <span onClick={() => setOpen(false)}>✖</span>
          </div>

          {/* MESSAGES */}
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.sender}`}>
                {m.text}
              </div>
            ))}
          </div>

          {/* INPUT */}
          <div className="chat-footer">
            <input
              value={input}
              placeholder="Ask Crown & Co AI..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
            />

            <button onClick={() => sendMessage()}>
              ➤
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default FloatingAIChat;