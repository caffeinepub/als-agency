import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitLead() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      name,
      phone,
      gymName,
      email,
    }: {
      name: string;
      phone: string;
      gymName: string;
      email: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.submitLead(name, phone, gymName, email);
    },
  });
}
