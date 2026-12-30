# Digital Publishing & Design 2026

Selected works by YOUNING TSO, as a full-screen book you turn page by page in the browser.
YOUNING TSO 的作品選集，在瀏覽器裡一頁一頁翻的全螢幕書。

## Works 作品

| | | |
|---|---|---|
| 01 | MONSTER | Poster 海報 |
| 02 | Yayoi Kusama | Magazine 雜誌編排 |
| 03 | Don Quixote | Book cover 書衣 |

## Open it 開啟

Any static web server works; there is nothing to build. 不需要編譯，用任何靜態伺服器開啟即可。

```bash
python3 -m http.server 8765
```

Then visit http://localhost:8765. An internet connection is needed for the fonts only.
接著開啟 http://localhost:8765。只有字體需要網路。

Turn pages by dragging, clicking the page edge or with the arrow keys. The language switch is in the bottom left corner.
拖曳、點頁緣或用方向鍵翻頁。左下角可以切換中英文。

## Files 檔案

- `pages.js` page contents 每一頁的內容
- `book.js` page turning, 3D viewer, language 翻頁、3D 檢視、語言
- `book.css` layout 版面
- `3d/`, `paper-study/`, `don-quixote/` Three.js pieces Three.js 作品
- `assets/` pictures 圖片

## Credits 來源

- [Three.js](https://threejs.org), MIT License, included in `don-quixote/`, `3d/` and `paper-study/`
- Fonts 字體: IBM Plex, Noto Sans TC, IM Fell, from Google Fonts
- Dahlia photo 大理花照片: [vultilion](https://www.flickr.com/photos/vultilion/6056698931/), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped, in black and white 已裁切並轉黑白
- MONSTER is by Naoki Urasawa. MONSTER 為浦沢直樹的作品。

Third-party works and photographs remain the property of their owners. No license is given for reuse.
第三方作品與照片的權利屬於原權利人，本專案未授權再利用。
