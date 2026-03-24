import Link from "next/link";
import Image from "next/image";
import {
  CallControls,
  SpeakerLayout,
} from "@stream-io/video-react-sdk";
import { useMutation } from "@tanstack/react-query";
import { BotIcon, LoaderIcon } from "lucide-react";
import { toast } from "sonner";

import { useTRPC } from "@/trpc/client";
import { Button } from "@/components/ui/button";

import { AiParticipant } from "./ai-participant";
import { CallChat } from "./call-chat";

interface Props {
  onLeave: () => void;
  meetingName: string;
  meetingId: string;
  agentId: string;
  userId: string;
  userName: string;
  userImage: string;
};

export const CallActive = ({
  onLeave,
  meetingName,
  meetingId,
  agentId,
  userId,
  userName,
  userImage,
}: Props) => {
  const trpc = useTRPC();
  const joinAi = useMutation(trpc.meetings.joinAi.mutationOptions());

  const handleJoinAi = async () => {
    try {
      await joinAi.mutateAsync({ id: meetingId });
      toast.success("AI Agent joining...");
    } catch (error) {
      console.error("Failed to join AI:", error);
      toast.error("Failed to join AI agent. Check console for details.");
    }
  };

  return (
    <div className="flex flex-col justify-between p-4 h-full text-white">
      <div className="bg-[#101213] rounded-full p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center justify-center p-1 bg-white/10 rounded-full w-fit">
            <Image src="/logo.svg" width={22} height={22} alt="Logo" />
          </Link>
          <h4 className="text-base">
            {meetingName}
          </h4>
        </div>
        <Button
          onClick={handleJoinAi}
          disabled={joinAi.isPending}
          className="rounded-full bg-primary hover:bg-primary/90 gap-x-2 h-10 px-4"
        >
          {joinAi.isPending ? (
            <LoaderIcon className="size-4 animate-spin text-white" />
          ) : (
            <BotIcon className="size-4 text-white" />
          )}
          <span className="text-white font-medium">Spawn AI Bot</span>
        </Button>
      </div>
      <div className="relative flex-1 min-h-0">
        <SpeakerLayout />
        <AiParticipant />
        <CallChat
          meetingId={meetingId}
          meetingName={meetingName}
          agentId={agentId}
          userId={userId}
          userName={userName}
          userImage={userImage}
        />
      </div>
      <div className="bg-[#101213] rounded-full px-4">
        <CallControls onLeave={onLeave} />
      </div>
    </div>
  );
};
