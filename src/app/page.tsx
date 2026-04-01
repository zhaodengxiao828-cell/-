"use client";

import React from "react";
import {
  Activity,
  Zap,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockApis, mockWorkflows } from "@/data/mock-data";

const stats = [
  {
    title: "API 總數",
    value: "10",
    change: "+2",
    trend: "up" as const,
    icon: Zap,
    description: "本月新增",
  },
  {
    title: "平均成功率",
    value: "98.4%",
    change: "+0.3%",
    trend: "up" as const,
    icon: CheckCircle2,
    description: "較上週",
  },
  {
    title: "今日調用次數",
    value: "200K+",
    change: "+12%",
    trend: "up" as const,
    icon: Activity,
    description: "較昨日同期",
  },
  {
    title: "平均延遲",
    value: "256ms",
    change: "-18ms",
    trend: "down" as const,
    icon: Clock,
    description: "較上週",
  },
];

export default function DashboardPage() {
  const activeApis = mockApis.filter((a) => a.status === "active");
  const activeWorkflows = mockWorkflows.filter((w) => w.status === "active");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">概覽</h1>
        <p className="text-muted-foreground">
          系統運行狀態與關鍵指標一覽
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-emerald-500" />
                )}
                <span className="text-emerald-500">{stat.change}</span>
                <span>{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">系統健康度</CardTitle>
            <CardDescription>各 API 端點即時狀態</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeApis.slice(0, 6).map((api) => (
                <div
                  key={api.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        api.successRate >= 99
                          ? "bg-emerald-500"
                          : api.successRate >= 95
                          ? "bg-amber-500"
                          : "bg-red-500"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium">{api.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {api.endpoint}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-medium">{api.successRate}%</p>
                      <p className="text-xs text-muted-foreground">
                        {api.avgLatency}ms
                      </p>
                    </div>
                    <Badge
                      variant={
                        api.successRate >= 99
                          ? "success"
                          : api.successRate >= 95
                          ? "warning"
                          : "destructive"
                      }
                    >
                      {api.successRate >= 99
                        ? "健康"
                        : api.successRate >= 95
                        ? "警告"
                        : "異常"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">活躍工作流</CardTitle>
            <CardDescription>正在運行的自動化流程</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeWorkflows.map((wf) => (
                <div
                  key={wf.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{wf.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {wf.trigger === "cron"
                          ? `排程: ${wf.cronExpression}`
                          : `觸發: ${wf.trigger}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-medium">{wf.successRate}%</p>
                      <p className="text-xs text-muted-foreground">
                        {wf.nodeCount} 節點
                      </p>
                    </div>
                    <Badge variant="success">運行中</Badge>
                  </div>
                </div>
              ))}

              <div className="mt-4 rounded-lg bg-muted/50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">今日流程執行</span>
                  <span className="font-semibold">1,247 次</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">成功率</span>
                  <span className="font-semibold text-emerald-500">99.2%</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">平均執行耗時</span>
                  <span className="font-semibold">3.2s</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">API 調用趨勢</CardTitle>
          <CardDescription>過去 24 小時的調用量分佈</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-40 items-end gap-1">
            {Array.from({ length: 24 }, (_, i) => {
              const height = 20 + Math.random() * 80;
              const isCurrentHour = i === 9;
              return (
                <div
                  key={i}
                  className="flex flex-1 flex-col items-center gap-1"
                >
                  <div
                    className={`w-full rounded-sm transition-colors ${
                      isCurrentHour
                        ? "bg-primary"
                        : "bg-primary/20 hover:bg-primary/40"
                    }`}
                    style={{ height: `${height}%` }}
                  />
                  {i % 4 === 0 && (
                    <span className="text-[10px] text-muted-foreground">
                      {i}:00
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
