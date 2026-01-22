import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { BlogList } from "./components/BlogList";
import { BlogDetail } from "./components/BlogDetail";
import { CreateBlog } from "./components/CreateBlog";
import { Button } from "./components/ui/button";
import { Search } from "lucide-react";

function HomePage() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB] text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo & Nav */}
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
              <div className="bg-primary text-white w-8 h-8 flex items-center justify-center rounded-full font-bold text-lg leading-none pb-0.5">
                F
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800">Future <span className="text-primary">blog</span></h1>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
              <a href="#" className="hover:text-primary transition-colors">WRITING</a>
              <a href="#" className="hover:text-primary transition-colors">PRODUCT</a>
              <a href="#" className="hover:text-primary transition-colors">COMPANY</a>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <button className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
              <Search className="w-5 h-5" />
              <span className="hidden sm:inline">Search</span>
            </button>
            <Button
              onClick={() => navigate("/create")}
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 font-bold tracking-wide shadow-lg shadow-primary/20 transition-all hover:scale-105"
            >
              START WRITING
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-white border-b border-gray-100 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
          CA Monk Blog
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto px-6 font-medium leading-relaxed">
          Stay updated with the latest trends in finance, accounting, and career growth
        </p>
      </div>

      {/* Main Content - Split View with Updated Styling */}
      <main className="flex-1 container mx-auto py-8 px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          {/* Left Panel - Detail - Styled clean */}
          <div className="hidden md:block md:col-span-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
            <BlogDetail id={selectedBlogId} />
          </div>

          {/* Right Panel - List - Styled as clearer card list */}
          <div className="md:col-span-4 flex flex-col">
            <div className="pb-4 shrink-0">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                Latest Articles
              </h2>
            </div>

            <div className="bg-transparent rounded-2xl">
              <BlogList
                onSelectBlog={setSelectedBlogId}
                selectedBlogId={selectedBlogId}
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/create" element={<CreateBlog />} />
    </Routes>
  );
}

export default App;
