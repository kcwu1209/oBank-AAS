import React, { useState } from 'react';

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

// 直接定義顏色常數
const COLORS = {
  orange: '#f39800',
  green: '#72b63e',
  blue: '#3b5998',
  bg: '#f3f4f6'
};

function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: '100vh', padding: '40px' }}>
      {/* 標題與裝飾 */}
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '50px' }}>
        <div style={{ alignSelf: 'flex-start', backgroundColor: '#6b7280', color: 'white', padding: '4px 12px', fontSize: '12px', borderRadius: '4px', marginBottom: '20px' }}>
          風導稽核模組
        </div>
        
        <div style={{ width: '120px', height: '40px', backgroundColor: COLORS.blue, borderRadius: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
           <span style={{ color: 'white', fontWeight: 'bold' }}>SYSTEM</span>
        </div>

        <div style={{ width: '100%', height: '2px', backgroundColor: '#bfdbfe', maxWidth: '1200px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '-4px', left: '50%', width: '10px', height: '10px', backgroundColor: '#60a5fa', borderRadius: '50%', transform: 'translateX(-50%)' }}></div>
        </div>
      </header>

      {/* 10 欄佈局 */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', justifyContent: 'center', alignItems: 'flex-start' }}>
        {menuData.map((col, idx) => (
          <div key={idx} style={{ flex: '1', minWidth: '110px', maxWidth: '130px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            
            {/* 第一層：橙色 */}
            <div style={{ 
              backgroundColor: COLORS.orange, 
              color: 'white', 
              padding: '12px', 
              fontSize: '14px', 
              fontWeight: 'bold', 
              textAlign: 'center', 
              height: '80px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              borderRadius: '2px'
            }}>
              {col.title}
            </div>

            {/* 第二層：綠色 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {col.items.map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedItem(item)}
                  onMouseOver={(e) => e.target.style.filter = 'brightness(0.9)'}
                  onMouseOut={(e) => e.target.style.filter = 'none'}
                  style={{ 
                    backgroundColor: COLORS.green, 
                    color: 'white', 
                    padding: '8px', 
                    fontSize: '12px', 
                    textAlign: 'center', 
                    minHeight: '60px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: 'none',
                    cursor: 'pointer',
                    transition: '0.2s',
                    borderRadius: '2px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 簡易彈窗 */}
      {selectedItem && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', width: '300px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 15px 0' }}>功能進入</h3>
            <p style={{ color: '#666' }}>您選擇了：<br/><strong>{selectedItem}</strong></p>
            <button 
              onClick={() => setSelectedItem(null)}
              style={{ marginTop: '20px', padding: '8px 20px', backgroundColor: COLORS.blue, color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              關閉
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;