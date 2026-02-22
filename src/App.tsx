import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { PostCard } from './components/PostCard';
import { StatsBar } from './components/StatsBar';
import { EmptyState } from './components/EmptyState';
import { mockPosts, employees } from './data/mockData';
import type { SortOption } from './types';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAndSortedPosts = useMemo(() => {
    let posts = [...mockPosts];

    // Filter by department
    if (selectedDepartment !== 'all') {
      posts = posts.filter(
        (p) => p.employee.department === selectedDepartment,
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.content.toLowerCase().includes(q) ||
          p.employee.name.toLowerCase().includes(q) ||
          p.employee.title.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    // Sort
    switch (sortOption) {
      case 'newest':
        posts.sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() -
            new Date(a.publishedAt).getTime(),
        );
        break;
      case 'oldest':
        posts.sort(
          (a, b) =>
            new Date(a.publishedAt).getTime() -
            new Date(b.publishedAt).getTime(),
        );
        break;
      case 'most-liked':
        posts.sort((a, b) => b.likes - a.likes);
        break;
      case 'most-comments':
        posts.sort((a, b) => b.comments - a.comments);
        break;
    }

    return posts;
  }, [selectedDepartment, sortOption, searchQuery]);

  const stats = useMemo(() => {
    const totalLikes = filteredAndSortedPosts.reduce(
      (sum, p) => sum + p.likes,
      0,
    );
    const totalComments = filteredAndSortedPosts.reduce(
      (sum, p) => sum + p.comments,
      0,
    );

    // Find top contributor by post count among filtered posts
    const postCounts: Record<string, number> = {};
    filteredAndSortedPosts.forEach((p) => {
      postCounts[p.employee.name] = (postCounts[p.employee.name] ?? 0) + 1;
    });
    const topEmployee =
      Object.entries(postCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ?? '—';

    return { totalLikes, totalComments, topEmployee };
  }, [filteredAndSortedPosts]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        postCount={mockPosts.length}
        employeeCount={employees.length}
      />
      <StatsBar
        totalPosts={filteredAndSortedPosts.length}
        totalLikes={stats.totalLikes}
        totalComments={stats.totalComments}
        topEmployee={stats.topEmployee}
      />
      <FilterBar
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        sortOption={sortOption}
        onSortChange={setSortOption}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="max-w-5xl mx-auto px-4 py-6">
        {filteredAndSortedPosts.length === 0 ? (
          <EmptyState query={searchQuery} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
            {filteredAndSortedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <footer className="text-center py-8 text-xs text-gray-400">
        Showing LinkedIn activity from AirOps employees &middot; Data refreshed
        daily
      </footer>
    </div>
  );
}
