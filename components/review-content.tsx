"use client";

import { useEffect, useRef, useState } from "react";

const ReviewContent = ({ content }: { content: string }) => {
  const [more, setMore] = useState(false);
  const [show, setShow] = useState(false);

  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (ref.current) {
      setShow(ref.current.scrollHeight !== ref.current.clientHeight);
    }
  }, []);

  return (
    <div>
      <p
        className={`${!more && "line-clamp-2"} text-sm text-zinc-600 italic`}
        ref={ref}
      >
        {content}
      </p>
      {show && (
        <p
          className="text-xs text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors"
          onClick={() => setMore((prev) => !prev)}
        >
          See {more ? "less" : "more"}...
        </p>
      )}
    </div>
  );
};

export default ReviewContent;
