"use client";

import React from "react";
import {
  Search,
  Filter,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Download,
} from "lucide-react";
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockLogs, type LogEntry } from "@/data/mock-data";
import { useToast } from "@/components/ui/toast";

const levelConfig: Record<
  string,
  { icon: React.ElementType; color: string; label: string }
> = {
  info: { icon: CheckCircle2, color: "text-emerald-500", label: "正常" },
  warning: { icon: AlertTriangle, color: "text-amber-500", label: "警告" },
  error: { icon: AlertCircle, color: "text-red-500", label: "錯誤" },
};

const statusCodeColor = (code: number) => {
  if (code >= 200 && code < 300) return "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10";
  if (code >= 300 && code < 400) return "text-blue-600 dark:text-blue-400 bg-blue-500/10";
  if (code >= 400 && code < 500) return "text-amber-600 dark:text-amber-400 bg-amber-500/10";
  return "text-red-600 dark:text-red-400 bg-red-500/10";
};

export default function LogsPage() {
  const { addToast } = useToast();
  const [search, setSearch] = React.useState("");
  const [levelFilter, setLevelFilter] = React.useState("all");
  const [autoRefresh, setAutoRefresh] = React.useState(false);

  const filteredLogs = mockLogs.filter((log) => {
    const matchesSearch =
      log.apiName.toLowerCase().includes(search.toLowerCase()) ||
      log.endpoint.toLowerCase().includes(search.toLowerCase()) ||
      log.caller.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = levelFilter === "all" || log.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  const errorCount = mockLogs.filter((l) => l.level === "error").length;
  const warningCount = mockLogs.filter((l) => l.level === "warning").length;
  const avgLatency = Math.round(
    mockLogs.reduce((sum, l) => sum + l.latency, 0) / mockLogs.length
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">日誌與監控</h1>
          <p className="text-muted-foreground">
            即時查看 API 調用日誌和系統監控數據
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={autoRefresh ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setAutoRefresh(!autoRefresh);
              addToast({
                title: autoRefresh ? "自動刷新已關閉" : "自動刷新已開啟",
                description: autoRefresh
                  ? "日誌將不再自動更新"
                  : "日誌將每 5 秒自動更新",
                variant: "success",
              });
            }}
          >
            <RefreshCw className={`h-3 w-3 ${autoRefresh ? "animate-spin" : ""}`} />
            {autoRefresh ? "自動刷新中" : "自動刷新"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              addToast({
                title: "匯出成功",
                description: "日誌已匯出為 CSV 檔案",
                variant: "success",
              })
            }
          >
            <Download className="h-3 w-3" />
            匯出
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">總請求數</p>
                <p className="text-2xl font-bold">{mockLogs.length}</p>
              </div>
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">錯誤數</p>
                <p className="text-2xl font-bold text-red-500">{errorCount}</p>
              </div>
              <AlertCircle className="h-5 w-5 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">警告數</p>
                <p className="text-2xl font-bold text-amber-500">{warningCount}</p>
              </div>
              <AlertTriangle className="h-5 w-5 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">平均延遲</p>
                <p className="text-2xl font-bold">{avgLatency}ms</p>
              </div>
              <RefreshCw className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base">調用日誌</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="搜索 API 或調用者..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 h-8 text-sm"
                />
              </div>
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-[100px] h-8 text-xs">
                  <SelectValue placeholder="級別" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="info">正常</SelectItem>
                  <SelectItem value="warning">警告</SelectItem>
                  <SelectItem value="error">錯誤</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">級別</TableHead>
                <TableHead>時間</TableHead>
                <TableHead>API</TableHead>
                <TableHead>方法</TableHead>
                <TableHead>端點</TableHead>
                <TableHead>狀態碼</TableHead>
                <TableHead>延遲</TableHead>
                <TableHead>調用者</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => {
                const levelInfo = levelConfig[log.level];
                const LevelIcon = levelInfo.icon;
                return (
                  <TableRow key={log.id}>
                    <TableCell>
                      <LevelIcon className={`h-4 w-4 ${levelInfo.color}`} />
                    </TableCell>
                    <TableCell className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleTimeString("zh-TW")}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{log.apiName}</TableCell>
                    <TableCell>
                      <span className="text-xs font-semibold">{log.method}</span>
                    </TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                        {log.endpoint}
                      </code>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${statusCodeColor(
                          log.statusCode
                        )}`}
                      >
                        {log.statusCode}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-sm ${
                          log.latency > 1000
                            ? "text-red-500 font-medium"
                            : log.latency > 500
                            ? "text-amber-500"
                            : "text-muted-foreground"
                        }`}
                      >
                        {log.latency}ms
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {log.caller}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
