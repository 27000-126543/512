// @ts-nocheck
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Table, Column } from '@/components/ui/Table'
import { Select } from '@/components/ui/Select'
import { mockUsers } from '@/mock/users'
import { ROLE_LABELS } from '@/types/user'
import type { User, UserRole } from '@/types/user'
import { Shield, UserPlus } from 'lucide-react'

interface UserRow extends User {
  roleLabel: string
}

export default function Permissions() {
  const columns: Column<UserRow>[] = [
    {
      key: 'name',
      title: '姓名',
      render: (_value, record) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
            {record.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-gray-900">{record.name}</p>
            <p className="text-xs text-gray-500">{record.email || ''}</p>
          </div>
        </div>
      ),
    },
    { key: 'username', title: '用户名', render: (_v, r) => r.username },
    {
      key: 'role',
      title: '角色',
      render: (_v, r) => <span className="badge-primary">{ROLE_LABELS[r.role] || r.role}</span>,
    },
    { key: 'region', title: '管理区域', render: (_v, r) => r.region || '-' },
    {
      key: 'status',
      title: '状态',
      render: (_v, r) =>
        r.status === 'active' ? (
          <span className="badge-success">启用</span>
        ) : (
          <span className="badge-danger">禁用</span>
        ),
    },
    {
      key: 'actions',
      title: '操作',
      render: () => (
        <div className="flex gap-1">
          <button
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            title="编辑角色"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-500"
            >
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            title="删除"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-danger-500"
            >
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      ),
    },
  ]

  const data: UserRow[] = mockUsers.map((u) => ({
    ...u,
    roleLabel: ROLE_LABELS[u.role as UserRole] || u.role,
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">权限管理</h1>
          <p className="text-sm text-gray-500 mt-1">用户管理、角色分配、数据范围配置</p>
        </div>
        <Button leftIcon={<UserPlus className="h-4 w-4" />}>添加用户</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">总部运营总监</p>
                <p className="text-xl font-bold text-gray-900">
                  {mockUsers.filter((u) => u.role === 'director').length} 人
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-secondary-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-secondary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">区域经理</p>
                <p className="text-xl font-bold text-gray-900">
                  {mockUsers.filter((u) => u.role === 'manager').length} 人
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-success-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-success-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">运维组长</p>
                <p className="text-xl font-bold text-gray-900">
                  {mockUsers.filter((u) => u.role === 'leader').length} 人
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gray-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">运维调度员</p>
                <p className="text-xl font-bold text-gray-900">
                  {mockUsers.filter((u) => u.role === 'dispatcher').length} 人
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>用户列表</CardTitle>
          <div className="flex gap-2">
            <Select
              options={[
                { value: 'all', label: '全部角色' },
                { value: 'director', label: '总部运营总监' },
                { value: 'manager', label: '区域经理' },
                { value: 'leader', label: '运维组长' },
                { value: 'dispatcher', label: '运维调度员' },
              ]}
              className="w-40"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table<UserRow> columns={columns} data={data} rowKey="id" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>角色权限说明</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">功能模块</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-500">总部运营总监</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-500">区域经理</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-500">运维组长</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-500">运维调度员</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: '核心看板', roles: ['director', 'manager', 'leader', 'dispatcher'] },
                  { name: '实时监控', roles: ['director', 'manager', 'leader', 'dispatcher'] },
                  { name: '预警管理', roles: ['director', 'manager', 'leader', 'dispatcher'] },
                  { name: '发电预测', roles: ['director', 'manager', 'leader'] },
                  { name: '运维报告', roles: ['director', 'manager'] },
                  { name: '权限管理', roles: ['director'] },
                ].map((item) => (
                  <tr key={item.name} className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-900">{item.name}</td>
                    {(['director', 'manager', 'leader', 'dispatcher'] as const).map((role) => (
                      <td key={role} className="py-3 px-4 text-center">
                        {item.roles.includes(role) ? (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success-100 text-success-600">
                            ✓
                          </span>
                        ) : (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                            ✕
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
