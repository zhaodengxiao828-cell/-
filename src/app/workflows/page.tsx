"use client";

import React from "react";
import {
  Plus,
  Play,
  Pause,
  Clock,
  Webhook,
  Hand,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockWorkflows } from "@/data/mock-data";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

const triggerIcons: Record<string, React.ElementType> = {
  cron: Clock,
  webhook: Webhook,
  manual: Hand,
};

const statusConfig: Record<
  string,
  { label: string; variant: "success" | "warning" | "secondary" }
> = {
  active: { label: "運行中", variant: "success" },
  paused: { label: "已暫停", variant: "warning" },
  draft: { label: "草稿", variant: "secondary" },
};

export default function WorkflowsPage() {
  const { addToast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">自動化流程</h1>
          <p className="text-muted-foreground">
            低代碼工作流編排與任務調度平台
          </p>
        </div>
        <Link href="/workflows/editor">
          <Button>
            <Plus className="h-4 w-4" />
            新建流程
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockWorkflows.map((wf) => {
          const TriggerIcon = triggerIcons[wf.trigger] || Clock;
          const status = statusConfig[wf.status];
          return (
            <Card key={wf.id} className="group relative">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                      <TriggerIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{wf.name}</CardTitle>
                      <Badge variant={status.variant} className="mt-1">
                        {status.label}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href="/workflows/editor">編輯流程</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          addToast({
                            title: "流程已觸發",
                            description: `${wf.name} 手動觸發成功`,
                            variant: "success",
                          })
                        }
                      >
                        手動觸發
                      </DropdownMenuItem>
                      <DropdownMenuItem>查看歷史</DropdownMenuItem>
                      <DropdownMenuItem>複製流程</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardDescription>{wf.description}</CardDescription>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-md bg-muted p-2">
                    <p className="text-xs text-muted-foreground">觸發方式</p>
                    <p className="font-medium capitalize">
                      {wf.trigger === "cron" && `定時 (${wf.cronExpression})`}
                      {wf.trigger === "webhook" && "Webhook"}
                      {wf.trigger === "manual" && "手動"}
                    </p>
                  </div>
                  <div className="rounded-md bg-muted p-2">
                    <p className="text-xs text-muted-foreground">節點數</p>
                    <p className="font-medium">{wf.nodeCount} 個</p>
                  </div>
                  <div className="rounded-md bg-muted p-2">
                    <p className="text-xs text-muted-foreground">成功率</p>
                    <p className="font-medium">{wf.successRate}%</p>
                  </div>
                  <div className="rounded-md bg-muted p-2">
                    <p className="text-xs text-muted-foreground">最後執行</p>
                    <p className="font-medium text-xs">
                      {new Date(wf.lastRunAt).toLocaleString("zh-TW")}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 pt-1">
                  {wf.status === "active" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() =>
                        addToast({
                          title: "流程已暫停",
                          description: `${wf.name} 已暫停執行`,
                          variant: "success",
                        })
                      }
                    >
                      <Pause className="h-3 w-3" />
                      暫停
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() =>
                        addToast({
                          title: "流程已啟動",
                          description: `${wf.name} 已開始執行`,
                          variant: "success",
                        })
                      }
                    >
                      <Play className="h-3 w-3" />
                      啟動
                    </Button>
                  )}
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <Link href="/workflows/editor">編輯</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
