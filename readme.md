# 全臺殯葬設施與費用指南｜資料更新說明

網頁：`funeral-guide.html`　資料檔：`data/funeral-guide.json`

網頁只負責顯示，所有內容都來自 JSON。之後要更新，**只改 `funeral-guide.json` 即可**，不需要動 HTML。

## 如何更新

1. 到 GitHub 網站進入 `data/funeral-guide.json`，按右上角鉛筆圖示編輯。
2. 修改內容後，按「Commit changes」。
3. 約 1～2 分鐘後 GitHub Pages 會更新，重新整理頁面即可（若仍看到舊資料，按 Ctrl+F5 強制重新整理）。

JSON 對括號、逗號、引號很敏感。改完建議先貼到 https://jsonlint.com 檢查格式，再送出。若格式錯誤，網頁會顯示「資料暫時無法載入」。

## 每次更新必改的欄位

| 欄位 | 說明 |
|---|---|
| `asOfDate` | 資料整理日期，例如 `"2026-12-28"` |
| `asOfDateROC` | 同一天的民國寫法，例如 `"民國115年12月28日"` |

這兩個日期會顯示在頁面上方、各縣市卡片與頁尾。只改內容卻沒改日期，會讓讀者誤以為資料是舊的。

## 常見修改

- **修改某縣市的費用**：找到該縣市（`"county": "..."`）的 `feeHighlights`，每一筆是 `{"item": "項目", "details": "內容"}`。
- **新制正式施行後**：把該筆從 `announcedChanges` 移到 `feeHighlights`，並更新 `overview` 與 `familyNotes` 的相關敘述。新制的 `effectiveDate`（施行日）到期後，頁面會自動提醒「施行日已到，資料可能尚未更新」。
- **新增已公告但尚未施行的新制**：在 `announcedChanges` 新增一筆，務必填 `effectiveDate`（格式 `2027-01-01`）與 `statusAsOf`（例如 `"已公告、尚未施行"`），不要把它放進 `feeHighlights`。
- **增修設施**：改 `publicFacilityDirectory`。`telHref` 填 `tel:` 加純數字（如 `tel:0287329767`）即可讓手機一鍵撥號；有分機或格式特殊的號碼請填 `null`，頁面會改為文字顯示並提醒手動撥號。
- **移除錯誤的來源連結**：刪除 `officialSources` 中該筆 `{ "title": ..., "url": ... }`，注意前後逗號。
- **新增縣市**：在 `counties` 新增一筆（欄位比照現有縣市），並且要把縣市名稱加進 `regions` 對應地區的 `counties` 清單，否則不會顯示。

## 資料規範

- 只填已查證的內容，不要推測或補填。沒有費率摘要的縣市保持 `"feeHighlights": []`，頁面會提示「未列出的費用不代表免費」。
- 政府規費（公立設施）與安誠的服務費必須分開，本頁不放安誠的報價。
- `editorialNotes` 只給維護者看，不會顯示在網頁上，也不要放業者內部資訊。
- `site.serviceAreas` 是顯示「安誠服務縣市」標籤的依據。服務範圍有變動時請一併更新。
- `counts` 欄位網頁不使用（統計數字由程式自動計算），可留可刪。

## 注意

直接用滑鼠雙擊 `funeral-guide.html` 在電腦上開啟時，瀏覽器會擋下資料檔的讀取，頁面會顯示提示。這是瀏覽器的限制，上線到網站後即正常。
