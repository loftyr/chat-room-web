import ChatRoom from "@/components/chat-room";
import { Navbar } from "@/components/navbar";

type PageProps = {
  id: string;
};

type Room = {
  id: string;
  name: string;
};

export default async function Page({ params }: { params: Promise<PageProps> }) {
  const { id } = await params;

  const res = await fetch(
    `https://author-jewellery-responded-affairs.trycloudflare.com/api/rooms/${id}`,
    {
      cache: "no-store",
    },
  );

  if (!res.ok) {
    return (
      <>
        <Navbar roomName="Room not found" />

        <div className="flex-1 flex items-center justify-center bg-base-200">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">Oops!</h1>
            <p className="opacity-70">
              The room you`re looking for doesn`t exist.
            </p>
          </div>
        </div>
      </>
    );
  }

  const room: Room = await res.json();

  return (
    <>
      <Navbar roomName={room.name} />
      <ChatRoom id={id} />
    </>
  );
}
