const LINE_NUMBERS = Array.from({ length: 19 }, (_, i) => i + 1);

export function HeroTerminalEditor() {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto bg-tn p-4 font-mono text-[13px] leading-[1.7] text-tnfg">
      <div className="flex gap-4">
        <div className="w-6 shrink-0 select-none text-right text-[13px] text-tngut">
          {LINE_NUMBERS.map((num) => (
            <div key={num}>{num}</div>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="italic text-tncmt"># Python 3.14 — Interactive Algorithm Sandbox</div>
          <div>
            <span className="text-kw">from</span> functools <span className="text-kw">import</span>{" "}
            <span className="text-fn">lru_cache</span>
          </div>
          <div>
            <span className="text-kw">import</span> time
          </div>
          <div className="mt-1">
            <span className="text-fn">@lru_cache</span>(maxsize=<span className="text-num">128</span>)
          </div>
          <div>
            <span className="text-kw">def</span> <span className="text-fn">fibonacci</span>(n:{" "}
            <span className="text-info">int</span>) -&gt; <span className="text-info">int</span>:
          </div>
          <div className="pl-4 italic text-tncmt">
            &quot;&quot;&quot;Memoized calculation with linear O(n) runtime.&quot;&quot;&quot;
          </div>
          <div className="pl-4">
            <span className="text-kw">if</span> n &lt;= <span className="text-num">1</span>:
          </div>
          <div className="pl-8">
            <span className="text-kw">return</span> n
          </div>
          <div className="pl-4">
            <span className="text-kw">return</span> <span className="text-fn">fibonacci</span>(n -{" "}
            <span className="text-num">1</span>) + <span className="text-fn">fibonacci</span>(n -{" "}
            <span className="text-num">2</span>)
          </div>
          <div className="mt-1">
            <span className="text-kw">def</span> <span className="text-fn">benchmark</span>(count:{" "}
            <span className="text-info">int</span>):
          </div>
          <div className="pl-4">t0 = time.perf_counter()</div>
          <div className="pl-4">
            seq = [<span className="text-fn">fibonacci</span>(i) <span className="text-kw">for</span> i{" "}
            <span className="text-kw">in</span> range(count)]
          </div>
          <div className="pl-4">
            dur = (time.perf_counter() - t0) * <span className="text-num">1000</span>
          </div>
          <div className="pl-4">
            <span className="text-kw">print</span>(<span className="text-kw">f</span>
            <span className="text-str">
              &quot;First &#123;count&#125; numbers: &#123;seq[:6]&#125; ... &#123;seq[-1]&#125;&quot;
            </span>
            )
          </div>
          <div className="pl-4">
            <span className="text-kw">print</span>(<span className="text-kw">f</span>
            <span className="text-str">
              &quot;✓ Executed in &#123;dur:.3f&#125;ms with cache hits&quot;
            </span>
            )
          </div>
          <div className="mt-1">
            <span className="text-kw">if</span> __name__ =={" "}
            <span className="text-str">&quot;__main__&quot;</span>:
          </div>
          <div className="pl-4">
            <span className="text-fn">benchmark</span>(<span className="text-num">25</span>)
            <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-fn align-middle" />
          </div>
        </div>
      </div>
    </div>
  );
}
