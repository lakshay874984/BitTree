import Link from "next/link";
import clientPromise from "../lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const handle = (await params).handle;
  const client = await clientPromise;
  const db = client.db("bittree");
  const collection = db.collection("links");

  const item = await collection.findOne({ handle: handle });
  if (!item) {
    return notFound();
  }

  return (
    <div className="min-h-screen flex justify-center items-center px-6 py-12 bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="w-full max-w-md bg-gradient-to-b from-gray-950 to-gray-900 rounded-3xl shadow-[0_0_30px_rgba(168,85,247,0.3)] border border-purple-800/40 p-8 flex flex-col items-center text-center transition-all duration-300 hover:scale-[1.01]">

        {/* Profile Picture */}
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)] mb-4">
          {item.pic ? (
            <img
              src={item.pic}
              alt={item.handle}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-4xl font-bold flex items-center justify-center h-full text-purple-400">
              {item.handle[0].toUpperCase()}
            </span>
          )}
        </div>

        {/* Handle */}
        <h1 className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-fuchsia-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
          @{item.handle}
        </h1>

        {/* Description */}
        {item.desc && (
          <p className="text-sm text-gray-300 mb-6 leading-relaxed max-w-xs">
            {item.desc}
          </p>
        )}

        {/* Links */}
        <div className="flex flex-col w-full gap-4">
          {item.links?.map((link, index) => (
            <Link
              key={index}
              href={link.link}
              target="_blank"
              className="relative group overflow-hidden rounded-xl py-3 px-6 font-semibold text-white shadow-md hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all duration-200"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 opacity-80 group-hover:opacity-100 blur-xl transition-all duration-300"></span>
              <span className="relative z-10">{link.linktext || `Link ${index + 1}`}</span>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-10 text-xs text-gray-500">
          ✨ Powered by{" "}
          <span className="text-purple-400 font-semibold">BitTree</span>
        </div>
      </div>
    </div>
  );
}
