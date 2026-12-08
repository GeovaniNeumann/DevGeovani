import React, { useState, useEffect, useMemo, memo } from "react";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";

const Terminal = memo(() => {
  const [typedCode, setTypedCode] = useState("");
  
  // Código atualizado com métrica real (Lighthouse Score) no lugar do 99.8ms
  const codeSnippet = `// Geovani Neumann — High Performance Web Systems
import { database } from "@/lib/db";
import { cache } from "react";
import { sales } from "@/lib/schema";

export const getMetrics = cache(async () => {
  try {
    return await database
      .select({ id: sales.id, value: sales.value })
      .from(sales)
      .orderBy(sales.createdAt)
      .limit(10);
  } catch (error) {
    console.error("Falha ao buscar métricas:", error);
    return [];
  }
});

export default async function FastSalesPage() {
  const data = await getMetrics();
  
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <h1 className="text-4xl font-bold tracking-tight">
        Performance that converts.
      </h1>
      <Dashboard data={data} speed="100/100" />
    </main>
  );
}`;

  useEffect(() => {
    let isMounted = true;
    let index = 0;
    let timeoutId: NodeJS.Timeout;

    const typeNextChar = () => {
      if (!isMounted) return;

      if (index <= codeSnippet.length) {
        // O slice garante que não haja duplicação de texto no StrictMode
        setTypedCode(codeSnippet.slice(0, index));
        index++;
        timeoutId = setTimeout(typeNextChar, 25); // Velocidade da digitação
      } else {
        // Pausa antes de reiniciar
        timeoutId = setTimeout(() => {
          if (!isMounted) return;
          index = 0;
          typeNextChar();
        }, 5000);
      }
    };

    // Inicia após um pequeno delay
    timeoutId = setTimeout(typeNextChar, 500);

    // Cleanup rigoroso
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  // Sintaxe Highlight otimizada
  const formattedCode = useMemo(() => {
    const lines = typedCode.split("\n");
    
    return lines.map((line, idx) => {
      // Comentários
      if (line.trim().startsWith("//")) {
        return (
          <div key={idx} className="min-h-[1.5rem] whitespace-pre flex">
            <span className="text-gray-600 select-none mr-4 w-4 inline-block text-right shrink-0">
              {idx + 1}
            </span>
            <span className="text-gray-500">{line}</span>
          </div>
        );
      }
      
      // Divide a linha em palavras e símbolos
      const tokens = line.split(/(\s+|[^\w\s])/);
      
      const formattedTokens = tokens.map((token, wIdx) => {
        // Palavras-chave
        if (["import", "from", "export", "async", "const", "await", "return", "default", "function", "try", "catch"].includes(token)) {
          return <span key={wIdx} className="text-red-400">{token}</span>;
        }
        // Componentes e Tipos
        if (["NextPage", "FastSalesPage", "Dashboard"].includes(token)) {
          return <span key={wIdx} className="text-blue-400">{token}</span>;
        }
        // Strings
        if (token.startsWith('"') || token.startsWith("'")) {
          return <span key={wIdx} className="text-yellow-300">{token}</span>;
        }
        // Métodos e Propriedades do DB
        if (["getMetrics", "database", "select", "from", "limit", "orderBy", "sales"].includes(token)) {
          return <span key={wIdx} className="text-sky-400">{token}</span>;
        }
        
        return <span key={wIdx}>{token}</span>;
      });

      return (
        <div key={idx} className="min-h-[1.5rem] whitespace-pre flex">
          <span className="text-gray-600 select-none mr-4 w-4 inline-block text-right shrink-0">
            {idx + 1}
          </span>
          <div className="flex-1">
            {formattedTokens}
          </div>
        </div>
      );
    });
  }, [typedCode]);

  return (
    <section className="py-20 bg-[#111111] border-y border-white/10" id="sobre">
      <div className="max-w-[1240px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Janela do Terminal */}
          <div className="bg-neutral-950 border border-white/10 rounded-lg overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-2 font-mono text-xs text-gray-500">geovani-neumann.ts</span>
              </div>
              <div className="flex items-center gap-1.5 text-red-400 font-mono text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                LIVE DEV
              </div>
            </div>
            
            <div className="p-6 font-mono text-[13px] leading-relaxed overflow-x-auto min-h-[360px] text-gray-400 selection:bg-red-500 selection:text-white">
              {formattedCode}
              {/* Cursor piscante */}
              <span className="inline-block w-2 h-4 bg-red-400 animate-blink ml-1 align-middle" />
            </div>
          </div>

          {/* Textos Laterais */}
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full mb-4">
              <TerminalIcon size={14} />
              CÓDIGO PURO, VELOCIDADE MÁXIMA
            </div>
            <h2 className="font-bold text-3xl sm:text-4xl text-white leading-tight mb-6">
              Por que código sob medida supera qualquer criador de site?
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Plataformas como WordPress, Elementor ou Wix injetam toneladas de arquivos desnecessários e scripts lentos nas suas páginas. Eu programo sistemas rápidos, seguros e limpos do zero, usando tecnologias de ponta.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 mt-1">
                  <Sparkles size={14} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Super Performance</h4>
                  <p className="text-gray-400 text-sm mt-0.5">Sites ultrarrápidos melhoram seu posicionamento orgânico no Google e reduzem rejeição.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 mt-1">
                  <Sparkles size={14} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Zero Dependência de Plugins</h4>
                  <p className="text-gray-400 text-sm mt-0.5">Esqueça problemas de segurança e atualizações que quebram o visual do seu site.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 mt-1">
                  <Sparkles size={14} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Arquitetura Escalável</h4>
                  <p className="text-gray-400 text-sm mt-0.5">Seu site ou sistema preparado para crescer e receber milhares de acessos sem travar.</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
});

Terminal.displayName = 'Terminal';

export default Terminal;