import { Navbar } from "@/components/navbar";

export default async function Home() {
  return (
    <>
      <Navbar roomName="" />

      <div className="flex-1 flex items-center justify-center bg-base-200">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Welcome 👋</h1>
          <p className="opacity-70">
            Create or select a room to start chatting
          </p>
        </div>
      </div>
    </>
  );
}
