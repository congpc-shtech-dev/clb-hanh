"use client";

import { useState } from "react";

interface ShareBarProps {
  title: string;
  tagline: string;
  url: string;
  qrSvg: string;
}

export function ShareBar({ title, tagline, url, qrSvg }: ShareBarProps) {
  const [statusMessage, setStatusMessage] = useState("");
  const [showQr, setShowQr] = useState(false);

  async function handleShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: tagline, url });
        setStatusMessage("Đã mở hộp thoại chia sẻ");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }
    await handleCopy();
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatusMessage("Đã sao chép liên kết");
    } catch {
      setStatusMessage("Không thể tự sao chép. Bạn hãy chọn và chép đường dẫn trong phần Mã QR.");
    }
  }

  return (
    <div className="share-bar">
      <div className="share-bar__controls">
        <button type="button" className="btn btn--secondary" onClick={handleShare}>
          Chia sẻ
        </button>
        <button type="button" className="btn btn--secondary" onClick={handleCopy}>
          Sao chép liên kết
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          aria-expanded={showQr}
          aria-controls="club-qr-panel"
          onClick={() => setShowQr((prev) => !prev)}
        >
          {showQr ? "Ẩn mã QR" : "Mã QR"}
        </button>
      </div>

      <p className="share-bar__status" role="status" aria-live="polite">
        {statusMessage}
      </p>

      {showQr ? (
        <div id="club-qr-panel" className="qr-panel">
          <div
            className="qr-panel__svg"
            role="img"
            aria-label={`Mã QR dẫn đến trang ${title}`}
            dangerouslySetInnerHTML={{ __html: qrSvg }}
          />
          <div className="qr-panel__caption">
            <strong>Quét để mở trang CLB trên điện thoại</strong>
            <span className="qr-panel__url">{url}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
