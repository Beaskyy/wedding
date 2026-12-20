"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

const INVITE_STATE_SCRIPT =
  'try{if(sessionStorage.getItem("fisha-invitation")==="open"||(location.hash&&location.hash!=="#home")){document.documentElement.dataset.invite="open"}}catch(e){}';

export function InviteStateScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <script
        id="invite-state"
        dangerouslySetInnerHTML={{ __html: INVITE_STATE_SCRIPT }}
      />
    );
  });

  return null;
}
