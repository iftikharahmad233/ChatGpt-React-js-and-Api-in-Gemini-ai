import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { BeatLoader } from "react-spinners";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { RiComputerFill } from "react-icons/ri";
import { GiOpenBook, GiWhiteBook } from "react-icons/gi";
import { FaBloggerB } from "react-icons/fa";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  const [screen, setScreen] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const ai = new GoogleGenAI({
    apiKey: "AIzaSyBXcT3HWoFkcNI-0_I2FbIzXwnYoJDpjYw",
  });

  async function getResponse() {
    if (prompt === "") {
      alert("Please Enter your Prompt");
      return;
    }

    setData((prev) => [...prev, { role: "user", content: prompt }]);

    setScreen(2);
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const text = response.text;

      setData((prev) => [...prev, { role: "ai", content: text }]);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
    setPrompt("");
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <div className="screens pt-8">
        {screen === 1 ? (
          <div className="screen-1 w-screen h-[65vh] sm:h-[70vh] px-4 sm:px-8 md:px-16 lg:px-[550px] flex items-center justify-center flex-col">

            {/* Heading */}
            <h3 className="text-[28px]  sm:text-[32px] md:text-[36px] lg:text-[40px] font-[700] text-center">
              Khan <span className="text-purple-500">Bot</span>
            </h3>

            {/* ✅ GRID CARDS (FIXED CENTER + EQUAL SIZE) */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4   mt-5 w-full place-items-center">

              {/* Card 1 */}
              <div className="w-full max-w-[220px] h-[170px] cursor-pointer transition-all hover:bg-gray-800 bg-zinc-800 rounded-lg p-3 flex flex-col justify-center">
                <i className="text-[22px] sm:text-[26px] md:text-[30px] flex justify-center">
                  <RiComputerFill />
                </i>
                <p className="text-[13px] sm:text-[15px] md:text-[16px] mt-[8px] text-center leading-snug">
                  Create a website using ReactJS HTML CSS and JAVASCRIPT.
                </p>
              </div>

              {/* Card 2 */}
              <div className="w-full max-w-[220px] h-[170px] cursor-pointer transition-all hover:bg-gray-800 bg-zinc-800 rounded-lg p-3 flex flex-col justify-center">
                <i className="text-[22px] sm:text-[26px] md:text-[30px] flex justify-center">
                  <GiOpenBook />
                </i>
                <p className="text-[13px] sm:text-[15px] md:text-[16px] mt-[8px] text-center leading-snug">
                  Write a blog post about ReactJS in HTML CSS and JavaScript.
                </p>
              </div>

              {/* Card 3 */}
              <div className="w-full max-w-[220px] h-[170px] cursor-pointer transition-all hover:bg-gray-800 bg-zinc-800 rounded-lg p-3 flex flex-col justify-center">
                <i className="text-[22px] sm:text-[26px] md:text-[30px] flex justify-center">
                  <GiWhiteBook />
                </i>
                <p className="text-[13px] sm:text-[15px] md:text-[16px] mt-[8px] text-center leading-snug">
                  Create a website using ReactJS HTML CSS and JAVASCRIPT.
                </p>
              </div>

              {/* Card 4 */}
              <div className="w-full max-w-[220px] h-[170px] cursor-pointer transition-all hover:bg-gray-800 bg-zinc-800 rounded-lg p-3 flex flex-col justify-center">
                <i className="text-[22px] sm:text-[26px] md:text-[30px] flex justify-center">
                  <FaBloggerB />
                </i>
                <p className="text-[13px] sm:text-[15px] md:text-[16px] mt-[8px] text-center leading-snug">
                  Write a blog post about ReactJS in other languages.
                </p>
              </div>

            </div>
          </div>
        ) : (
          <div className="screen-2 overflow-y-auto w-screen h-[65vh] sm:h-[70vh] px-4 sm:px-8 md:px-16 lg:px-[150px]">

            {data.length > 0
              ? data.map((item, index) => (
                  <div key={index}>
                    {item.role === "user" ? (
                      <div className="bg-gray-800 w-fit max-w-[85vw] sm:max-w-[60vw] md:max-w-[40vw] mb-5 ml-auto p-[15px] rounded-lg">
                        <p className="text-[12px] text-gray-400">User</p>
                        <p>{item.content}</p>
                      </div>
                    ) : (
                      <div className="bg-gray-800 w-fit max-w-[85vw] sm:max-w-[60vw] md:max-w-[40vw] mb-5 mr-auto p-[15px] rounded-lg">
                        <p className="text-[12px] text-gray-400">khanGPT</p>
                        <Markdown remarkPlugins={[remarkGfm]}>
                          {item.content}
                        </Markdown>
                      </div>
                    )}
                  </div>
                ))
              : "No Message yet!"}

            {loading && (
              <div className="mt-3">
                <BeatLoader color="#ffffff" size={10} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="inputBox px-4 sm:px-8 md:px-16 lg:px-[150px] h-auto py-3">
        <div className="input w-full sm:w-[95%] md:w-[90%] mx-auto flex items-center gap-[10px] bg-zinc-800 rounded-lg">
          <input
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            type="text"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getResponse();
              }
            }}
            placeholder="Enter Your Prompt"
            className="flex-1 bg-transparent p-[12px] sm:p-[15px] outline-none text-[16px] sm:text-[18px] md:text-[20px]"
          />
        </div>

        <p className="text-gray-400 text-center mt-3">
          khanGPT can make mistakes. Cross Check it.
        </p>
      </div>
    </div>
  );
}

export default App;