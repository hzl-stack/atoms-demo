'use client'

import { useState } from 'react'
import Link from 'next/link'

type Team = {
  id: number;
  name: string;
  description: string;
  memberCount: number;
  projectCount: number;
}

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([
    {
      id: 1,
      name: '前端团队',
      description: '负责用户界面和交互设计',
      memberCount: 5,
      projectCount: 3
    },
    {
      id: 2,
      name: '后端团队',
      description: '负责服务器和数据库设计',
      memberCount: 4,
      projectCount: 2
    },
    {
      id: 3,
      name: '全栈团队',
      description: '全栈开发团队',
      memberCount: 7,
      projectCount: 5
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamDescription, setNewTeamDescription] = useState('');

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTeamName.trim()) return;

    const newTeam: Team = {
      id: teams.length + 1,
      name: newTeamName,
      description: newTeamDescription,
      memberCount: 1,
      projectCount: 0
    };

    setTeams([...teams, newTeam]);
    setNewTeamName('');
    setNewTeamDescription('');
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="container mx-auto py-8 px-4">
        {/* 头部 */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link
              href="/"
              className="flex items-center text-lg font-semibold text-black dark:text-white mb-4"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              返回首页
            </Link>
            <h1 className="text-2xl font-bold text-black dark:text-white">我的团队</h1>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
          >
            创建新团队
          </button>
        </div>

        {/* 团队列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <div
              key={team.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-900"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2 text-black dark:text-white">{team.name}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{team.description}</p>
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>{team.memberCount} 成员</span>
                  <span>{team.projectCount} 项目</span>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-6 py-4">
                <Link
                  href={`/teams/${team.id}`}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                >
                  查看详情
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 创建团队模态框 */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg w-full max-w-md">
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-black dark:text-white">创建新团队</h3>
              <form onSubmit={handleCreateTeam}>
                <div className="mb-4">
                  <label htmlFor="teamName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    团队名称
                  </label>
                  <input
                    type="text"
                    id="teamName"
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-black dark:text-white"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="teamDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    团队描述
                  </label>
                  <textarea
                    id="teamDescription"
                    value={newTeamDescription}
                    onChange={(e) => setNewTeamDescription(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-black dark:text-white"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    创建
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}