import React, { useState } from 'react';
import { Search, Plus, Send, CheckCircle2, Info, X } from 'lucide-react';
import { LanguageCode, MarketplaceEnquiry, MarketplaceListing } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface VillageExchangeProps {
  language: LanguageCode;
  demoListings: MarketplaceListing[];
  userListings: MarketplaceListing[];
  enquiries: MarketplaceEnquiry[];
  onCreateListing: (listing: MarketplaceListing) => void;
  onSendEnquiry: (enquiry: MarketplaceEnquiry) => void;
}

const CATEGORIES: MarketplaceListing['category'][] = [
  'Agricultural residues',
  'Organic waste',
  'Compost & soil products',
  'Biomass products',
  'Other recovered materials',
];

export const VillageExchange: React.FC<VillageExchangeProps> = ({
  language,
  demoListings,
  userListings,
  enquiries,
  onCreateListing,
  onSendEnquiry,
}) => {
  const t = TRANSLATIONS[language];
  const kgUnit = language === 'kn' ? 'ಕೆಜಿ' : language === 'hi' ? 'किग्रा' : 'kg';

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Supply' | 'Demand'>('All');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeEnquiryListing, setActiveEnquiryListing] = useState<MarketplaceListing | null>(null);

  const [newType, setNewType] = useState<'Supply' | 'Demand'>('Supply');
  const [newCategory, setNewCategory] = useState<MarketplaceListing['category']>('Agricultural residues');
  const [newMaterial, setNewMaterial] = useState('');
  const [newQty, setNewQty] = useState('500');
  const [newDistrict, setNewDistrict] = useState('');
  const [newState, setNewState] = useState(language === 'kn' ? 'ಕರ್ನಾಟಕ' : language === 'hi' ? 'कर्नाटक' : 'Karnataka');
  const [newCondition, setNewCondition] = useState(t.exchange.createModal.conditionDefault);
  const [newPrice, setNewPrice] = useState('4');
  const [newUse, setNewUse] = useState('');
  const [newParticipantIdx, setNewParticipantIdx] = useState(0);
  const [createError, setCreateError] = useState<string | null>(null);

  const [senderName, setSenderName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [requestedKg, setRequestedKg] = useState('250');
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const allListings = [...userListings, ...demoListings];

  const filtered = allListings.filter((item) => {
    const matchesSearch =
      !searchQuery.trim() ||
      item.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.intendedUse.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesType = typeFilter === 'All' || item.listingType === typeFilter;
    return matchesSearch && matchesCat && matchesType;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);

    const qty = Number(newQty);
    const price = newPrice.trim() ? Number(newPrice) : null;

    if (!newMaterial.trim() || !newDistrict.trim() || !newUse.trim()) {
      setCreateError(t.exchange.createModal.errMissingFields);
      return;
    }
    if (!Number.isFinite(qty) || qty <= 0) {
      setCreateError(t.exchange.createModal.errQty);
      return;
    }

    const listing: MarketplaceListing = {
      id: `user-mkt-${Date.now()}`,
      isDemo: false,
      listingType: newType,
      category: newCategory,
      material: newMaterial.trim(),
      quantityKg: qty,
      district: newDistrict.trim(),
      state: newState.trim() || (language === 'kn' ? 'ಭಾರತ' : language === 'hi' ? 'भारत' : 'India'),
      condition: newCondition.trim(),
      availability: t.exchange.userBadge,
      indicativePriceInrPerKg: price !== null && Number.isFinite(price) ? price : null,
      intendedUse: newUse.trim(),
      participantType:
        t.exchange.createModal.participants[newParticipantIdx] ??
        t.exchange.createModal.participants[0],
      enquiryStatus: 'Awaiting Response',
    };

    onCreateListing(listing);
    setShowCreateModal(false);
    setNewMaterial('');
    setNewDistrict('');
    setNewUse('');
    setToastMsg(`${t.exchange.createModal.toastPublishedPrefix} "${listing.material}"`);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEnquiryListing) return;
    setEnquiryError(null);

    const qty = Number(requestedKg);
    if (!senderName.trim() || !contactInfo.trim()) {
      setEnquiryError(t.exchange.enquiryModal.errMissingContact);
      return;
    }
    if (!Number.isFinite(qty) || qty <= 0) {
      setEnquiryError(t.exchange.enquiryModal.errQty);
      return;
    }

    onSendEnquiry({
      id: `enq-${Date.now()}`,
      listingId: activeEnquiryListing.id,
      listingTitle: activeEnquiryListing.material,
      senderName: senderName.trim(),
      contactInfo: contactInfo.trim(),
      requestedKg: qty,
      message: enquiryMsg.trim() || t.exchange.enquiryModal.defaultMsg,
      createdAt: new Date().toISOString(),
    });

    setToastMsg(
      activeEnquiryListing.isDemo
        ? `${t.exchange.enquiryModal.toastDemoLogged} "${activeEnquiryListing.material}"`
        : `${t.exchange.enquiryModal.toastUserLogged} "${activeEnquiryListing.material}"`
    );
    setActiveEnquiryListing(null);
    setSenderName('');
    setContactInfo('');
    setEnquiryMsg('');
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
            {t.exchange.pageTitle}
          </h1>
          <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
            {t.exchange.pageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setNewCondition(t.exchange.createModal.conditionDefault);
            setShowCreateModal(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] text-white text-sm font-semibold self-start lg:self-auto cursor-pointer transition-colors"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{t.exchange.postBtn}</span>
        </button>
      </div>

      {/* Transparency Banner */}
      <div className="p-4 rounded-xl bg-[#D49A2A]/12 border border-[#D49A2A]/30 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#8A5A08] dark:text-[#F4CB73] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#6D4705] dark:text-[#F4CB73] leading-relaxed">
          <strong className="font-semibold">{t.exchange.demoBannerTitle} </strong>
          {t.exchange.demoBannerBody}
        </p>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-[#1B4D3E]/12 dark:bg-[#2A6F59]/25 border border-[#1B4D3E]/25 text-xs text-[#1B4D3E] dark:text-[#A3D9B1] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{toastMsg}</span>
          </div>
          <button type="button" onClick={() => setToastMsg(null)} className="underline cursor-pointer">
            {t.cta.dismiss}
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#6B7A70] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.exchange.searchPlaceholder}
            aria-label={t.exchange.searchAria}
            className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-xl bg-white dark:bg-[#142119] border border-[#17231B]/12 dark:border-white/12 text-sm"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label={t.exchange.filterCategoryAria}
          className="px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white dark:bg-[#142119] border border-[#17231B]/12 dark:border-white/12 text-sm"
        >
          <option value="All">{t.exchange.allCategories}</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t.exchange.categoriesMap[c]}
            </option>
          ))}
        </select>

        <div className="inline-flex p-1 rounded-xl bg-[#E9E4D8] dark:bg-[#17261D] self-start">
          {(['All', 'Supply', 'Demand'] as const).map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTypeFilter(tp)}
              className={`px-3.5 py-2 min-h-[36px] rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                typeFilter === tp
                  ? 'bg-white dark:bg-[#273D30] text-[#17231B] dark:text-white shadow-xs'
                  : 'text-[#4A5A4F] dark:text-[#9CB0A2]'
              }`}
            >
              {t.exchange.typesMap[tp]}
            </button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-10 text-center space-y-3">
          <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2]">
            {t.exchange.emptyStateMsg}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('All');
              setTypeFilter('All');
            }}
            className="px-4 py-2 rounded-lg bg-[#1B4D3E] text-white text-xs font-semibold cursor-pointer"
          >
            {t.exchange.clearFiltersBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => {
            const hasSentEnquiry = enquiries.some((enq) => enq.listingId === item.id);
            const localizedStatus = hasSentEnquiry
              ? t.exchange.statusSent
              : item.enquiryStatus === 'Open (Demo)'
              ? t.exchange.statusOpenDemo
              : t.exchange.statusAwaiting;

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7A70] dark:text-[#9CB0A2]">
                    <span>
                      {t.exchange.typesMap[item.listingType]} · {t.exchange.categoriesMap[item.category]}
                    </span>
                    <span className="font-medium text-[#8A5A08] dark:text-[#F0C15A]">
                      {item.isDemo ? t.exchange.demoBadge : t.exchange.userBadge}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#17231B] dark:text-[#ECF2EC]">
                    {item.material}
                  </h2>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#17231B]/8 dark:border-white/8 text-xs">
                    <div>
                      <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">{t.exchange.qtyLabel}</span>
                      <span className="font-semibold tabular-nums">
                        {item.quantityKg.toLocaleString('en-IN')} {kgUnit}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">{t.exchange.priceLabel}</span>
                      <span className="font-semibold tabular-nums">
                        {item.indicativePriceInrPerKg !== null
                          ? `₹${item.indicativePriceInrPerKg.toFixed(2)}/${kgUnit}`
                          : t.exchange.negotiable}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">{t.exchange.locationLabel}</span>
                      <span className="font-medium">
                        {item.district}, {item.state}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">{t.exchange.participantLabel}</span>
                      <span className="font-medium">{item.participantType}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-[#4A5A4F] dark:text-[#B5C6BA]">
                    <p>
                      <strong className="text-[#17231B] dark:text-[#ECF2EC]">{t.exchange.conditionLabel} </strong>
                      {item.condition}
                    </p>
                    <p>
                      <strong className="text-[#17231B] dark:text-[#ECF2EC]">{t.exchange.intendedUseLabel} </strong>
                      {item.intendedUse}
                    </p>
                    <p>
                      <strong className="text-[#17231B] dark:text-[#ECF2EC]">{t.exchange.availabilityLabel} </strong>
                      {item.availability} · {localizedStatus}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveEnquiryListing(item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] text-white text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{hasSentEnquiry ? t.exchange.followUpEnquiryBtn : t.exchange.sendEnquiryBtn}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Cooperative Aggregation Architecture Note */}
      <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-[#EDF3EE] dark:bg-[#13231A] p-6 space-y-2">
        <h3 className="font-display text-base font-bold text-[#17231B] dark:text-[#ECF2EC]">
          {t.exchange.fpoTitle}
        </h3>
        <p className="text-xs sm:text-sm text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed">
          {t.exchange.fpoDesc}
        </p>
      </div>

      {/* Create Listing Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <form
            onSubmit={handleCreateSubmit}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#142119] border border-[#17231B]/12 dark:border-white/12 p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{t.exchange.createModal.title}</h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                aria-label={t.exchange.createModal.closeAria}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {createError && (
              <p className="p-2.5 rounded-lg bg-[#B85335]/12 text-xs text-[#8F351B] dark:text-[#F09A81]">
                {createError}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.typeLabel}</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as 'Supply' | 'Demand')}
                  className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
                >
                  <option value="Supply">{t.exchange.createModal.supplyOpt}</option>
                  <option value="Demand">{t.exchange.createModal.demandOpt}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.categoryLabel}</label>
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as MarketplaceListing['category'])
                  }
                  className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t.exchange.categoriesMap[c]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.materialLabel}</label>
              <input
                type="text"
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                placeholder={t.exchange.createModal.materialPlaceholder}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.qtyLabel}</label>
                <input
                  type="number"
                  min={1}
                  value={newQty}
                  onChange={(e) => setNewQty(e.target.value)}
                  className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.priceLabel}</label>
                <input
                  type="number"
                  step="0.5"
                  min={0}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.districtLabel}</label>
                <input
                  type="text"
                  value={newDistrict}
                  onChange={(e) => setNewDistrict(e.target.value)}
                  placeholder={t.exchange.createModal.districtPlaceholder}
                  className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.stateLabel}</label>
                <input
                  type="text"
                  value={newState}
                  onChange={(e) => setNewState(e.target.value)}
                  className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.conditionLabel}</label>
              <input
                type="text"
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.intendedUseLabel}</label>
              <input
                type="text"
                value={newUse}
                onChange={(e) => setNewUse(e.target.value)}
                placeholder={t.exchange.createModal.intendedUsePlaceholder}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.createModal.participantLabel}</label>
              <select
                value={newParticipantIdx}
                onChange={(e) => setNewParticipantIdx(Number(e.target.value))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              >
                {t.exchange.createModal.participants.map((p, idx) => (
                  <option key={p} value={idx}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-lg border border-[#17231B]/15 dark:border-white/15 text-xs font-medium cursor-pointer"
              >
                {t.cta.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#1B4D3E] text-white text-xs font-semibold cursor-pointer"
              >
                {t.exchange.createModal.saveBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Enquiry Modal */}
      {activeEnquiryListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <form
            onSubmit={handleEnquirySubmit}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#142119] border border-[#17231B]/12 dark:border-white/12 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{t.exchange.enquiryModal.title}</h2>
              <button
                type="button"
                onClick={() => setActiveEnquiryListing(null)}
                aria-label={t.exchange.enquiryModal.closeAria}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">
              {t.exchange.enquiryModal.listingPrefix}{' '}
              <strong className="text-[#17231B] dark:text-white">{activeEnquiryListing.material}</strong> ({activeEnquiryListing.district}, {activeEnquiryListing.state})
            </p>

            {enquiryError && (
              <p className="p-2.5 rounded-lg bg-[#B85335]/12 text-xs text-[#8F351B] dark:text-[#F09A81]">
                {enquiryError}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.enquiryModal.nameLabel}</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={t.exchange.enquiryModal.namePlaceholder}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.enquiryModal.contactLabel}</label>
              <input
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder={t.exchange.enquiryModal.contactPlaceholder}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.enquiryModal.qtyLabel}</label>
              <input
                type="number"
                min={1}
                value={requestedKg}
                onChange={(e) => setRequestedKg(e.target.value)}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.exchange.enquiryModal.msgLabel}</label>
              <textarea
                rows={3}
                value={enquiryMsg}
                onChange={(e) => setEnquiryMsg(e.target.value)}
                placeholder={t.exchange.enquiryModal.msgPlaceholder}
                className="w-full px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveEnquiryListing(null)}
                className="px-4 py-2 rounded-lg border border-[#17231B]/15 dark:border-white/15 text-xs font-medium cursor-pointer"
              >
                {t.cta.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#1B4D3E] text-white text-xs font-semibold cursor-pointer"
              >
                {t.exchange.enquiryModal.submitBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
