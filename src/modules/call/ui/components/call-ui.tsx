import { useState } from "react";
import { StreamTheme, useCall } from "@stream-io/video-react-sdk";

import { CallLobby } from "./call-lobby";
import { CallActive } from "./call-active";
import { CallEnded } from "./call-ended";

interface Props {
  meetingId: string;
  meetingName: string;
  agentId: string;
  userId: string;
  userName: string;
  userImage: string;
};

export const CallUI = ({
  meetingId,
  meetingName,
  agentId,
  userId,
  userName,
  userImage,
}: Props) => {
  const call = useCall();
  const [show, setShow] = useState<"lobby" | "call" | "ended">("lobby");

  const handleJoin = async () => {
    if (!call) return;

    await call.join();

    setShow("call");
  };

  const handleLeave = () => {
    if (!call) return;

    call.endCall();
    setShow("ended");
  };

  return (
    <StreamTheme className="h-full">
      {show === "lobby" && <CallLobby onJoin={handleJoin} />}
      {show === "call" && (
        <CallActive
          onLeave={handleLeave}
          meetingName={meetingName}
          meetingId={meetingId}
          agentId={agentId}
          userId={userId}
          userName={userName}
          userImage={userImage}
        />
      )}
      {show === "ended" && <CallEnded />}
    </StreamTheme>
  )
};
