"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState([
    {
      name: "Li Wei",
      country: "🇨🇳 China",
      text: "这个价格还能便宜一点吗？",
      translation: "Any chance you could do a better price?",
      time: "08:30 PM",
      status: "✓ AI translation complete",
    },
  ]);

  const [input, setInput] = useState("");
  const [style, setStyle] = useState("Casual");
  const [targetLanguage, setTargetLanguage] = useState("English");
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, style, targetLanguage }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          name: "You",
          country: "🌍 Global",
          text: input,
          translation: data.translated,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          status: "✓ AI translation complete",
        },
      ]);

      setInput("");
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  }

  return (
    <main className="bg-black text-white min-h-screen flex">
      <aside className="w-[260px] border-r border-white/10 p-6 hidden lg:block">
        <h1 className="text-4xl font-black mb-10">🌍 GlobalChat</h1>

        <p className="text-gray-400 text-sm mb-5">POPULAR USE CASES</p>

        <div className="space-y-4">
          {[
            "🏆 #1 Cross-border Business",
            "🛒 #2 TikTok Shop Seller",
            "📦 #3 Shopee / Lazada Chat",
            "🎮 #4 Gaming / Discord",
            "📚 #5 Study & Language Learning",
            "✈️ #6 Travel & Local Chat",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/10 hover:bg-blue-600 transition p-4 rounded-2xl cursor-pointer text-base"
            >
              {item}
            </div>
          ))}
        </div>
      </aside>

      <section className="flex-1 flex flex-col min-w-0">
        <div className="border-b border-white/10 p-4 lg:p-6">
          <h1 className="text-4xl lg:text-7xl font-black">🌐 Global Room</h1>

          <p className="text-gray-400 text-base lg:text-2xl mt-2">
            AI localization for global internet culture
          </p>

          <div className="flex gap-3 mt-6 flex-wrap">
            {["Casual", "Business", "Gaming", "Gen Z"].map((mode) => (
              <button
                key={mode}
                onClick={() => setStyle(mode)}
                className={`px-4 lg:px-6 py-2 lg:py-3 rounded-full text-base lg:text-2xl transition ${
                  style === mode
                    ? "bg-blue-600"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.name === "You" ? "justify-end" : "justify-start"
              }`}
            >
              <div className="w-full lg:max-w-5xl bg-white/10 rounded-3xl p-4 lg:p-6 animate-[fadeIn_.4s_ease]">
                <div className="flex justify-between items-center mb-4 gap-4">
                  <h2 className="text-2xl lg:text-3xl font-bold">
                    {msg.name}
                  </h2>

                  <div className="text-right shrink-0">
                    <span className="text-gray-400 text-sm lg:text-lg">
                      {msg.country}
                    </span>

                    <p className="text-xs lg:text-sm text-gray-500 mt-1">
                      {msg.time}
                    </p>
                  </div>
                </div>

                <p className="text-3xl lg:text-5xl font-black mb-6 break-words">
                  {msg.text}
                </p>

                <div className="bg-blue-900/60 border border-blue-500 rounded-2xl p-4 lg:p-5">
                  <p className="text-blue-300 text-sm lg:text-lg mb-2">
                    AI {style} Translation
                  </p>

                  <div className="space-y-3">
                    <p className="text-xl lg:text-3xl break-words">
                      {msg.translation}
                    </p>

                    <div className="flex items-center gap-3 flex-wrap">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(msg.translation);
                          setCopiedIndex(index);
                          setTimeout(() => setCopiedIndex(null), 1500);
                        }}
                        className={`text-sm px-3 py-1 rounded-lg transition ${
                          copiedIndex === index
                            ? "bg-green-500 text-black"
                            : "bg-white/10 hover:bg-white/20"
                        }`}
                      >
                        {copiedIndex === index ? "Copied!" : "Copy"}
                      </button>

                      <p className="text-green-400 text-xs lg:text-sm">
                        {msg.status}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />

          {loading && (
            <div className="rounded-3xl bg-white/10 p-5 animate-pulse text-gray-400 text-xl">
              AI is translating...
            </div>
          )}
        </div>

        <div className="border-t border-white/10 p-4 lg:p-5 bg-black">
          <div className="flex gap-2 lg:gap-3 mb-5 flex-wrap">
            {[
              "English",
              "Chinese",
              "French",
              "Indonesian",
              "Japanese",
              "Korean",
              "Thai",
            ].map((lang) => (
              <button
                key={lang}
                onClick={() => setTargetLanguage(lang)}
                className={`px-3 lg:px-4 py-2 rounded-full border text-sm lg:text-base transition ${
                  targetLanguage === lang
                    ? "bg-green-500 text-black"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              className="flex-1 rounded-3xl bg-white/10 px-5 py-4 outline-none border border-white/10 text-base lg:text-xl"
              placeholder="Type any slang from any country..."
            />

            <button
              onClick={sendMessage}
              className="rounded-3xl bg-blue-600 hover:bg-blue-500 transition px-8 py-4 text-lg lg:text-xl font-bold"
            >
              Send
            </button>
          </div>
        </div>
      </section>

      <aside className="w-[320px] border-l border-white/10 p-6 hidden xl:block">
        <h2 className="text-4xl font-black mb-8">🔥 Trending Slang</h2>

        <div className="space-y-4">
          {[
            "Bro this is insane",
            "笑死我了",
            "Kak ready stock?",
            "你在PUA我吗",
            "That play was cracked",
            "这也太牛了吧",
          ].map((item) => (
            <div
              key={item}
              onClick={() => setInput(item)}
              className="bg-white/10 hover:bg-white/20 transition p-5 rounded-2xl text-xl cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-10 bg-blue-900/40 border border-blue-500 rounded-3xl p-6">
          <p className="text-blue-300 text-lg">CURRENT MODE</p>

          <h3 className="text-4xl font-black mt-2">{style}</h3>

          <p className="text-gray-300 mt-4">
            Target Language: {targetLanguage}
          </p>
        </div>
      </aside>
    </main>
  );
}