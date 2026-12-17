export type CharacterReaction = "projects" | "contact";

export const CharacterEvents = {
  trigger(reaction: CharacterReaction) {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("character:react", { detail: reaction })
    );
  },
};