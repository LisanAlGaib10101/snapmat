import Logo from "@/components/logo";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <div className="text-center flex items-center justify-center gap-2">
        <Logo />
        <h2 className=" font-sans  text-2xl">Snapmat</h2>
      </div>
      <div className="w-full flex justify-center mt-4">
        <div className="relative w-full max-w-2xl">
          <input
            type="text"
            placeholder="Search notes by subject, module, semester, teacher..."
            className="w-full p-4 pl-12 pr-4 text-lg  bg-secondary rounded-full focus:outline-none  focus:ring-2 focus:ring-primary"
          />
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            width="24"
            height="24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
