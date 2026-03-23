"use client";

import { useEffect, useState } from "react";
import Vapi from "@vapi-ai/web";
import { MicIcon, MicOffIcon, PhoneIcon, PhoneOffIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface VapiAgentProps {
  agentName: string;
};

// Note: You must run `npm install @vapi-ai/web` for this component to work.
export const VapiAgent = ({ agentName }: VapiAgentProps) => {
  const [vapi, setVapi] = useState<any>(null);
  const [isCalling, setIsCalling] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // We import and initialize on the client side only
    const vapiInstance = new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY!);
    setVapi(vapiInstance);

    vapiInstance.on("call-start", () => {
      setIsCalling(true);
      toast.success("AI Agent joined the conversation");
    });

    vapiInstance.on("call-end", () => {
      setIsCalling(false);
      toast.info("AI Agent left the conversation");
    });

    vapiInstance.on("speech-start", () => {
      // Visual feedback when AI is talking
    });

    return () => {
      vapiInstance.stop();
    };
  }, []);

  const handleStart = async () => {
    if (!vapi) return;

    try {
      // Start a call with the configured assistant ID
      // If VAPI_ASSISTANT_ID is missing, it will use the public key's default agent
      await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!);
    } catch (error) {
      console.error("Vapi start error:", error);
      toast.error("Failed to start AI Voice agent. Check your Vapi keys.");
    }
  };

  const handleStop = () => {
    vapi?.stop();
  };

  const toggleMute = () => {
    vapi?.setMuted(!isMuted);
    setIsMuted(!isMuted);
  };

  return (
    <div className="flex items-center gap-2 bg-[#101213]/80 backdrop-blur-xl p-2 rounded-full border border-white/10 shadow-2xl">
      {!isCalling ? (
        <Button
          onClick={handleStart}
          className="rounded-full bg-green-500 hover:bg-green-600 gap-x-2 h-10 px-4"
        >
          <PhoneIcon className="size-4" />
          <span className="text-xs font-semibold">Talk to {agentName}</span>
        </Button>
      ) : (
        <div className="flex items-center gap-x-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleMute}
            className={`size-10 rounded-full ${isMuted ? "bg-red-500/20 text-red-500" : "bg-white/10 text-white"}`}
          >
            {isMuted ? <MicOffIcon className="size-4" /> : <MicIcon className="size-4" />}
          </Button>
          <Button
            size="icon"
            onClick={handleStop}
            className="size-10 rounded-full bg-red-500 hover:bg-red-600"
          >
            <PhoneOffIcon className="size-4" />
          </Button>
          <div className="flex flex-col pr-4">
             <span className="text-[10px] text-green-500 font-bold uppercase animate-pulse">Live</span>
             <span className="text-xs text-white/70 font-medium whitespace-nowrap">{agentName} is listening...</span>
          </div>
        </div>
      )}
    </div>
  );
};
