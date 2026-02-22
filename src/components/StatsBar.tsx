interface StatsBarProps {
  totalPosts: number;
  totalLikes: number;
  totalComments: number;
  topEmployee: string;
}

export function StatsBar({
  totalPosts,
  totalLikes,
  totalComments,
  topEmployee,
}: StatsBarProps) {
  return (
    <div className="bg-gradient-to-r from-violet-600 to-violet-800 text-white">
      <div className="max-w-5xl mx-auto px-4 py-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <Stat label="Posts Shown" value={totalPosts.toString()} />
          <Stat label="Total Likes" value={totalLikes.toLocaleString()} />
          <Stat label="Total Comments" value={totalComments.toLocaleString()} />
          <Stat label="Top Contributor" value={topEmployee} small />
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  small,
}: {
  label: string;
  value: string;
  small?: boolean;
}) {
  return (
    <div>
      <p className={`font-bold ${small ? 'text-sm' : 'text-xl'} leading-tight`}>
        {value}
      </p>
      <p className="text-violet-200 text-xs mt-0.5">{label}</p>
    </div>
  );
}
