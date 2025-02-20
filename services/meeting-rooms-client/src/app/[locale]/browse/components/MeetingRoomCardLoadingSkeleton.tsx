export const MeetingRoomCardLoadingSkeleton = () => {
  return (
    <div>
      <div className="w-full group aspect-[3/4] bg-nebula-100 animate-pulse rounded" />
      <div className="flex justify-between gap-12 mt-4">
        <div className="w-full h-6 bg-nebula-100 animate-pulse rounded-lg" />
        <div>
          <div className="w-8 h-8 bg-nebula-100 animate-pulse rounded-full" />
        </div>
      </div>
      <div className="mt-2 w-[140px] h-3.5 bg-nebula-100 animate-pulse rounded-sm" />
      <div className="mt-4 w-[316px] h-4 bg-nebula-100 animate-pulse rounded-sm" />
      <div className="mt-3 w-64 h-4 bg-nebula-100 animate-pulse rounded-sm" />
      <div className="mt-3 w-[70px] h-3.5 bg-nebula-100 animate-pulse rounded-sm" />
    </div>
  );
};
