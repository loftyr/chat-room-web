"use client";

import { useEffect, useState } from "react";
import { setCookie } from "cookies-next/client";
import { useUsername } from "@/provider/username-provider";

type Props = {
  roomName: string;
};

export const Navbar = ({ roomName }: Props) => {
  const { username } = useUsername();
  const [user, setUser] = useState("");

  const saveUsername = () => {
    if (!user.trim()) return;
    setCookie("username", user, { maxAge: 60 * 60 * 24 }); // 1 day expiration

    const modal = document.getElementById(
      "username-modal",
    ) as HTMLDialogElement;

    modal.close();
    window.location.reload();
  };

  useEffect(() => {
    if (!username.trim()) {
      const modal = document.getElementById(
        "username-modal",
      ) as HTMLDialogElement;
      modal.showModal();
    }

    return () => {
      console.log("Cleanup running (unmount)");
    };
  }, [username]);

  return (
    <>
      {/* navbar */}
      <div className="navbar bg-base-100 shadow">
        <div className="flex-none lg:hidden">
          <label htmlFor="room-drawer" className="btn btn-square btn-ghost">
            ☰
          </label>
        </div>
        <div className="flex-1">
          <span className="font-bold text-lg">
            {roomName == "" ? "" : roomName}
          </span>
        </div>
        <div className="flex-none">
          <span className="badge badge-primary">{username}</span>
        </div>
      </div>

      {/* MODAL */}
      <dialog id="username-modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-4">Username</h3>

          <input
            className="input input-bordered w-full"
            placeholder="Username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveUsername()}
          />

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Cancel</button>
            </form>
            <button onClick={saveUsername} className="btn btn-primary">
              Save
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};
