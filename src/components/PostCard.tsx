import { formatDistanceToNow } from 'date-fns';
import type { LinkedInPost } from '../types';

interface PostCardProps {
  post: LinkedInPost;
}

function Avatar({
  initials,
  color,
  size = 'md',
}: {
  initials: string;
  color: string;
  size?: 'sm' | 'md';
}) {
  const sizeClasses = size === 'md' ? 'w-12 h-12 text-sm' : 'w-8 h-8 text-xs';
  return (
    <div
      className={`${sizeClasses} ${color} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm`}
    >
      {initials}
    </div>
  );
}

function StatPill({
  icon,
  count,
  label,
}: {
  icon: React.ReactNode;
  count: number;
  label: string;
}) {
  return (
    <span
      className="flex items-center gap-1 text-gray-500 text-xs"
      title={label}
    >
      {icon}
      {count.toLocaleString()}
    </span>
  );
}

export function PostCard({ post }: PostCardProps) {
  const { employee } = post;
  const timeAgo = formatDistanceToNow(new Date(post.publishedAt), {
    addSuffix: true,
  });

  return (
    <article className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Employee header */}
      <div className="flex items-start gap-3 mb-4">
        <Avatar initials={employee.initials} color={employee.avatarColor} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <a
                href={employee.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-900 text-sm hover:text-violet-600 transition-colors"
              >
                {employee.name}
              </a>
              <p className="text-xs text-gray-500 mt-0.5">{employee.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{timeAgo}</p>
            </div>
            <DepartmentBadge department={employee.department} />
          </div>
        </div>
      </div>

      {/* Post content */}
      <PostContent content={post.content} />

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {post.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs text-[#0A66C2] hover:underline cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-gray-100 mt-4 pt-3 flex items-center justify-between">
        {/* Stats */}
        <div className="flex items-center gap-4">
          <StatPill
            icon={
              <svg
                className="w-3.5 h-3.5 text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7.493 18.75c-.425 0-.82-.236-.975-.632A7.48 7.48 0 016 15.375c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75 2.25 2.25 0 012.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23h-.777zM2.331 10.977a11.969 11.969 0 00-.831 4.398 12 12 0 00.52 3.507c.26.85 1.084 1.368 1.973 1.368H4.9c.445 0 .72-.498.523-.898a8.963 8.963 0 01-.924-3.977c0-1.708.476-3.305 1.302-4.666.245-.403-.028-.959-.5-.959H4.25c-.832 0-1.612.453-1.918 1.227z" />
              </svg>
            }
            count={post.likes}
            label="Likes"
          />
          <StatPill
            icon={
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            }
            count={post.comments}
            label="Comments"
          />
          <StatPill
            icon={
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            }
            count={post.reposts}
            label="Reposts"
          />
        </div>

        {/* View on LinkedIn */}
        <a
          href={post.postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-[#0A66C2] hover:text-[#004182] font-medium transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          View post
        </a>
      </div>
    </article>
  );
}

function DepartmentBadge({ department }: { department: string }) {
  const colorMap: Record<string, string> = {
    Leadership: 'bg-rose-100 text-rose-700',
    Engineering: 'bg-blue-100 text-blue-700',
    Product: 'bg-violet-100 text-violet-700',
    Marketing: 'bg-amber-100 text-amber-700',
    Sales: 'bg-cyan-100 text-cyan-700',
    'Customer Success': 'bg-emerald-100 text-emerald-700',
  };
  const colorClass = colorMap[department] ?? 'bg-gray-100 text-gray-600';
  return (
    <span
      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${colorClass}`}
    >
      {department}
    </span>
  );
}

function PostContent({ content }: { content: string }) {
  const PREVIEW_LINES = 4;
  const lines = content.split('\n');
  const isLong = lines.length > PREVIEW_LINES;
  const [expanded, setExpanded] = React.useState(false);

  const displayContent =
    isLong && !expanded ? lines.slice(0, PREVIEW_LINES).join('\n') : content;

  return (
    <div>
      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
        {displayContent}
        {isLong && !expanded && '…'}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-violet-600 hover:text-violet-800 font-medium mt-1"
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}

// Need React import for useState in PostContent
import React from 'react';
