export const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 rounded-2xl w-fit animate-fade-in">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-[bounce_1.4s_ease-in-out_infinite]" />
        <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-[bounce_1.4s_ease-in-out_0.2s_infinite]" />
        <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-[bounce_1.4s_ease-in-out_0.4s_infinite]" />
      </div>
    </div>
  );
};
