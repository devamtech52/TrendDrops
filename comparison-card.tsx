"use client"

import { useState, useCallback, useMemo } from "react"
import { ProductSearch } from "@/components/product-search"
import { SearchResults } from "@/components/search-results"
import { ProductGrid } from "@/components/product-grid"
import { FilterBar, type Filters } from "@/components/filter-bar"
import { generateProductsForQuery } from "@/lib/generate-products"
import { products as allProducts } from "@/lib/products-data"
import type { ComparisonProduct } from "@/components/comparison-card"
import { Zap, TrendingUp, Package, Star, ChevronDown } from "lucide-react"

export default function TrendDropDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [comparisonProducts, setComparisonProducts] = useState<ComparisonProduct[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [filters, setFilters] = useState<Filters>({
    category: "all",
    source: "all",
    scoreRange: "all",
    sortBy: "score",
    quickFilter: "all",
  })

  const handleSearch = useCallback(async (query: string) => {
    setIsSearching(true)
    setSearchQuery(query)
    setHasSearched(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const results = generateProductsForQuery(query)
    setComparisonProducts(results)
    setIsSearching(false)
  }, [])

  const clearSearch = () => {
    setHasSearched(false)
    setSearchQuery("")
    setComparisonProducts([])
  }

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    // Category filter
    if (filters.category !== "all") {
      result = result.filter(
        (p) => p.category.toLowerCase().replace(/ & /g, "-") === filters.category
      )
    }

    // Source filter
    if (filters.source !== "all") {
      result = result.filter((p) => p.source === filters.source)
    }

    // Score range filter
    if (filters.scoreRange !== "all") {
      const [min, max] = filters.scoreRange.split("-").map(Number)
      result = result.filter((p) => p.score >= min && p.score <= max)
    }

    // Quick filters
    if (filters.quickFilter === "hot") {
      result = result.filter((p) => p.hot)
    } else if (filters.quickFilter === "trending") {
      result = result.filter((p) => p.trending)
    } else if (filters.quickFilter === "new") {
      result = result.filter((p) => p.newArrival)
    }

    // Sorting
    switch (filters.sortBy) {
      case "score":
        result.sort((a, b) => b.score - a.score)
        break
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "trending":
        result.sort((a, b) => b.metrics.trendScore - a.metrics.trendScore)
        break
    }

    return result
  }, [filters])

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute -right-40 top-1/4 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />
        <div className="absolute -bottom-40 left-1/4 h-[300px] w-[300px] rounded-full bg-primary/3 blur-[80px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button onClick={clearSearch} className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Trend<span className="text-primary">Drop</span>
            </span>
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>Live Data</span>
            </div>
            <button className="rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main className="relative">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Product Research</span>
            </div>

            {/* Heading */}
            <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Find Winning Products
              <span className="mt-2 block text-primary">Compare. Analyze. Sell.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
              Search any product and instantly compare options from Alibaba, IndiaMART, Amazon & Flipkart. 
              Get detailed scores for Meta Ads potential, scalability, and competition.
            </p>

            {/* Stats */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:gap-6">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                <span>10,000+ Products</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span>Real-time Data</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" />
                <span>5,000+ Sellers</span>
              </div>
            </div>

            {/* Search Box */}
            <div className="mx-auto mt-8 max-w-3xl">
              <ProductSearch onSearch={handleSearch} isSearching={isSearching} />
            </div>
          </div>
        </section>

        {/* Search Results or Product Grid */}
        {hasSearched ? (
          <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
              <button
                onClick={clearSearch}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronDown className="h-4 w-4 rotate-90" />
                Back to all products
              </button>
            </div>
            <SearchResults
              products={comparisonProducts}
              isLoading={isSearching}
              searchQuery={searchQuery}
              hasSearched={hasSearched}
            />
          </section>
        ) : (
          <>
            {/* Filter Bar */}
            <FilterBar
              filters={filters}
              onFilterChange={setFilters}
              totalProducts={allProducts.length}
              filteredCount={filteredProducts.length}
            />

            {/* Product Grid */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              <ProductGrid products={filteredProducts} isLoading={false} />
            </section>
          </>
        )}

        {/* Footer */}
        <footer className="border-t border-border/50 bg-card/30">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
                  <Zap className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">TrendDrop</span>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Product research tool for Indian dropshippers. Data from Alibaba, IndiaMART, Amazon & Flipkart.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
