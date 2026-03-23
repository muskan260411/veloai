"use client";

import Link from "next/link"
import { VideoIcon, CheckCircle2 } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useTRPC } from "@/trpc/client"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/empty-state"

interface Props {
  meetingId: string;
}

export const ActiveState = ({
  meetingId,
}: Props) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const completeMeeting = useMutation(
    trpc.meetings.complete.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.meetings.getOne.queryOptions({ id: meetingId }));
        toast.success("Meeting completed. AI is processing the transcript...");
      },
      onError: () => {
        toast.error("Failed to complete meeting. AI requires a transcript to be ready.");
      }
    })
  );

  return (
    <div className="bg-white rounded-lg px-4 py-5 flex flex-col gap-y-8 items-center justify-center">
      <EmptyState
        image="/upcoming.svg"
        title="Meeting is active"
        description="Meeting will end once all participants have left. You can also manually complete it below to trigger AI processing."
      />
      <div className="flex flex-col-reverse lg:flex-row lg:justify-center items-center gap-2 w-full">
        <Button
          variant="outline"
          className="w-full lg:w-auto"
          onClick={() => completeMeeting.mutate({ id: meetingId })}
          disabled={completeMeeting.isPending}
        >
          <CheckCircle2 className="size-4" />
          {completeMeeting.isPending ? "Processing..." : "Complete & Process AI"}
        </Button>
        <Button asChild className="w-full lg:w-auto">
          <Link href={`/call/${meetingId}`}>
            <VideoIcon />
            Join meeting
          </Link>
        </Button>
      </div>
    </div>
  )
}