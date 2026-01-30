import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Maximize2, Code2, Eye } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PreviewPanel() {
  const [previewUrl, setPreviewUrl] = useState("about:blank");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setPreviewUrl(`about:blank?t=${Date.now()}`);
      setIsRefreshing(false);
    }, 500);
  };

  const handleFullscreen = () => {
    const iframe = document.querySelector("iframe");
    if (iframe) {
      if (iframe.requestFullscreen) {
        iframe.requestFullscreen();
      }
    }
  };

  // Sample HTML for demo
  const sampleHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>示例页面</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container {
            background: white;
            padding: 3rem;
            border-radius: 1rem;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            text-align: center;
            max-width: 500px;
        }
        h1 {
            color: #333;
            margin-bottom: 1rem;
        }
        p {
            color: #666;
            line-height: 1.6;
        }
        button {
            background: #667eea;
            color: white;
            border: none;
            padding: 0.75rem 2rem;
            border-radius: 0.5rem;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1.5rem;
            transition: all 0.3s;
        }
        button:hover {
            background: #5568d3;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 欢迎使用 CodeGen AI</h1>
        <p>这是一个示例预览页面。当AI生成代码后，实际的应用将在这里显示。</p>
        <p>你可以实时看到代码的运行效果，无需手动刷新。</p>
        <button onclick="alert('功能正常运行！')">点击测试</button>
    </div>
</body>
</html>`;

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Toolbar */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="px-4 py-3 flex items-center justify-between">
          <Tabs defaultValue="preview" className="w-full">
            <div className="flex items-center justify-between">
              <TabsList className="bg-slate-800">
                <TabsTrigger value="preview" className="data-[state=active]:bg-slate-700">
                  <Eye className="h-4 w-4 mr-2" />
                  预览
                </TabsTrigger>
                <TabsTrigger value="code" className="data-[state=active]:bg-slate-700">
                  <Code2 className="h-4 w-4 mr-2" />
                  代码
                </TabsTrigger>
              </TabsList>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800"
                >
                  <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleFullscreen}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800"
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Preview Content */}
            <TabsContent value="preview" className="mt-0 h-[calc(100vh-8rem)]">
              <div className="h-full bg-white">
                <iframe
                  srcDoc={sampleHTML}
                  className="w-full h-full border-0"
                  title="Preview"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
              </div>
            </TabsContent>

            {/* Code Content */}
            <TabsContent value="code" className="mt-0 h-[calc(100vh-8rem)]">
              <div className="h-full overflow-auto bg-slate-950 p-4">
                <pre className="text-sm text-slate-300 font-mono">
                  <code>{sampleHTML}</code>
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}