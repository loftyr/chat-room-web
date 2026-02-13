"use client";

import { useUsername } from "@/provider/username-provider";
import Link from "next/link";
import { useEffect, useState } from "react";

type Room = {
  id: string;
  name: string;
};

export const RoomList = ({
  refreshKey,
  onEditAction,
  onDeleteAction,
}: {
  refreshKey: number;
  onEditAction: (room: Room) => void;
  onDeleteAction: (id: string) => Promise<void>;
}) => {
  const { username } = useUsername();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRooms = async () => {
    try {
      const res = await fetch(
        "https://author-jewellery-responded-affairs.trycloudflare.com/api/rooms",
      );
      const data = await res.json();

      setRooms(data);
    } catch (err) {
      console.error("Error get rooms:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [refreshKey]);

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-3 bg-base-200 rounded-lg animate-pulse flex justify-between items-center"
          >
            <div className="h-4 bg-base-300 rounded w-32"></div>
            <div className="h-4 bg-base-300 rounded w-10"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="menu bg-base-200 rounded-box w-full">
      {rooms.length === 0 && (
        <p className="p-4 text-sm opacity-60">No rooms yet</p>
      )}

      {rooms.map((room) => (
        <li
          key={room.id}
          className="flex flex-row items-center justify-between"
        >
          {/* room name */}
          <Link href={`/chat/${room.id}`} className="flex-1 py-3">
            {room.name}
          </Link>

          {username === "admin" && (
            <div className="flex items-center gap-2">
              <button
                className="cursor-pointer"
                onClick={() => onEditAction(room)}
              >
                ✏️
              </button>
              <button
                className="cursor-pointer"
                onClick={() => onDeleteAction(room.id).then(() => fetchRooms())}
              >
                🗑
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};
