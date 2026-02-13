"use client";

import { useUsername } from "@/provider/username-provider";
import { useEffect, useRef, useState } from "react";
import TimeInd from "./time-ind";

type Props = {
  id: string;
};

type Messages = {
  id: string;
  username: string;
  message: string;
  created_at: Date;
};

export default function ChatRoom({ id }: Props) {
  const { username } = useUsername();
  const containerRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Messages[]>([]);
  const [message, setMessage] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    fetch(
      `https://author-jewellery-responded-affairs.trycloudflare.com/api/rooms/${id}/messages`,
    )
      .then((res) => res.json())
      .then((data) => {
        return setMessages(data);
      })
      .finally(() => {
        const ws = new WebSocket(
          "wss://author-jewellery-responded-affairs.trycloudflare.com/cable",
        );
        wsRef.current = ws;

        ws.onopen = () => {
          console.log("WS connected");

          // subscribe room
          ws.send(
            JSON.stringify({
              command: "subscribe",
              identifier: JSON.stringify({
                channel: "RoomChannel",
                room_id: id,
              }),
            }),
          );
        };

        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);

          if (data.type === "ping" || data.type === "welcome") return;

          if (data.message) {
            setMessages((prev) => [...prev, data.message]);
          }
        };

        ws.onclose = () => {
          console.log("WS closed");
        };

        ws.onerror = (e) => console.log("ERROR", e);

        return () => ws.close();
      });
  }, [id]);

  const sendMessage = () => {
    if (!message || !username) return;

    wsRef.current?.send(
      JSON.stringify({
        command: "message",
        identifier: JSON.stringify({
          channel: "RoomChannel",
          room_id: id,
        }),
        data: JSON.stringify({
          action: "speak",
          message: message,
          username: username,
          room_id: id,
        }),
      }),
    );

    setMessage("");
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <>
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-base-200"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat ${msg.username === username ? "chat-end" : "chat-start"}`}
          >
            <div className="chat-header">
              {msg.username}
              <time className="text-xs opacity-50 ml-2">
                <TimeInd utcTime={msg.created_at} />
              </time>
            </div>
            <div className="chat-bubble">{msg.message}</div>
          </div>
        ))}
      </div>
      {/* input */}
      <div className="p-4 bg-base-100 flex gap-2">
        <input
          className="input input-bordered flex-1"
          placeholder="Type message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} className="btn btn-primary">
          Send
        </button>
      </div>
    </>
  );
}
