"use client";

import { useState, useRef } from "react";
import { RoomList } from "./room-list";
import Link from "next/link";
import Swal from "sweetalert2";

type Room = {
  id: string;
  name: string;
};

export const Sidebar = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const roomModal = useRef<HTMLDialogElement>(null);
  const [roomId, setRoomId] = useState("");
  const [roomName, setRoomName] = useState("");
  const isEdit = roomId !== "";
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = () => {
    roomModal.current?.showModal();
  };

  const handleUpdate = (room: Room) => {
    setRoomId(room.id);
    setRoomName(room.name);
    roomModal.current?.showModal();
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete room?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444", // red
      cancelButtonColor: "#6b7280", // gray
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      theme: "dark",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(
        `https://author-jewellery-responded-affairs.trycloudflare.com/api/rooms/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = await res.json();
      console.log(data);

      setRoomId("");
      setRoomName("");

      await Swal.fire({
        title: "Deleted!",
        text: "Room has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error deleting room:", error);

      Swal.fire({
        title: "Error",
        text: "Failed to delete room",
        icon: "error",
      });
    }
  };

  const saveRoom = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const url = isEdit
        ? `https://author-jewellery-responded-affairs.trycloudflare.com/api/rooms/${roomId}`
        : "https://author-jewellery-responded-affairs.trycloudflare.com/api/rooms";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: roomName,
        }),
      });
      setIsLoading(false);

      const data = await res.json();
      console.log(data);

      // success
      roomModal.current?.close();
      setRoomName("");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      console.error("Error saving room:", err);
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="w-80 bg-base-100 h-full p-4">
        <h2 className="text-xl font-bold mb-4">
          <Link href="/">Rooms</Link>
        </h2>

        {/* create room */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={handleCreate}
            className="btn btn-sm btn-primary btn-outline w-full"
          >
            Create New Room
          </button>
        </div>

        {/* room list */}
        <div className="space-y-2">
          <RoomList
            refreshKey={refreshKey}
            onEditAction={handleUpdate}
            onDeleteAction={handleDelete}
          />
        </div>
      </div>

      {/* MODAL */}
      <dialog ref={roomModal} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-4">
            {isEdit ? "Edit Room" : "Create Room"}
          </h3>
          <form
            id="form-room"
            onSubmit={saveRoom}
            className={`mb-2 ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <input
              type="text"
              className="input input-bordered w-full mb-4"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="Room Name"
              name="roomName"
              required
            />
          </form>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => roomModal.current?.close()}
              className="btn"
              disabled={isLoading}
            >
              Close
            </button>
            <button
              type="submit"
              form="form-room"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isEdit ? "Save" : "Create"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};
