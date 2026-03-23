import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import type { Channel as StreamChannel } from "stream-chat";
import {
  useCreateChatClient,
  Chat,
  Channel,
  MessageInput,
  MessageList,
  Window,
  useMessageContext,
} from "stream-chat-react";
import { MessageSquareIcon, Volume2Icon, VolumeXIcon, XIcon } from "lucide-react";

import { useTRPC } from "@/trpc/client";
import { Button } from "@/components/ui/button";

import "stream-chat-react/dist/css/v2/index.css";

interface CallChatProps {
  meetingId: string;
  meetingName: string;
  userId: string;
  userName: string;
  userImage: string | undefined;
  agentId: string;
};

// Internal component to handle TTS for new messages
const MessageTTS = ({ agentId, enabled }: { agentId: string; enabled: boolean }) => {
  const { message } = useMessageContext();
  const spokenRef = useRef(false);

  useEffect(() => {
    if (enabled && message?.user?.id === agentId && !spokenRef.current && message?.text) {
      const utterance = new SpeechSynthesisUtterance(message.text);
      utterance.rate = 1.0;
      utterance.pitch = 1.1; // Slightly higher pitch for a "friendly bot" feel
      window.speechSynthesis.speak(utterance);
      spokenRef.current = true;
    }
  }, [message, agentId, enabled]);

  return null;
};

export const CallChat = ({
  meetingId,
  meetingName,
  userId,
  userName,
  userImage,
  agentId,
}: CallChatProps) => {
  const trpc = useTRPC();
  const { mutateAsync: generateChatToken } = useMutation(
    trpc.meetings.generateChatToken.mutationOptions(),
  );

  const [isOpen, setIsOpen] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [channel, setChannel] = useState<StreamChannel>();
  
  const client = useCreateChatClient({
    apiKey: process.env.NEXT_PUBLIC_STREAM_CHAT_API_KEY!,
    tokenOrProvider: generateChatToken,
    userData: {
      id: userId,
      name: userName,
      image: userImage,
    },
  });

  useEffect(() => {
    if (!client) return;

    const channel = client.channel("messaging", meetingId, {
      members: [userId],
    });

    setChannel(channel);
  }, [client, meetingId, userId]);

  if (!client || !channel) return null;

  return (
    <div className="fixed top-24 right-8 z-[60] flex flex-col items-end gap-y-4">
      {!isOpen && (
        <Button
          size="icon"
          className="size-12 rounded-full shadow-2xl bg-primary hover:scale-110 transition-transform"
          onClick={() => setIsOpen(true)}
        >
          <MessageSquareIcon className="size-6" />
        </Button>
      )}

      {isOpen && (
        <div className="w-80 md:w-96 h-[500px] bg-[#101213]/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right-4 duration-300">
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-x-2">
              <MessageSquareIcon className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-white">Chat with AI Agent</h3>
            </div>
            <div className="flex items-center gap-x-2">
               <Button
                size="icon"
                variant="ghost"
                className="size-8 hover:bg-white/10 text-white"
                onClick={() => setTtsEnabled(!ttsEnabled)}
                title={ttsEnabled ? "Disable Voice" : "Enable Voice"}
              >
                {ttsEnabled ? <Volume2Icon className="size-4" /> : <VolumeXIcon className="size-4" />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="size-8 hover:bg-white/10 text-white"
                onClick={() => setIsOpen(false)}
              >
                <XIcon className="size-4" />
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden call-chat-container">
            <Chat client={client} theme="str-chat__theme-dark">
              <Channel channel={channel}>
                <Window>
                  <MessageList Message={(props) => (
                    <>
                      <MessageTTS agentId={agentId} enabled={ttsEnabled} />
                      <div className="px-4 py-2">
                         <div className={`flex flex-col ${props.message?.user?.id === userId ? "items-end" : "items-start"}`}>
                           <p className="text-[10px] text-white/50 mb-1">{props.message?.user?.name}</p>
                           <div className={`rounded-xl px-3 py-2 text-sm ${props.message?.user?.id === userId ? "bg-primary text-white" : "bg-white/10 text-white"}`}>
                             {props.message?.text}
                           </div>
                         </div>
                      </div>
                    </>
                  )} />
                  <div className="p-4 bg-white/5 border-t border-white/10">
                    <MessageInput />
                  </div>
                </Window>
              </Channel>
            </Chat>
          </div>
        </div>
      )}

      <style jsx global>{`
        .call-chat-container .str-chat {
          height: 100%;
        }
        .call-chat-container .str-chat__list {
          background: transparent;
        }
        .call-chat-container .str-chat__main-panel {
          padding: 0;
        }
        .call-chat-container .str-chat__message-input {
          background: transparent;
          border: none;
        }
      `}</style>
    </div>
  );
};
