"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
    startOnLoad: false,
    theme: 'neutral',
    securityLevel: 'loose'
});

export default function MermaidDiagram({ chart }: { chart: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (ref.current) {
            mermaid.run({
                nodes: [ref.current],
                suppressErrors: true
            }).catch(err => console.error(err));
        }
    }, [chart]);

    return (
        <div className="mermaid bg-white p-2 rounded border border-gray-200 my-2 text-black overflow-x-auto" ref={ref}>
            {chart}
        </div>
    );
}
