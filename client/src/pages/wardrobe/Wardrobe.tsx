import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Plus,
  Shirt,
  SearchX,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

import ClothingCard from "../../components/wardrobe/ClothingCard";
import WardrobeFilters from "../../components/wardrobe/WardrobeFilters";
import EmptyState from "../../components/common/EmptyState";

import {
  useGetWardrobeQuery,
} from "../../features/wardrobe/wardrobeApi";

import { useDebounce } from "../../hooks/useDebounce";

import type {
  WardrobeQuery,
} from "../../types/wardrobe.types";

const initialFilters: WardrobeQuery = {
  search: "",
  category: "",
  color: "",
  occasion: "",
  favorite: false,
  sort: "newest",
  page: 1,
  limit: 12,
};

const Wardrobe = () => {
  const [filters, setFilters] =
    useState<WardrobeQuery>(initialFilters);

  const debouncedSearch = useDebounce(
    filters.search ?? "",
    400
  );

  const {
    currentData: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetWardrobeQuery({
    ...filters,
    search: debouncedSearch || undefined,
    category: filters.category || undefined,
    color: filters.color || undefined,
    occasion: filters.occasion || undefined,
    favorite: filters.favorite || undefined,
  });

  const items = data?.items ?? [];
  const pagination = data?.pagination;

  const hasFilters = Boolean(
    filters.search ||
    filters.category ||
    filters.color ||
    filters.occasion ||
    filters.favorite
  );

  const changePage = (page: number) => {
    setFilters((previous) => ({
      ...previous,
      page,
    }));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-7">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="font-display text-3xl font-semibold md:text-4xl">
            My wardrobe
          </h1>

          <p className="mt-2 text-stone-500">
            Rediscover the clothes you love.
          </p>
        </div>

        <Link
          to="/wardrobe/add"
          className="flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm font-medium text-white"
        >
          <Plus size={20} />
          Add clothing
        </Link>

      </div>

      <WardrobeFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(initialFilters)}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">
          {pagination
            ? `${pagination.total} clothing items`
            : "Your collection"}
        </p>

        {isFetching && (
          <span className="text-xs text-stone-400">
            Updating...
          </span>
        )}
      </div>

      {isError ? (

        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">

          <AlertCircle
            size={36}
            className="mx-auto mb-4 text-rose"
          />

          <h2 className="font-display text-xl">
            Unable to load your wardrobe
          </h2>

          <button
            onClick={() => refetch()}
            className="mt-4 rounded-xl bg-charcoal px-5 py-3 text-sm text-white"
          >
            Try again
          </button>

        </div>

      ) : isLoading || (isFetching && !data) ? (

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 2xl:grid-cols-4">

          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-2xl border border-stone-200 bg-white"
            >
              <div className="aspect-[3/4] bg-stone-200" />

              <div className="space-y-3 p-4">
                <div className="h-4 w-3/4 rounded bg-stone-200" />
                <div className="h-3 w-1/2 rounded bg-stone-100" />
              </div>
            </div>
          ))}

        </div>

      ) : items.length === 0 ? (

        hasFilters ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">

            <SearchX
              size={40}
              className="mx-auto mb-4 text-stone-400"
            />

            <h2 className="font-display text-xl">
              No matching clothing found
            </h2>

            <p className="mt-2 text-sm text-stone-500">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => setFilters(initialFilters)}
              className="mt-5 rounded-xl bg-charcoal px-5 py-3 text-sm text-white"
            >
              Clear filters
            </button>

          </div>
        ) : pagination && pagination.total > 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center">
            <p>This page is empty.</p>

            <button
              onClick={() => changePage(1)}
              className="mt-4 rounded-xl bg-charcoal px-5 py-3 text-white"
            >
              Back to first page
            </button>
          </div>
        ) : (
          <EmptyState
            icon={Shirt}
            title="Your wardrobe is waiting"
            description="Upload your first clothing item and start discovering new outfit combinations."
            actionLabel="Add your first clothing"
            actionLink="/wardrobe/add"
          />
        )

      ) : (

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 2xl:grid-cols-4">

          {items.map((item) => (
            <ClothingCard key={item._id} item={item} />
          ))}

        </div>

      )}

      {pagination && pagination.totalPages > 1 && (

        <div className="flex items-center justify-center gap-4">

          <button
            type="button"
            aria-label="Previous page"
            disabled={pagination.page <= 1 || isFetching}
            onClick={() =>
              changePage(pagination.page - 1)
            }
            className="rounded-xl border border-stone-200 bg-white p-3 disabled:opacity-40"
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-sm text-stone-600">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            type="button"
            aria-label="Next page"
            disabled={!pagination.hasNextPage || isFetching}
            onClick={() =>
              changePage(pagination.page + 1)
            }
            className="rounded-xl border border-stone-200 bg-white p-3 disabled:opacity-40"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      )}

    </div>
  );
};

export default Wardrobe;