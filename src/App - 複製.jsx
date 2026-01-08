import React, { useState } from 'react';
import { X } from 'lucide-react'; // 如果報錯，請執行 npm install lucide-react

const menuData = [
  { title: "查核計劃模組", items: ["查核計劃新增", "查核計劃修訂", "查核計劃查詢"] },
  { title: "查核行程模組", items: ["查核行程安排", "查核行程調整", "開證作業", "查核計劃查詢"] },
  { title: "檢查手冊模組", items: [] },
  { title: "行前作業模組", items: ["準備查核資料", "檢查控管表"] },
  { title: "查核作業模組", items: ["撰寫檢查手冊及電子工作底稿留存", "檢查意見撰寫", "檢查報告撰寫"] },
  { title: "意見追蹤模組", items: ["檢查意見發送", "檢查意見查詢"] },
  { title: "評核模組", items: ["評核方式調整", "評核作業", "年度評核查詢"] },
  { title: "自行查核模組", items: ["自行查核計畫", "自行查核底稿", "自行查核報告", "自行查核報告查詢"] },
  { title: "角色權限模組", items: ["人員維護", "角色維護", "權限維護", "管區維護"] },
  { title: "模板維護", items: ["查核計劃模板維護", "檢查意見模板", "檢查報告模板", "檢查證模板"] },
];

function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-10">
      {/* 標題與裝飾 */}
      <header className="flex flex-col items-center mb-16">
        <div className="self-start bg-gray-500 text-white px-3 py-1 text-xs mb-6 rounded">
          風導稽核模組
        </div>
        
        {/* 頂部藍色圓形飾板 */}
        <div className="w-32 h-10 bg-[--color-audit-blue] rounded-full shadow-lg mb-6 flex items-center justify-center border-2 border-blue-900">
           <span className="text-white font-bold tracking-widest text-sm">AUDIT</span>
        </div>

        {/* 橫向連接線 */}
        <div className="w-full h-[2px] bg-blue-300 max-w-[95%] relative">
          <div className="absolute -top-1 left-1/2 w-3 h-3 bg-blue-400 rounded-full -translate-x-1/2"></div>
        </div>
      </header>

      {/* 10 欄網格系統 - 使用 Flex 確保橫向滾動與對齊 */}
      <div className="flex gap-2 overflow-x-auto pb-10 min-w-max justify-center items-start">
        {menuData.map((col, idx) => (
          <div key={idx} className="flex flex-col gap-4 w-[115px]">
            
            {/* 第一層：橙色模組標題 */}
            <div className="bg-[--color-audit-orange] text-white p-3 text-sm font-bold text-center h-20 flex items-center justify-center shadow-md rounded-sm">
              {col.title}
            </div>

            {/* 第二層：綠色功能按鈕 */}
            <div className="flex flex-col gap-3">
              {col.items.map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedItem(item)}
                  className="bg-[--color-audit-green] hover:brightness-90 text-white p-2 text-xs text-center min-h-[65px] flex items-center justify-center transition-all shadow-sm rounded-sm active:scale-95 leading-relaxed"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 功能彈窗 (Modal) */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
            <div className="bg-gray-800 p-4 flex justify-between items-center">
              <h3 className="text-white font-medium">系統功能啟動</h3>
              <button onClick={() => setSelectedItem(null)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-8 text-center">
              <p className="text-gray-500 mb-2">您點擊了功能項：</p>
              <h4 className="text-2xl font-bold text-gray-800">{selectedItem}</h4>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end">
              <button 
                onClick={() => setSelectedItem(null)}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-md"
              >
                進入系統
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;