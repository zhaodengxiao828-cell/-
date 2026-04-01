"use client";

import React from "react";
import {
  Plus,
  MoreHorizontal,
  Copy,
  ExternalLink,
  UserPlus,
  Package,
  RefreshCw,
  ShieldAlert,
  FileText,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { mockSkills } from "@/data/mock-data";
import { useToast } from "@/components/ui/toast";

const skillIcons: Record<string, React.ElementType> = {
  UserPlus,
  Package,
  RefreshCw,
  ShieldAlert,
  FileText,
  Bell,
};

export default function SkillsPage() {
  const { addToast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">技能中心</h1>
          <p className="text-muted-foreground">
            將 API 調用和邏輯封裝為標準 Skill，供 LLM Agent 或服務調用
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" />
              創建技能
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>創建新技能</DialogTitle>
              <DialogDescription>
                配置技能的基本信息、輸入參數和輸出映射
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>技能名稱</Label>
                <Input placeholder="例如：Customer Onboarding" />
              </div>
              <div className="space-y-2">
                <Label>描述</Label>
                <Textarea
                  placeholder="描述此技能的功能和用途..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>輸入參數 (JSON Schema)</Label>
                <Textarea
                  placeholder='{"name": "string", "email": "string"}'
                  rows={4}
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label>輸出結果映射</Label>
                <Textarea
                  placeholder='{"userId": "$.auth.userId"}'
                  rows={3}
                  className="font-mono text-sm"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={() =>
                  addToast({
                    title: "技能已創建",
                    description: "新技能已保存為草稿",
                    variant: "success",
                  })
                }
              >
                創建技能
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">全部 ({mockSkills.length})</TabsTrigger>
          <TabsTrigger value="published">
            已發佈 ({mockSkills.filter((s) => s.status === "published").length})
          </TabsTrigger>
          <TabsTrigger value="draft">
            草稿 ({mockSkills.filter((s) => s.status === "draft").length})
          </TabsTrigger>
        </TabsList>

        {["all", "published", "draft"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mockSkills
                .filter(
                  (skill) => tab === "all" || skill.status === tab
                )
                .map((skill) => {
                  const Icon = skillIcons[skill.icon] || FileText;
                  return (
                    <Card key={skill.id} className="group">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-base">
                                {skill.name}
                              </CardTitle>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge
                                  variant={
                                    skill.status === "published"
                                      ? "success"
                                      : "secondary"
                                  }
                                >
                                  {skill.status === "published"
                                    ? "已發佈"
                                    : "草稿"}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {skill.apiCount} 個 API
                                </span>
                              </div>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <ExternalLink className="h-4 w-4" />
                                查看詳情
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  addToast({
                                    title: "已複製",
                                    description: "Skill ID 已複製到剪貼板",
                                    variant: "success",
                                  })
                                }
                              >
                                <Copy className="h-4 w-4" />
                                複製 ID
                              </DropdownMenuItem>
                              <DropdownMenuItem>編輯技能</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="mb-3">
                          {skill.description}
                        </CardDescription>

                        <div className="space-y-2">
                          <div>
                            <p className="text-xs font-medium text-muted-foreground mb-1">
                              輸入參數
                            </p>
                            <pre className="rounded-md bg-muted p-2 text-[11px] font-mono overflow-x-auto">
                              {skill.inputSchema}
                            </pre>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-muted-foreground mb-1">
                              輸出映射
                            </p>
                            <pre className="rounded-md bg-muted p-2 text-[11px] font-mono overflow-x-auto">
                              {skill.outputMapping}
                            </pre>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="border-t pt-3">
                        <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                          <span>調用次數: {skill.usageCount.toLocaleString()}</span>
                          <span>創建於 {skill.createdAt}</span>
                        </div>
                      </CardFooter>
                    </Card>
                  );
                })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
