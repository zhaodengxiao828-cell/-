"use client";

import React, { useCallback, useMemo, useState } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Edge,
  type Node,
  type NodeTypes,
  Handle,
  Position,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  ArrowLeft,
  Save,
  Play,
  Database,
  Mail,
  CreditCard,
  FileText,
  Webhook,
  Clock,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

const iconMap: Record<string, React.ElementType> = {
  Database,
  Mail,
  CreditCard,
  FileText,
  Webhook,
  Clock,
  Zap,
};

const availableNodes = [
  { type: "api", label: "API 調用", icon: "Database", color: "bg-blue-500/20 text-blue-600 dark:text-blue-400" },
  { type: "email", label: "郵件通知", icon: "Mail", color: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400" },
  { type: "payment", label: "支付處理", icon: "CreditCard", color: "bg-amber-500/20 text-amber-600 dark:text-amber-400" },
  { type: "transform", label: "資料轉換", icon: "FileText", color: "bg-purple-500/20 text-purple-600 dark:text-purple-400" },
  { type: "webhook", label: "Webhook", icon: "Webhook", color: "bg-pink-500/20 text-pink-600 dark:text-pink-400" },
  { type: "schedule", label: "定時任務", icon: "Clock", color: "bg-orange-500/20 text-orange-600 dark:text-orange-400" },
  { type: "condition", label: "條件判斷", icon: "Zap", color: "bg-cyan-500/20 text-cyan-600 dark:text-cyan-400" },
];

interface ApiNodeData {
  label: string;
  icon: string;
  color: string;
  nodeType: string;
  [key: string]: unknown;
}

function ApiNode({ data }: { data: ApiNodeData }) {
  const Icon = iconMap[data.icon] || Database;
  return (
    <div className="rounded-lg border bg-card shadow-sm min-w-[160px]">
      <Handle type="target" position={Position.Top} className="!bg-primary !w-3 !h-3" />
      <div className="p-3">
        <div className="flex items-center gap-2">
          <div className={`flex h-7 w-7 items-center justify-center rounded-md ${data.color}`}>
            <Icon className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="text-xs font-medium">{data.label}</p>
            <p className="text-[10px] text-muted-foreground">{data.nodeType}</p>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-primary !w-3 !h-3" />
    </div>
  );
}

const initialNodes: Node[] = [
  {
    id: "trigger",
    type: "apiNode",
    position: { x: 300, y: 50 },
    data: { label: "Webhook 觸發", icon: "Webhook", color: "bg-pink-500/20 text-pink-600", nodeType: "trigger" },
  },
  {
    id: "auth",
    type: "apiNode",
    position: { x: 300, y: 180 },
    data: { label: "用戶驗證", icon: "Database", color: "bg-blue-500/20 text-blue-600", nodeType: "api" },
  },
  {
    id: "payment",
    type: "apiNode",
    position: { x: 150, y: 320 },
    data: { label: "處理支付", icon: "CreditCard", color: "bg-amber-500/20 text-amber-600", nodeType: "payment" },
  },
  {
    id: "notify",
    type: "apiNode",
    position: { x: 450, y: 320 },
    data: { label: "發送通知", icon: "Mail", color: "bg-emerald-500/20 text-emerald-600", nodeType: "email" },
  },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "trigger", target: "auth", animated: true, style: { stroke: "var(--primary)" } },
  { id: "e2-3", source: "auth", target: "payment", style: { stroke: "var(--primary)" } },
  { id: "e2-4", source: "auth", target: "notify", style: { stroke: "var(--primary)" } },
];

export default function WorkflowEditorPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [workflowName, setWorkflowName] = useState("New Order Processing");

  const nodeTypes: NodeTypes = useMemo(() => ({ apiNode: ApiNode }), []);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) =>
        addEdge({ ...params, style: { stroke: "var(--primary)" } }, eds)
      );
      addToast({
        title: "連接已建立",
        description: "節點已成功連接",
        variant: "success",
      });
    },
    [setEdges, addToast]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const nodeData = event.dataTransfer.getData("application/reactflow");
      if (!nodeData) return;

      const parsed = JSON.parse(nodeData);
      const position = {
        x: event.clientX - 400,
        y: event.clientY - 100,
      };

      const newNode: Node = {
        id: `node-${Date.now()}`,
        type: "apiNode",
        position,
        data: parsed,
      };

      setNodes((nds) => [...nds, newNode]);
      addToast({
        title: "節點已新增",
        description: `已添加 ${parsed.label} 節點`,
        variant: "success",
      });
    },
    [setNodes, addToast]
  );

  const onDragStart = (
    event: React.DragEvent,
    nodeConfig: (typeof availableNodes)[0]
  ) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({
        label: nodeConfig.label,
        icon: nodeConfig.icon,
        color: nodeConfig.color,
        nodeType: nodeConfig.type,
      })
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="flex h-[calc(100vh-5rem)] flex-col -m-6">
      <div className="flex items-center justify-between border-b bg-background px-4 py-2">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Input
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            className="h-8 w-64 border-0 bg-transparent text-sm font-medium focus-visible:ring-0 focus-visible:border-b"
          />
          <Badge variant="secondary">草稿</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="webhook">
            <SelectTrigger className="h-8 w-[140px] text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="webhook">Webhook 觸發</SelectItem>
              <SelectItem value="cron">Cron 排程</SelectItem>
              <SelectItem value="manual">手動觸發</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              addToast({
                title: "流程已儲存",
                description: "工作流程已保存為草稿",
                variant: "success",
              })
            }
          >
            <Save className="h-3 w-3" />
            儲存
          </Button>
          <Button
            size="sm"
            onClick={() =>
              addToast({
                title: "流程已執行",
                description: "工作流程已開始執行，可在日誌中查看結果",
                variant: "success",
              })
            }
          >
            <Play className="h-3 w-3" />
            執行
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-56 shrink-0 border-r bg-background overflow-y-auto">
          <div className="p-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              可用節點
            </p>
            <div className="space-y-1.5">
              {availableNodes.map((node) => {
                const Icon = iconMap[node.icon] || Database;
                return (
                  <div
                    key={node.type}
                    draggable
                    onDragStart={(e) => onDragStart(e, node)}
                    className="flex items-center gap-2 rounded-md border p-2.5 cursor-grab active:cursor-grabbing hover:bg-accent transition-colors"
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-md ${node.color}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-medium">{node.label}</span>
                  </div>
                );
              })}
            </div>

            <Separator className="my-4" />

            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              調度配置
            </p>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Cron 表達式</Label>
                <Input
                  placeholder="0 8 * * *"
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">超時時間 (秒)</Label>
                <Input
                  type="number"
                  defaultValue="300"
                  className="h-8 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDragOver={onDragOver}
            onDrop={onDrop}
            nodeTypes={nodeTypes}
            fitView
            className="bg-background"
          >
            <Controls className="!bg-card !border !shadow-sm [&>button]:!bg-card [&>button]:!border-border [&>button]:!text-foreground" />
            <Background variant={BackgroundVariant.Dots} gap={16} size={1} className="!bg-background" />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}
