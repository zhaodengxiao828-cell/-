"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Copy,
  Play,
  Shield,
  Clock,
  Activity,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { mockApis } from "@/data/mock-data";
import { useToast } from "@/components/ui/toast";

const authTypeLabels: Record<string, string> = {
  api_key: "API Key",
  oauth2: "OAuth 2.0",
  bearer: "Bearer Token",
  none: "無鑑權",
};

export default function ApiDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast } = useToast();
  const [testResult, setTestResult] = React.useState<string | null>(null);
  const [testing, setTesting] = React.useState(false);

  const api = mockApis.find((a) => a.id === params.id);

  if (!api) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">API 不存在</p>
      </div>
    );
  }

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    await new Promise((r) => setTimeout(r, 1500));
    const mockResponse = {
      status: 200,
      latency: `${api.avgLatency}ms`,
      body: {
        success: true,
        message: "Request completed successfully",
        data: { id: "sample-123", timestamp: new Date().toISOString() },
      },
    };
    setTestResult(JSON.stringify(mockResponse, null, 2));
    setTesting(false);
    addToast({
      title: "測試完成",
      description: `${api.name} 回應正常 (${api.avgLatency}ms)`,
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">{api.name}</h1>
            <Badge
              variant={
                api.status === "active"
                  ? "success"
                  : api.status === "maintenance"
                  ? "warning"
                  : "destructive"
              }
            >
              {api.status === "active"
                ? "活躍"
                : api.status === "maintenance"
                ? "維護中"
                : "已棄用"}
            </Badge>
          </div>
          <p className="text-muted-foreground">{api.description}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Activity className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">成功率</p>
              <p className="text-lg font-bold">{api.successRate}%</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">平均延遲</p>
              <p className="text-lg font-bold">{api.avgLatency}ms</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Send className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">今日調用</p>
              <p className="text-lg font-bold">{api.callsToday.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Shield className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">鑑權方式</p>
              <p className="text-lg font-bold">{authTypeLabels[api.authType]}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="docs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="docs">接口文檔</TabsTrigger>
          <TabsTrigger value="test">測試工具</TabsTrigger>
          <TabsTrigger value="auth">鑑權配置</TabsTrigger>
        </TabsList>

        <TabsContent value="docs">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">接口說明</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${
                    api.method === "GET"
                      ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                      : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  {api.method}
                </span>
                <code className="flex-1 rounded-md bg-muted px-3 py-1.5 text-sm font-mono">
                  {api.endpoint}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() =>
                    addToast({
                      title: "已複製",
                      description: "端點已複製到剪貼板",
                      variant: "success",
                    })
                  }
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>

              <Separator />

              <div>
                <h3 className="mb-2 font-medium">描述</h3>
                <p className="text-sm text-muted-foreground">{api.description}</p>
              </div>

              <div>
                <h3 className="mb-2 font-medium">請求標頭</h3>
                <div className="rounded-md bg-muted p-3 font-mono text-sm">
                  <p>Content-Type: application/json</p>
                  <p>Authorization: {authTypeLabels[api.authType]} ••••••••</p>
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-medium">請求體範例</h3>
                <pre className="rounded-md bg-muted p-3 font-mono text-sm overflow-x-auto">
{`{
  "example_field": "value",
  "timestamp": "${new Date().toISOString()}"
}`}
                </pre>
              </div>

              <div>
                <h3 className="mb-2 font-medium">回應範例</h3>
                <pre className="rounded-md bg-muted p-3 font-mono text-sm overflow-x-auto">
{`{
  "success": true,
  "data": {
    "id": "sample-123",
    "created_at": "${new Date().toISOString()}"
  },
  "meta": {
    "request_id": "req_abc123def456"
  }
}`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="test">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">API 測試工具</CardTitle>
              <CardDescription>
                在此直接發送測試請求並查看回應
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Select defaultValue={api.method}>
                  <SelectTrigger className="w-[100px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GET">GET</SelectItem>
                    <SelectItem value="POST">POST</SelectItem>
                    <SelectItem value="PUT">PUT</SelectItem>
                    <SelectItem value="DELETE">DELETE</SelectItem>
                  </SelectContent>
                </Select>
                <Input defaultValue={api.endpoint} className="font-mono text-sm" />
                <Button onClick={handleTest} disabled={testing}>
                  {testing ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      測試中
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      發送
                    </>
                  )}
                </Button>
              </div>

              <div>
                <Label className="mb-2 block">請求標頭</Label>
                <Textarea
                  rows={3}
                  defaultValue={`Content-Type: application/json\nAuthorization: Bearer <your-token>`}
                  className="font-mono text-sm"
                />
              </div>

              <div>
                <Label className="mb-2 block">請求體 (JSON)</Label>
                <Textarea
                  rows={5}
                  defaultValue={`{\n  "key": "value"\n}`}
                  className="font-mono text-sm"
                />
              </div>

              {testResult && (
                <div>
                  <Label className="mb-2 block">回應結果</Label>
                  <pre className="rounded-md bg-muted p-4 font-mono text-sm overflow-x-auto max-h-80">
                    {testResult}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auth">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">鑑權與調用規則</CardTitle>
              <CardDescription>配置 API 鑑權模式和限流策略</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>鑑權模式</Label>
                  <Select defaultValue={api.authType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="api_key">API Key</SelectItem>
                      <SelectItem value="oauth2">OAuth 2.0</SelectItem>
                      <SelectItem value="bearer">Bearer Token</SelectItem>
                      <SelectItem value="none">無鑑權</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Secret Key</Label>
                  <Input type="password" defaultValue="sk_live_xxxxxxxxxxxx" className="font-mono" />
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="mb-3 font-medium">限流規則 (Rate Limiting)</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label>每分鐘限制</Label>
                    <Input type="number" defaultValue="1000" />
                  </div>
                  <div className="space-y-2">
                    <Label>每小時限制</Label>
                    <Input type="number" defaultValue="50000" />
                  </div>
                  <div className="space-y-2">
                    <Label>每日限制</Label>
                    <Input type="number" defaultValue="1000000" />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="mb-3 font-medium">重試機制</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label>最大重試次數</Label>
                    <Input type="number" defaultValue="3" />
                  </div>
                  <div className="space-y-2">
                    <Label>重試間隔 (ms)</Label>
                    <Input type="number" defaultValue="1000" />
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
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() =>
                    addToast({
                      title: "儲存成功",
                      description: "鑑權配置已更新",
                      variant: "success",
                    })
                  }
                >
                  儲存配置
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    addToast({
                      title: "連通性檢測",
                      description: "正在檢測 API 連通性...",
                    });
                    setTimeout(() => {
                      addToast({
                        title: "檢測通過",
                        description: "API 連通正常，回應時間 120ms",
                        variant: "success",
                      });
                    }, 2000);
                  }}
                >
                  檢測連通性
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
