import { Database, Search, Brain, Zap, FileText, CheckCircle2, BookOpen, Link } from "lucide-react";

export default function RAGPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {/* Hero Section */}
        <section className="pt-12 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              RAG that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500">
                answers from your docs
              </span>
              , not hallucinations.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Build AI that retrieves facts from your knowledge base before answering.
              Upload documents, ask questions, get accurate responses with citations —
              no hallucinations, no generic answers.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-500 text-white font-semibold rounded-lg hover:from-teal-700 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl">
                Get RAG System →
              </button>
              <button className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all border border-slate-200">
                See RAG in action
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-500" />
                <span>Upload docs, PDFs, knowledge bases</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-500" />
                <span>Semantic search finds relevant context</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-500" />
                <span>Answers with automatic citations</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-xs text-slate-500">RAG System • Live workflow</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-teal-50 border border-teal-100">
                  <FileText className="w-8 h-8 text-teal-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Ingest: Document processing</h3>
                      <span className="text-xs px-2 py-1 rounded bg-teal-100 text-teal-700">Indexing</span>
                    </div>
                    <p className="text-sm text-slate-600">Chunking 34,521 documents into searchable segments.</p>
                    <div className="mt-2 h-1.5 bg-teal-200 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-600 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-cyan-50 border border-cyan-100">
                  <Search className="w-8 h-8 text-cyan-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Retrieve: Semantic search</h3>
                      <span className="text-xs px-2 py-1 rounded bg-cyan-100 text-cyan-700">Searching</span>
                    </div>
                    <p className="text-sm text-slate-600">Finding top 5 most relevant document chunks.</p>
                    <div className="mt-2 h-1.5 bg-cyan-200 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-600 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                  <Brain className="w-8 h-8 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Generate: Context-aware response</h3>
                      <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Generating</span>
                    </div>
                    <p className="text-sm text-slate-600">Synthesizing answer from retrieved context with citations.</p>
                    <div className="mt-2 h-1.5 bg-blue-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '70%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <Zap className="w-8 h-8 text-slate-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Analyzing response quality...</h3>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">96.8% accuracy</span>
                    </div>
                    <p className="text-sm text-slate-600">Relevance score, citation coverage, and user satisfaction.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-16 border-t border-slate-200">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-100 text-teal-600 mb-4">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Your knowledge, indexed</h3>
              <p className="text-slate-600">
                Upload PDFs, docs, and databases. RAG automatically chunks, embeds, and indexes
                everything for lightning-fast semantic search across millions of documents.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Smart retrieval</h3>
              <p className="text-slate-600">
                Semantic search understands meaning, not just keywords. Finds relevant context
                even when questions use different words than your documents.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-4">
                <Link className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Cited answers</h3>
              <p className="text-slate-600">
                Every answer includes source citations. Users can verify facts, trace back to
                original documents, and trust the information they receive.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 border-t border-slate-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How RAG works
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Upload your documents, ask questions, and get accurate answers grounded in
              your knowledge base — with automatic citations to verify every claim.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Upload documents</h3>
              <p className="text-slate-600">
                Drop in PDFs, docs, CSVs, or connect to databases and knowledge bases.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Auto-index content</h3>
              <p className="text-slate-600">
                System chunks, embeds, and indexes everything for semantic search across your data.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Ask questions</h3>
              <p className="text-slate-600">
                Users query in natural language. RAG retrieves relevant context before generating answers.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Get cited answers</h3>
              <p className="text-slate-600">
                Responses include citations linking back to source documents for full transparency.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Enterprise RAG Platform
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Six powerful components for building production-ready RAG applications.
            </p>
          </div>

          <div className="space-y-8">
            <div className="sticky top-20 z-[10] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-teal-600">Document Ingestion</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Automatically process and index documents from multiple sources with intelligent chunking and metadata extraction.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Multi-format support (PDF, DOCX, TXT)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Smart chunking strategies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Metadata extraction</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium border border-teal-100">
                    Document Processing
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Auto-index
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <FileText className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Documents Indexed</p>
                  <p className="text-2xl font-bold mt-1">34,521</p>
                </div>
                <div className="text-xs opacity-75">Across all knowledge bases</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[20] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-teal-600">Vector Embeddings</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Generate high-quality embeddings with state-of-the-art models for semantic search and retrieval.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Multiple embedding models</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Optimized vector storage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Batch processing</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium border border-teal-100">
                    Embeddings
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Vector DB
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-blue-500 via-sky-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Database className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Vector Dimensions</p>
                  <p className="text-2xl font-bold mt-1">1,536</p>
                </div>
                <div className="text-xs opacity-75">Embedding size</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[30] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-teal-600">Semantic Search</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Lightning-fast semantic search that understands intent and finds the most relevant information.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Semantic similarity matching</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Hybrid search (keyword + vector)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Re-ranking algorithms</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium border border-teal-100">
                    Semantic Search
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Fast Retrieval
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Search className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Queries/Second</p>
                  <p className="text-2xl font-bold mt-1">842</p>
                </div>
                <div className="text-xs opacity-75">Average throughput</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[40] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-teal-600">Context Assembly</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Intelligently assemble relevant context from retrieved documents for optimal LLM responses.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Smart context windowing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Redundancy elimination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Priority ranking</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium border border-teal-100">
                    Context Building
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Optimized
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Brain className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Avg Context Size</p>
                  <p className="text-2xl font-bold mt-1">4.2K</p>
                </div>
                <div className="text-xs opacity-75">Tokens per query</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[50] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-teal-600">Response Generation</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Generate accurate, contextual responses using retrieved information with citation tracking.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Context-grounded responses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Automatic citations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Hallucination prevention</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium border border-teal-100">
                    Generation
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Accurate
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Zap className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Responses Generated</p>
                  <p className="text-2xl font-bold mt-1">124K</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[60] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-teal-600">Quality Monitoring</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Track retrieval quality, response accuracy, and user satisfaction with comprehensive analytics.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Retrieval precision tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>Response quality metrics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>User feedback integration</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium border border-teal-100">
                    Quality Metrics
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Analytics
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <CheckCircle2 className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Accuracy Rate</p>
                  <p className="text-2xl font-bold mt-1">96.8%</p>
                </div>
                <div className="text-xs opacity-75">Response accuracy</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
