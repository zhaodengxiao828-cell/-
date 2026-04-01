"use client";

import React from "react";
import {
  Shield,
  Key,
  Lock,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/toast";

export default function AuthRulesPage() {
  const { addToast } = useToast();
  const [connectivityStatus, setConnectivityStatus] = React.useState<
    "idle" | "testing" | "success" | "error"
  >("idle");

  const handleConnectivityTest = () => {
    setConnectivityStatus("testing");
    setTimeout(() => {
      setConnectivityStatus("success");
      addToast({
        title: "連通性檢測通過",
        description: "所有鑑權端點回應正常",
        variant: "success",
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">鑑權與調用規則</h1>
        <p className="text-muted-foreground">
          管理 API 鑑權模式、限流規則和重試策略
        </p>
      </div>

      <Tabs defaultValue="credentials" className="space-y-4">
        <TabsList>
          <TabsTrigger value="credentials">憑證管理</TabsTrigger>
          <TabsTrigger value="rate-limiting">限流規則</TabsTrigger>
          <TabsTrigger value="retry">重試機制</TabsTrigger>
        </TabsList>

        <TabsContent value="credentials">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  <CardTitle className="text-base">API Key 鑑權</CardTitle>
                </div>
                <CardDescription>
                  使用 API Key 進行請求鑑權
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>API Key</Label>
                  <Input
                    type="password"
                    defaultValue="your-api-key-here"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Header 名稱</Label>
                  <Input defaultValue="X-API-Key" className="font-mono" />
                </div>
                <div className="flex items-center justify-between">
                  <Label>啟用</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  <CardTitle className="text-base">OAuth 2.0</CardTitle>
                </div>
                <CardDescription>
                  OAuth 2.0 客戶端憑證授權
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Client ID</Label>
                  <Input
                    type="password"
                    defaultValue="client_abc123"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Client Secret</Label>
                  <Input
                    type="password"
                    defaultValue="secret_xyz789"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Token 端點</Label>
                  <Input
                    defaultValue="https://auth.example.com/oauth/token"
                    className="font-mono text-sm"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>啟用</Label>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  <CardTitle className="text-base">Bearer Token</CardTitle>
                </div>
                <CardDescription>
                  JWT Bearer Token 鑑權
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Token</Label>
                  <Input
                    type="password"
                    defaultValue="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Token 過期時間</Label>
                  <Select defaultValue="3600">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="900">15 分鐘</SelectItem>
                      <SelectItem value="3600">1 小時</SelectItem>
                      <SelectItem value="86400">24 小時</SelectItem>
                      <SelectItem value="604800">7 天</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label>自動刷新 Token</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col items-center justify-center border-dashed">
              <CardContent className="flex flex-col items-center gap-3 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed">
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">新增鑑權方式</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    addToast({
                      title: "新增鑑權",
                      description: "功能開發中，敬請期待",
                    })
                  }
                >
                  新增
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-4">
            <CardContent className="flex items-center justify-between pt-6">
              <div className="flex items-center gap-3">
                {connectivityStatus === "success" ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : connectivityStatus === "error" ? (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <RefreshCw
                    className={`h-5 w-5 text-muted-foreground ${
                      connectivityStatus === "testing" ? "animate-spin" : ""
                    }`}
                  />
                )}
                <div>
                  <p className="text-sm font-medium">連通性檢測</p>
                  <p className="text-xs text-muted-foreground">
                    {connectivityStatus === "idle" && "點擊按鈕測試所有鑑權端點"}
                    {connectivityStatus === "testing" && "正在檢測中..."}
                    {connectivityStatus === "success" && "所有端點連通正常"}
                    {connectivityStatus === "error" && "部分端點連通異常"}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={handleConnectivityTest}
                disabled={connectivityStatus === "testing"}
              >
                {connectivityStatus === "testing" ? "檢測中..." : "檢測連通性"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rate-limiting">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">限流規則配置</CardTitle>
              <CardDescription>
                設定 API 調用頻率限制，防止濫用
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">每秒限制 (RPS)</Label>
                    <Badge variant="secondary">全域</Badge>
                  </div>
                  <Input type="number" defaultValue="100" />
                </div>
                <div className="rounded-lg border p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">每分鐘限制</Label>
                    <Badge variant="secondary">全域</Badge>
                  </div>
                  <Input type="number" defaultValue="5000" />
                </div>
                <div className="rounded-lg border p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">每小時限制</Label>
                    <Badge variant="secondary">全域</Badge>
                  </div>
                  <Input type="number" defaultValue="100000" />
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">滑動窗口限流</p>
                  <p className="text-sm text-muted-foreground">
                    使用滑動窗口演算法代替固定窗口
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">IP 限流</p>
                  <p className="text-sm text-muted-foreground">
                    基於 IP 位址進行額外的頻率限制
                  </p>
                </div>
                <Switch />
              </div>

              <Button
                onClick={() =>
                  addToast({
                    title: "儲存成功",
                    description: "限流規則已更新",
                    variant: "success",
                  })
                }
              >
                儲存規則
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="retry">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">重試策略配置</CardTitle>
              <CardDescription>
                當 API 調用失敗時的自動重試策略
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>最大重試次數</Label>
                  <Input type="number" defaultValue="3" />
                </div>
                <div className="space-y-2">
                  <Label>初始重試延遲 (ms)</Label>
                  <Input type="number" defaultValue="1000" />
                </div>
                <div className="space-y-2">
                  <Label>最大重試延遲 (ms)</Label>
                  <Input type="number" defaultValue="30000" />
                </div>
                <div className="space-y-2">
                  <Label>退避策略</Label>
                  <Select defaultValue="exponential">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exponential">指數退避</SelectItem>
                      <SelectItem value="linear">線性退避</SelectItem>
                      <SelectItem value="fixed">固定間隔</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div>
                <Label className="mb-2 block">重試條件（HTTP 狀態碼）</Label>
                <div className="flex flex-wrap gap-2">
                  {[408, 429, 500, 502, 503, 504].map((code) => (
                    <Badge key={code} variant="outline" className="cursor-pointer">
                      {code}
                    </Badge>
                  ))}
                  <Button variant="ghost" size="sm" className="h-6 text-xs">
                    + 新增
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Circuit Breaker</p>
                  <p className="text-sm text-muted-foreground">
                    連續失敗超過閾值時自動斷路
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <Button
                onClick={() =>
                  addToast({
                    title: "儲存成功",
                    description: "重試策略已更新",
                    variant: "success",
                  })
                }
              >
                儲存策略
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
