import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addLiveComments,
  clearLiveComments,
} from "../utils/liveCommentSlice";
import { API_KEY, USER_ICON } from "../utils/constants";

const randomNames = [
  "Rahul",
  "Monica",
  "Priya",
  "Akash",
  "David",
  "Sophia",
  "Kevin",
  "Arjun",
  "Emma",
  "John",
];

const randomMessages = [
  "Amazing stream 🔥",
  "Hello everyone 👋",
  "Love from India ❤️",
  "Nice explanation!",
  "This is awesome!",
  "Who's watching now?",
  "Great content 👍",
  "Keep going!",
  "Subscribed ❤️",
  "Wow 😍",
];

const LiveComments = ({ liveChatId }) => {
  const dispatch = useDispatch();

  const comments = useSelector(
    (store) => store.liveComments.comments
  );

  const [input, setInput] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    dispatch(clearLiveComments());

    if (liveChatId) {
      fetchComments();

      const interval = setInterval(fetchComments, 5000);

      return () => {
        clearInterval(interval);
        dispatch(clearLiveComments());
      };
    }

    const fakeChat = setInterval(() => {
      dispatch(
        addLiveComments([
          {
            id: Date.now(),
            authorDetails: {
              displayName:
                randomNames[
                  Math.floor(Math.random() * randomNames.length)
                ],
              profileImageUrl: USER_ICON,
            },
            snippet: {
              displayMessage:
                randomMessages[
                  Math.floor(Math.random() * randomMessages.length)
                ],
            },
          },
        ])
      );
    }, 2500);

    return () => {
      clearInterval(fakeChat);
      dispatch(clearLiveComments());
    };
  }, [liveChatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [comments]);

  const fetchComments = async () => {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/liveChat/messages?part=snippet,authorDetails&liveChatId=${liveChatId}&maxResults=20&key=${API_KEY}`
      );

      const json = await response.json();

      if (json.items) {
        dispatch(addLiveComments(json.items));
      }
    } catch (err) {
      console.log(err);
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    dispatch(
      addLiveComments([
        {
          id: Date.now(),
          authorDetails: {
            displayName: "You",
            profileImageUrl: USER_ICON,
          },
          snippet: {
            displayMessage: input,
          },
        },
      ])
    );

    setInput("");
  };

  return (
    <div className="mt-8 border border-gray-200 rounded-2xl overflow-hidden shadow-sm bg-white">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b">
        <h2 className="text-lg font-bold flex items-center gap-2">
          🔴 Live Chat
        </h2>

        <span className="text-sm text-green-600 font-medium">
          Live
        </span>
      </div>

      {/* Messages */}
      <div className="h-[400px] sm:h-[500px] lg:h-[600px] overflow-y-auto px-4 py-4">

        {comments.map((comment) => (
          <div
            key={comment.id}
            className="flex gap-3 mb-5"
          >
            <img
              src={
                comment.authorDetails?.profileImageUrl ||
                USER_ICON
              }
              alt=""
              className="w-9 h-9 rounded-full shrink-0"
            />

            <div className="min-w-0">

              <p className="font-semibold text-sm">
                {comment.authorDetails?.displayName}
              </p>

              <p className="text-sm text-gray-700 break-words mt-1">
                {comment.snippet?.displayMessage}
              </p>

            </div>
          </div>
        ))}

        <div ref={bottomRef}></div>

      </div>

      {/* Input */}
      <div className="border-t p-3 flex gap-2">

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Say something..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-blue-500"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition"
        >
          Send
        </button>

      </div>

    </div>
  );
};

export default LiveComments;