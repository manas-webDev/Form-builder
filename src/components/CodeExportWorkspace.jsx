import { useState } from 'react';
import { Check, Code2, Copy, Download, FileCode2 } from 'lucide-react';
import { generateHtmlCode, generateReactCode } from '../utils/codeGenerator';

export function CodeExportWorkspace({ formMeta, fields }) {
  const [format, setFormat] = useState('react');
  const [copyStatus, setCopyStatus] = useState('');

  const reactCode = generateReactCode(formMeta, fields);
  const htmlCode = generateHtmlCode(formMeta, fields);

  const activeCode = format === 'react' ? reactCode : htmlCode;
  const fileName = format === 'react' ? 'GeneratedForm.jsx' : 'generated-form.html';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus(''), 2000);
    } catch (err) {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus(''), 2500);
    }
  }

  // Helper function to download any code as a file
  function saveTextAsFile(content, downloadName, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = downloadName;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function handleDownload() {
    const fileType =
      format === 'html' ? 'text/html;charset=utf-8' : 'text/javascript;charset=utf-8';
    saveTextAsFile(activeCode, fileName, fileType);
  }


  function handleDownloadTxt() {
    const txtFileName =
      format === 'react' ? 'GeneratedForm.txt' : 'generated-form-html.txt';
    saveTextAsFile(activeCode, txtFileName, 'text/plain;charset=utf-8');
  }

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="rounded-[28px] overflow-hidden shadow-[0_24px_60px_-15px_rgba(30,41,59,0.12)] border border-white/80 grid grid-cols-1 lg:grid-cols-12">
        <section className="lg:col-span-8 bg-[#FAF8F4] p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#71717A]">
                Ready for VS Code · Requires Tailwind CSS
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#18181B] mt-0.5">
                Export Production Code
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1C34EC] hover:bg-[#162BD4] rounded-xl shadow-[0_8px_20px_-6px_rgba(28,52,236,0.4)] transition-colors"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : copyStatus === 'error' ? (
                  <span>Copy failed</span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E6E3DC] hover:border-[#1C34EC] rounded-xl transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download {fileName}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E6E3DC] hover:border-[#1C34EC] rounded-xl transition-colors"
                title="Download as plain .txt file (no browser icon)"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .txt</span>
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E6E3DC] rounded-2xl">
            <button
              type="button"
              onClick={() => setFormat('react')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                format === 'react'
                  ? 'bg-[#18181B] text-white'
                  : 'text-[#71717A] hover:text-[#18181B]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>React (.jsx)</span>
            </button>
            <button
              type="button"
              onClick={() => setFormat('html')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                format === 'html'
                  ? 'bg-[#18181B] text-white'
                  : 'text-[#71717A] hover:text-[#18181B]'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>HTML</span>
            </button>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#E6E3DC] bg-[#18181B]">
            <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>{fileName}</span>
              <span>{activeCode.split('\n').length} lines</span>
            </div>
            <pre className="p-4 text-xs font-mono text-zinc-100 overflow-x-auto max-h-[540px] leading-relaxed">
              <code>{activeCode}</code>
            </pre>
          </div>
        </section>

        <aside className="lg:col-span-4 bg-[#F6D8D2] p-5 sm:p-8 space-y-6">
          <div className="bg-white/90 border border-black/5 rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#18181B]">
              Use in Your VS Code Project
            </h2>
            <ol className="space-y-2 text-xs text-[#52525B] list-decimal list-inside">
              <li>
                Copy or download <span className="font-mono text-[#18181B]">GeneratedForm.jsx</span> into your project&apos;s <span className="font-mono text-[#18181B]">src/components/</span> folder.
              </li>
              <li>
                Ensure Tailwind CSS is enabled in your React / Vite / Next.js app.
              </li>
              <li>
                Import and render <span className="font-mono text-[#18181B]">&lt;GeneratedForm /&gt;</span> on any page, open the <span className="font-mono text-[#18181B]">.html</span> file in a browser, or use <span className="font-mono text-[#18181B]">Download .txt</span> to save plain code without a browser icon.
              </li>
            </ol>
          </div>
        </aside>
      </div>
    </main>
  );
}
