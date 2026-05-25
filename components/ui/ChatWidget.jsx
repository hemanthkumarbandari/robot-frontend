"use client";

import { useState } from "react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function ChatWidget() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="oli-chat-widget">
      <button type="button" className="oli-chat-close" onClick={() => setVisible(false)} aria-label="Close chat">
        ×
      </button>
      <span className="oli-chat-label">Let&apos;s Chat</span>
      <ImagePlaceholder width={56} height={56} label="Chat" className="oli-chat-icon" />
    </div>
  );
}
