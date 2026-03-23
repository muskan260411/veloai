import Image from "next/image";
import { useCallStateHooks } from "@stream-io/video-react-sdk";

import { Waveform } from "./waveform";

export const AiParticipant = () => {
  const { useParticipants } = useCallStateHooks();
  const participants = useParticipants();

  // Find if there's an agent in the call (any participant that is not the current user)
  // For now, we'll just show it if there's more than 1 participant or keep it as a constant overlay
  // since this is a "single user + AI" app.
  
  return (
    <div className="fixed bottom-24 left-8 flex items-end gap-x-4 z-50 pointer-events-none">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-[#101213] rounded-full p-2 border border-white/10 shadow-2xl">
          <Image
            src="/robot.png"
            width={80}
            height={80}
            alt="AI Agent"
            className="rounded-full"
          />
        </div>
      </div>
      <div className="mb-4 bg-[#101213]/80 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/10 shadow-xl flex flex-col gap-y-1">
        <div className="flex items-center gap-x-2">
          <div className="size-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-white/70 uppercase tracking-wider">AI Assistant Live</span>
        </div>
        <Waveform />
      </div>
    </div>
  );
};
