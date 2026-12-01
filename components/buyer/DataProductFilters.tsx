import { useState } from 'react';

interface Props {
  search: string;
  category: string;
  geography: string;
  useCase: string;
  refreshFrequency: string;
  aggregationLevel: string;
  privacyLevel: string;
  pricingModel: string;
  minPrice: string;
  maxPrice: string;
  minQuality: string;
  categories: string[];
  geographies: string[];
  useCases: string[];
  refreshFrequencies: string[];
  aggregationLevels: string[];
  privacyLevels: string[];
  pricingModels: string[];
  onChange: (field: string, value: string) => void;
}

export default function DataProductFilters({
  search,
  category,
  geography,
  useCase,
  refreshFrequency,
  aggregationLevel,
  privacyLevel,
  pricingModel,
  minPrice,
  maxPrice,
  minQuality,
  categories,
  geographies,
  useCases,
  refreshFrequencies,
  aggregationLevels,
  privacyLevels,
  pricingModels,
  onChange,
}: Props) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const showCategory = categories.length > 1;
  const showGeography = geographies.length > 1;
  const showUseCase = useCases.length > 1;
  const showRefreshFrequency = refreshFrequencies.length > 1;
  const showAggregationLevel = aggregationLevels.length > 1;
  const showPrivacyLevel = privacyLevels.length > 1;
  const showPricingModel = pricingModels.length > 1;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <input
          type="search"
          value={search}
          onChange={(e) => onChange('search', e.target.value)}
          placeholder="Search datasets, use cases, regions..."
          aria-label="Search packaged datasets"
          className="col-span-full rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none"
        />

        {showCategory ? <select
          value={category}
          onChange={(e) => onChange('category', e.target.value)}
          aria-label="Filter by category"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}

        {showGeography ? <select
          value={geography}
          onChange={(e) => onChange('geography', e.target.value)}
          aria-label="Filter by region"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">All regions</option>
          {geographies.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}

        {showUseCase ? <select
          value={useCase}
          onChange={(e) => onChange('useCase', e.target.value)}
          aria-label="Filter by use case"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">All use cases</option>
          {useCases.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}
      </div>

      <button
        type="button"
        aria-expanded={advancedOpen}
        aria-controls="advanced-dataset-filters"
        onClick={() => setAdvancedOpen((open) => !open)}
        className="inline-flex items-center rounded-lg border border-gray-700 px-3 py-2 text-sm font-semibold text-gray-200 hover:border-blue-400 hover:text-white"
      >
        {advancedOpen ? 'Fewer filters' : 'More filters'}
      </button>

      {advancedOpen ? <div id="advanced-dataset-filters" className="grid grid-cols-1 gap-3 border-t border-gray-800 pt-4 sm:grid-cols-2 xl:grid-cols-3">
        {showRefreshFrequency ? <select
          value={refreshFrequency}
          onChange={(e) => onChange('refreshFrequency', e.target.value)}
          aria-label="Filter by refresh frequency"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">Any refresh</option>
          {refreshFrequencies.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}

        {showAggregationLevel ? <select
          value={aggregationLevel}
          onChange={(e) => onChange('aggregationLevel', e.target.value)}
          aria-label="Filter by aggregation level"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">Any aggregation</option>
          {aggregationLevels.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}

        {showPrivacyLevel ? <select
          value={privacyLevel}
          onChange={(e) => onChange('privacyLevel', e.target.value)}
          aria-label="Filter by privacy level"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">Any privacy level</option>
          {privacyLevels.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}

        {showPricingModel ? <select
          value={pricingModel}
          onChange={(e) => onChange('pricingModel', e.target.value)}
          aria-label="Filter by pricing model"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        >
          <option value="all">Any pricing model</option>
          {pricingModels.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select> : null}

        <input
          type="number"
          min="0"
          value={minPrice}
          onChange={(e) => onChange('minPrice', e.target.value)}
          placeholder="Min price"
          aria-label="Minimum price"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        />

        <input
          type="number"
          min="0"
          value={maxPrice}
          onChange={(e) => onChange('maxPrice', e.target.value)}
          placeholder="Max price"
          aria-label="Maximum price"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        />

        <input
          type="number"
          min="0"
          max="100"
          value={minQuality}
          onChange={(e) => onChange('minQuality', e.target.value)}
          placeholder="Min quality"
          aria-label="Minimum quality score"
          className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
        />
      </div> : null}
    </div>
  );
}
