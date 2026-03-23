"use client";

import { PlayIcon } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useTRPC } from "@/trpc/client"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/empty-state"

interface Props {
  meetingId: string;
}

export const UpcomingState = ({
  meetingId,
}: Props) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const startMeeting = useMutation(
    trpc.meetings.start.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.meetings.getOne.queryOptions({ id: meetingId }));
        toast.success("Meeting started successfully!");
      },
      onError: () => {
        toast.error("Failed to start meeting.");
      }
    })
  );

  return (
    <div className="bg-white rounded-lg px-4 py-5 flex flex-col gap-y-8 items-center justify-center">
      <EmptyState
        image="/upcoming.svg"
        title="Not started yet"
        description="Once you start this meeting, it will become active and you can join the call."
      />
      <div className="flex flex-col-reverse lg:flex-row lg:justify-center items-center gap-2 w-full">
        <Button 
          className="w-full lg:w-auto"
          onClick={() => startMeeting.mutate({ id: meetingId })}
          disabled={startMeeting.isPending}
        >
          <PlayIcon className="size-4" />
          {startMeeting.isPending ? "Starting..." : "Start Meeting"}
        </Button>
      </div>
    </div>
  )
}