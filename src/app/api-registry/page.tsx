"use client";

import React from "react";
import Link from "next/link";
import { Search, Filter, Plus, MoreHorizontal, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockApis, type ApiEntry } from "@/data/mock-data";
import { useToast } from "@/components/ui/toast";

const methodColors: Record<string, string> = {
  GET: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  POST: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  PUT: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  DELETE: "bg-red-500/15 text-red-600 dark:text-red-400",
  PATCH: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
};

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "destructive" }> = {
  active: { label: "活躍", variant: "success" },
  maintenance: { label: "維護中", variant: "warning" },
  deprecated: { label: "已棄用", variant: "destructive" },
};

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);

  if (diffMins < 60) return `${diffMins} 分鐘前`;
  if (diffHours < 24) return `${diffHours} 小時前`;
  return date.toLocaleDateString("zh-TW");
}

export default function ApiRegistryPage() {
  const { addToast } = useToast();
  const [search, setSearch] = React.useState("");
  const [methodFilter, setMethodFilter] = React.useState<string>("all");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");

  const filteredApis = mockApis.filter((api) => {
    const matchesSearch =
      api.name.toLowerCase().includes(search.toLowerCase()) ||
      api.endpoint.toLowerCase().includes(search.toLowerCase()) ||
      api.owner.toLowerCase().includes(search.toLowerCase());
    const matchesMethod = methodFilter === "all" || api.method === methodFilter;
    const matchesStatus = statusFilter === "all" || api.status === statusFilter;
    return matchesSearch && matchesMethod && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">API 列表庫</h1>
          <p className="text-muted-foreground">
            管理和查看所有已註冊的 API 端點
          </p>
        </div>
        <Button
          onClick={() =>
            addToast({
              title: "新增 API",
              description: "功能開發中，敬請期待",
            })
          }
        >
          <Plus className="h-4 w-4" />
          新增 API
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索 API 名稱、端點或負責人..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="w-[110px] h-8 text-xs">
                  <SelectValue placeholder="請求方法" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部方法</SelectItem>
                  <SelectItem value="GET">GET</SelectItem>
                  <SelectItem value="POST">POST</SelectItem>
                  <SelectItem value="PUT">PUT</SelectItem>
                  <SelectItem value="DELETE">DELETE</SelectItem>
                  <SelectItem value="PATCH">PATCH</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[110px] h-8 text-xs">
                  <SelectValue placeholder="狀態" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部狀態</SelectItem>
                  <SelectItem value="active">活躍</SelectItem>
                  <SelectItem value="maintenance">維護中</SelectItem>
                  <SelectItem value="deprecated">已棄用</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>API 名稱</TableHead>
                <TableHead>端點</TableHead>
                <TableHead>方法</TableHead>
                <TableHead>狀態</TableHead>
                <TableHead>負責人</TableHead>
                <TableHead>成功率</TableHead>
                <TableHead>最後調用</TableHead>
                <TableHead className="w-[50px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApis.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                    未找到匹配的 API
                  </TableCell>
                </TableRow>
              ) : (
                filteredApis.map((api) => (
                  <TableRow key={api.id} className="cursor-pointer">
                    <TableCell>
                      <Link
                        href={`/api-registry/${api.id}`}
                        className="font-medium hover:underline"
                      >
                        {api.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                        {api.endpoint}
                      </code>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${
                          methodColors[api.method]
                        }`}
                      >
                        {api.method}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusConfig[api.status].variant}>
                        {statusConfig[api.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{api.owner}</TableCell>
                    <TableCell>
                      <span
                        className={`text-sm font-medium ${
                          api.successRate >= 99
                            ? "text-emerald-600 dark:text-emerald-400"
                            : api.successRate >= 95
                            ? "text-amber-600 dark:text-amber-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {api.successRate}%
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(api.lastCalledAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/api-registry/${api.id}`}>
                              <ExternalLink className="h-4 w-4" />
                              查看詳情
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              addToast({
                                title: "已複製",
                                description: `端點 ${api.endpoint} 已複製到剪貼板`,
                                variant: "success",
                              })
                            }
                          >
                            複製端點
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              addToast({
                                title: "測試發送中",
                                description: `正在測試 ${api.name}...`,
                              })
                            }
                          >
                            快速測試
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>共 {filteredApis.length} 個 API</p>
        <p>最近更新: 2026-04-01 09:10 UTC</p>
      </div>
    </div>
  );
}
