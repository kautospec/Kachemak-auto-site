import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check, Clock, Copy, Phone, X } from "lucide-react";
import { OutlineButton, PrimaryButton } from "../components/Buttons";
import { PageHero } from "../components/SectionHeading";
import {
  accessoryTypeGroups,
  applicationTypeOptions,
  audioUpgradeOptions,
  categoryFromSearch,
  lightingTypeOptions,
  droneMobileOptions,
  preferredRemoteOptions,
  quoteCategories,
  quoteCategoryById,
  startTypeOptions,
  transmissionOptions,
  vehicleClassOptions,
  type QuoteCategoryId,
} from "../data/quoteCategories";
import { shop } from "../data/site";
import { modelsForMake, vehicleMakes, vehicleYears } from "../data/vehicles";
import {
  QUOTE_REPLY_PROMISE,
  categoryDetailRows,
  categoryUsesTrim,
  emptyQuoteDraft,
  formatQuoteSummary,
  heardAboutLabel,
  heardAboutOptions,
  isValidEmail,
  phoneDigits,
  preferredContactOptions,
  preferredTimeframeOptions,
  vehicleLabel,
  type PreferredContact,
  type QuoteDraft,
} from "../lib/quote";
import {
  MAX_QUOTE_PHOTOS,
  compressQuotePhoto,
  type QuotePhoto,
} from "../lib/quotePhotos";

const controlClass =
  "mt-2 h-10 w-full min-w-0 rounded-sm border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground";

const selectClass = `${controlClass} appearance-none bg-[length:12px_8px] bg-[right_12px_center] bg-no-repeat pr-9`;

const selectChevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23A0A8B1' d='M1.2.7 6 5.5 10.8.7 12 1.9 6 7.9 0 1.9z'/%3E%3C/svg%3E\")";

export function BookPage() {
  const [params, setParams] = useSearchParams();
  const [paramsReady, setParamsReady] = useState(false);
  const category = categoryFromSearch(
    paramsReady ? params.get("category") : null,
    paramsReady ? params.get("service") : null,
  );
  const [draft, setDraft] = useState<QuoteDraft>(emptyQuoteDraft);
  const [photos, setPhotos] = useState<QuotePhoto[]>([]);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [sendFailed, setSendFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    category: QuoteCategoryId;
    draft: QuoteDraft;
    photoCount: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const photosRef = useRef(photos);
  photosRef.current = photos;

  const models = modelsForMake(draft.make);
  const activeCategory = quoteCategoryById(category);
  const emailRequired = draft.preferredContact === "Email";

  useEffect(() => {
    setParamsReady(true);
  }, []);

  useEffect(() => {
    if (!paramsReady) return;
    if (params.get("category") === category) return;
    setParams({ category }, { replace: true });
  }, [category, params, paramsReady, setParams]);

  useEffect(() => {
    return () => {
      for (const photo of photosRef.current) {
        URL.revokeObjectURL(photo.previewUrl);
      }
    };
  }, []);

  function update<K extends keyof QuoteDraft>(key: K, value: QuoteDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    if (error) setError("");
    if (sendFailed) setSendFailed(false);
  }

  function selectCategory(next: QuoteCategoryId) {
    if (submitting) return;
    setParams({ category: next }, { replace: true });
    if (submitted) setSubmitted(null);
    if (error) setError("");
    if (sendFailed) setSendFailed(false);
  }

  function onMakeChange(make: string) {
    setDraft((current) => ({
      ...current,
      make,
      model: "",
      modelOther: "",
      makeOther: make === "Other" ? current.makeOther : "",
    }));
    if (error) setError("");
    if (sendFailed) setSendFailed(false);
  }

  function onModelChange(model: string) {
    setDraft((current) => ({
      ...current,
      model,
      modelOther: model === "Other" ? current.modelOther : "",
    }));
    if (error) setError("");
    if (sendFailed) setSendFailed(false);
  }

  function clearPhotos() {
    setPhotos((current) => {
      for (const photo of current) URL.revokeObjectURL(photo.previewUrl);
      return [];
    });
  }

  function removePhoto(id: string) {
    setPhotos((current) => {
      const next = current.filter((photo) => photo.id !== id);
      const removed = current.find((photo) => photo.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return next;
    });
    if (error) setError("");
  }

  async function onPhotosSelected(fileList: FileList | null) {
    if (!fileList?.length || photoBusy || submitting) return;
    const remaining = MAX_QUOTE_PHOTOS - photos.length;
    if (remaining <= 0) {
      setError("You can attach up to 3 photos.");
      return;
    }

    const files = Array.from(fileList).slice(0, remaining);
    setPhotoBusy(true);
    setError("");
    try {
      const compressed: QuotePhoto[] = [];
      for (const file of files) {
        compressed.push(await compressQuotePhoto(file));
      }
      setPhotos((current) => [...current, ...compressed].slice(0, MAX_QUOTE_PHOTOS));
      if (fileList.length > remaining) {
        setError("You can attach up to 3 photos.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not add that photo.");
    } finally {
      setPhotoBusy(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || photoBusy) return;
    const next: QuoteDraft = {
      ...draft,
      firstName: draft.firstName.trim(),
      lastName: draft.lastName.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      heardAboutOther: draft.heardAbout === "Other" ? draft.heardAboutOther.trim() : "",
      makeOther: draft.makeOther.trim(),
      modelOther: draft.modelOther.trim(),
      trimLevel: draft.trimLevel.trim(),
      notes: draft.notes.trim(),
    };

    if (!next.firstName || !next.lastName || !next.phone) {
      setError("First name, last name, and phone number are required.");
      return;
    }
    if (phoneDigits(next.phone).length < 10) {
      setError("Enter a phone number with at least 10 digits.");
      return;
    }
    if (next.preferredContact === "Email" && !next.email) {
      setError("Add an email so we can reach you that way.");
      return;
    }
    if (next.email && !isValidEmail(next.email)) {
      setError("Enter a valid email, or leave it blank.");
      return;
    }
    if (!next.year || !next.make) {
      setError("Select the vehicle year and make.");
      return;
    }
    if (next.make === "Other" && !next.makeOther) {
      setError("Enter the make and model.");
      return;
    }
    if (next.make !== "Other" && !next.model) {
      setError("Select the vehicle model.");
      return;
    }
    if (next.make !== "Other" && next.model === "Other" && !next.modelOther) {
      setError("Enter the vehicle model.");
      return;
    }
    if (category === "remote-start" && (!next.transmission || !next.startType)) {
      setError("Select the transmission and key type.");
      return;
    }
    if (category === "lighting" && !next.lightingType) {
      setError("Select the lighting type.");
      return;
    }
    if (category === "car-audio" && !next.audioUpgrade) {
      setError("Select the audio upgrade.");
      return;
    }
    if (category === "rust-prevention" && (!next.vehicleClass || !next.applicationType)) {
      setError("Select the vehicle class and application type.");
      return;
    }
    if (category === "truck-accessories" && !next.accessoryType) {
      setError("Select the accessory type.");
      return;
    }

    setError("");
    setSendFailed(false);
    setDraft(next);
    setSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          ...next,
          honeypot,
          photos: photos.map((photo) => ({
            filename: photo.filename,
            type: photo.type,
            data: photo.data,
          })),
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !result?.ok) {
        setSendFailed(true);
        setError(result?.error || "We could not send your request.");
        return;
      }

      setSubmitted({ category, draft: next, photoCount: photos.length });
      window.requestAnimationFrame(() => {
        document.getElementById("quote-summary")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch {
      setSendFailed(true);
      setError("We could not send your request.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copySummary() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(formatQuoteSummary(submitted.category, submitted.draft));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy the request.");
    }
  }

  function resetRequest() {
    setSubmitted(null);
    setDraft(emptyQuoteDraft);
    clearPhotos();
    setError("");
    setSendFailed(false);
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8 lg:pt-24">
      <PageHero
        kicker="Spec builder"
        title="Request a"
        accent="quote"
        body="Choose the job, tell us the vehicle, and we will come back with the parts, the labor and a date in the bay."
      />
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Equipment requires two business day lead time.
      </p>
      <p className="mt-4 max-w-2xl border-l border-primary/50 pl-4 text-sm leading-relaxed text-foreground/90">
        {QUOTE_REPLY_PROMISE}
      </p>

      <div
        className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
        role="tablist"
        aria-label="Quote category"
      >
        {quoteCategories.map((item, index) => {
          const selected = item.id === category;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectCategory(item.id)}
              className={`min-h-16 rounded-sm border px-3 py-3 text-left transition-colors ${
                index === quoteCategories.length - 1 ? "col-span-2 sm:col-span-1" : ""
              } ${
                selected
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span className="block font-mono text-[10px] uppercase leading-snug tracking-[0.14em] sm:tracking-[0.16em]">
                {item.shortLabel}
              </span>
              <span className="mt-1 hidden text-xs leading-snug text-foreground/70 lg:block">
                {item.id === "rust-prevention" ? "Undercoating" : item.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[1.4fr_1fr]">
        {submitted ? (
          <div id="quote-summary" className="min-w-0 rounded-sm border border-primary/30 bg-card p-6 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary text-primary-foreground glow-cyan">
              <Check className="h-5 w-5" strokeWidth={3} />
            </span>
            <h2 className="mt-6 font-heading text-3xl uppercase tracking-tight">Request sent</h2>
            <p className="mt-3 text-muted-foreground">
              Thanks {submitted.draft.firstName}. We received your{" "}
              {quoteCategoryById(submitted.category).label.toLowerCase()} request
              {vehicleLabel(submitted.draft) ? ` for your ${vehicleLabel(submitted.draft)}` : ""}.
            </p>
            <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-relaxed text-foreground/90">
              {QUOTE_REPLY_PROMISE}
            </p>
            <dl className="mt-6 space-y-3 rounded-sm border border-border bg-background p-5 text-sm">
              <SummaryRow label="Category" value={quoteCategoryById(submitted.category).label} />
              <SummaryRow label="First Name" value={submitted.draft.firstName} />
              <SummaryRow label="Last Name" value={submitted.draft.lastName} />
              <SummaryRow label="Phone" value={submitted.draft.phone} />
              <SummaryRow label="Email" value={submitted.draft.email || "Not provided"} />
              <SummaryRow label="Preferred Contact" value={submitted.draft.preferredContact} />
              <SummaryRow
                label="Preferred Timeframe"
                value={submitted.draft.preferredTimeframe || "Not specified"}
              />
              <SummaryRow label="How You Heard About Us" value={heardAboutLabel(submitted.draft)} />
              <SummaryRow label="Year" value={submitted.draft.year} />
              <SummaryRow
                label="Make"
                value={submitted.draft.make === "Other" ? "Other" : submitted.draft.make}
              />
              <SummaryRow
                label={submitted.draft.make === "Other" ? "Make / Model" : "Model"}
                value={
                  submitted.draft.make === "Other"
                    ? submitted.draft.makeOther
                    : submitted.draft.model === "Other"
                      ? submitted.draft.modelOther
                      : submitted.draft.model
                }
              />
              {categoryUsesTrim(submitted.category) && submitted.draft.trimLevel ? (
                <SummaryRow label="Trim Level" value={submitted.draft.trimLevel} />
              ) : null}
              <SummaryRow label="Vehicle" value={vehicleLabel(submitted.draft)} />
              {categoryDetailRows(submitted.category, submitted.draft).map((row) => (
                <SummaryRow key={row.label} label={row.label} value={row.value} />
              ))}
              <SummaryRow
                label="Photos"
                value={submitted.photoCount ? `${submitted.photoCount} attached` : "None"}
              />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Notes
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-foreground/90">
                  {submitted.draft.notes || "None"}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton type="button" onClick={resetRequest} className="h-10 px-6">
                Send another request
              </PrimaryButton>
              <OutlineButton type="button" onClick={copySummary} className="h-10 px-6">
                <Copy className="mr-2 h-4 w-4" />
                {copied ? "Copied" : "Copy request"}
              </OutlineButton>
            </div>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="min-w-0 rounded-sm border border-border bg-card p-6 sm:p-8"
            noValidate
          >
            {category === "remote-start" ? (
              <div>
                <p className="label-mono">What We Install</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {[
                    "Arctic Start remotes",
                    "Bypass modules",
                    "DroneMobile",
                    "OEM-grade installation and wiring",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <>
                <p className="label-mono">{activeCategory.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{activeCategory.blurb}</p>
              </>
            )}

            <fieldset className="mt-6">
              <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Contact info
              </legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field
                  id="first-name"
                  label="First Name *"
                  value={draft.firstName}
                  onChange={(value) => update("firstName", value)}
                  placeholder="Sam"
                  autoComplete="given-name"
                />
                <Field
                  id="last-name"
                  label="Last Name *"
                  value={draft.lastName}
                  onChange={(value) => update("lastName", value)}
                  placeholder="Miller"
                  autoComplete="family-name"
                />
                <Field
                  id="phone"
                  label="Phone Number *"
                  type="tel"
                  value={draft.phone}
                  onChange={(value) => update("phone", value)}
                  placeholder="(907) 555-0100"
                  autoComplete="tel"
                />
                <Field
                  id="email"
                  label={emailRequired ? "Email *" : "Email"}
                  type="email"
                  value={draft.email}
                  onChange={(value) => update("email", value)}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
              </div>
              <div className="mt-5">
                <PillGroup
                  legend="Preferred way to reach you"
                  name="preferred-contact"
                  value={draft.preferredContact}
                  options={preferredContactOptions}
                  onChange={(value) => update("preferredContact", value as PreferredContact)}
                />
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Vehicle details
              </legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-3">
                <SelectField
                  id="year"
                  label="Year *"
                  value={draft.year}
                  onChange={(value) => update("year", value)}
                  options={vehicleYears}
                  placeholder="Select year"
                />
                <SelectField
                  id="make"
                  label="Make *"
                  value={draft.make}
                  onChange={onMakeChange}
                  options={vehicleMakes}
                  placeholder="Select make"
                />
                {draft.make === "Other" ? (
                  <div className="sm:col-span-3">
                    <Field
                      id="make-other"
                      label="Make / Model *"
                      value={draft.makeOther}
                      onChange={(value) => update("makeOther", value)}
                      placeholder="Year, make and model"
                    />
                  </div>
                ) : (
                  <SelectField
                    id="model"
                    label="Model *"
                    value={draft.model}
                    onChange={onModelChange}
                    options={models}
                    placeholder={draft.make ? "Select model" : "Select make first"}
                    disabled={!draft.make}
                  />
                )}
              </div>
              {draft.make !== "Other" && draft.model === "Other" ? (
                <div className="mt-5">
                  <Field
                    id="model-other"
                    label="Model *"
                    value={draft.modelOther}
                    onChange={(value) => update("modelOther", value)}
                    placeholder="Enter the model"
                  />
                </div>
              ) : null}
              {categoryUsesTrim(category) ? (
                <div className="mt-5">
                  <Field
                    id="trim-level"
                    label="Trim Level"
                    value={draft.trimLevel}
                    onChange={(value) => update("trimLevel", value)}
                    placeholder="e.g. XLT, Lariat, SR5, Limited"
                  />
                </div>
              ) : null}
            </fieldset>

            <fieldset className="mt-8">
              <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                {activeCategory.label}
              </legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {category === "remote-start" ? (
                  <>
                    <SelectField
                      id="transmission"
                      label="Transmission *"
                      value={draft.transmission}
                      onChange={(value) => update("transmission", value)}
                      options={transmissionOptions}
                      placeholder="Select transmission"
                    />
                    <SelectField
                      id="start-type"
                      label="Key Type *"
                      value={draft.startType}
                      onChange={(value) => update("startType", value)}
                      options={startTypeOptions}
                      placeholder="Select key type"
                    />
                    <SelectField
                      id="preferred-remote"
                      label="Preferred Remote"
                      value={draft.preferredControl}
                      onChange={(value) => update("preferredControl", value)}
                      options={preferredRemoteOptions}
                      placeholder="Not sure yet / Recommend for me"
                      includePlaceholder={false}
                    />
                    <SelectField
                      id="drone-mobile"
                      label="DroneMobile"
                      value={draft.droneMobile}
                      onChange={(value) => update("droneMobile", value)}
                      options={droneMobileOptions}
                      placeholder="Select Yes or No"
                    />
                  </>
                ) : null}
                {category === "lighting" ? (
                  <div className="sm:col-span-2">
                    <SelectField
                      id="lighting-type"
                      label="Lighting Type *"
                      value={draft.lightingType}
                      onChange={(value) => update("lightingType", value)}
                      options={lightingTypeOptions}
                      placeholder="Select lighting type"
                    />
                  </div>
                ) : null}
                {category === "car-audio" ? (
                  <div className="sm:col-span-2">
                    <SelectField
                      id="audio-upgrade"
                      label="Audio Upgrade *"
                      value={draft.audioUpgrade}
                      onChange={(value) => update("audioUpgrade", value)}
                      options={audioUpgradeOptions}
                      placeholder="Select audio upgrade"
                    />
                  </div>
                ) : null}
                {category === "rust-prevention" ? (
                  <>
                    <SelectField
                      id="vehicle-class"
                      label="Vehicle Class *"
                      value={draft.vehicleClass}
                      onChange={(value) => update("vehicleClass", value)}
                      options={vehicleClassOptions}
                      placeholder="Select vehicle class"
                    />
                    <SelectField
                      id="application-type"
                      label="Application Type *"
                      value={draft.applicationType}
                      onChange={(value) => update("applicationType", value)}
                      options={applicationTypeOptions}
                      placeholder="Select application type"
                    />
                  </>
                ) : null}
                {category === "truck-accessories" ? (
                  <div className="sm:col-span-2">
                    <SelectField
                      id="accessory-type"
                      label="Accessory Type *"
                      value={draft.accessoryType}
                      onChange={(value) => update("accessoryType", value)}
                      groups={accessoryTypeGroups}
                      placeholder="Select accessory type"
                    />
                  </div>
                ) : null}
              </div>
            </fieldset>

            <div className="mt-8">
              <PillGroup
                legend="Preferred timeframe"
                name="preferred-timeframe"
                value={draft.preferredTimeframe}
                options={preferredTimeframeOptions}
                optional
                onChange={(value) =>
                  update("preferredTimeframe", draft.preferredTimeframe === value ? "" : value)
                }
              />
            </div>

            <div className="mt-8">
              <SelectField
                id="heard-about"
                label="How did you hear about us?"
                value={draft.heardAbout}
                onChange={(value) => {
                  setDraft((current) => ({
                    ...current,
                    heardAbout: value,
                    heardAboutOther: value === "Other" ? current.heardAboutOther : "",
                  }));
                  if (error) setError("");
                }}
                options={heardAboutOptions}
                placeholder="Optional"
              />
              {draft.heardAbout === "Other" ? (
                <div className="mt-5">
                  <Field
                    id="heard-about-other"
                    label="Tell us more"
                    value={draft.heardAboutOther}
                    onChange={(value) => update("heardAboutOther", value)}
                    placeholder="Anything you'd like to add"
                  />
                </div>
              ) : null}
            </div>

            <div className="mt-8">
              <label
                htmlFor="notes"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Notes / Project Details
              </label>
              <textarea
                id="notes"
                value={draft.notes}
                onChange={(event) => update("notes", event.target.value)}
                rows={5}
                placeholder={
                  category === "lighting"
                    ? "Tell us about your lighting project — bulbs, housings, taillights, bars, pods, or interior lighting."
                    : category === "truck-accessories"
                      ? "Tell us what you're looking to outfit — tonneau cover, camper shell, winch, floor mats, or anything else."
                      : "What do you want done, any existing gear, and when you would like to get it in."
                }
                className="mt-2 w-full min-w-0 rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="mt-8">
              <label
                htmlFor="quote-photos"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Photos
              </label>
              <p className="mt-2 text-sm text-muted-foreground">
                Optional. Add up to 3 photos of the vehicle or the gear you have in mind.
              </p>
              <input
                id="quote-photos"
                type="file"
                accept="image/*"
                multiple
                disabled={photoBusy || submitting || photos.length >= MAX_QUOTE_PHOTOS}
                onChange={(event) => {
                  void onPhotosSelected(event.target.files);
                  event.target.value = "";
                }}
                className="mt-3 block w-full min-w-0 text-sm text-muted-foreground file:mr-3 file:rounded-sm file:border file:border-primary/40 file:bg-transparent file:px-3 file:py-2 file:font-mono file:text-[11px] file:uppercase file:tracking-[0.16em] file:text-foreground hover:file:border-primary hover:file:text-primary"
              />
              {photoBusy ? (
                <p className="mt-2 text-sm text-muted-foreground">Preparing photos...</p>
              ) : null}
              {photos.length ? (
                <ul className="mt-4 grid grid-cols-3 gap-3">
                  {photos.map((photo) => (
                    <li key={photo.id} className="relative overflow-hidden rounded-sm border border-border bg-background">
                      <img
                        src={photo.previewUrl}
                        alt=""
                        className="aspect-square h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-sm bg-background/90 text-foreground hover:text-primary"
                        aria-label={`Remove ${photo.filename}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="company-website">Company website</label>
              <input
                id="company-website"
                name="honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            {error ? (
              <p className="mt-4 text-sm text-destructive">
                {error}
                {sendFailed ? (
                  <>
                    {" "}
                    Call{" "}
                    <a href={shop.phoneHref} className="underline underline-offset-2">
                      {shop.phone}
                    </a>{" "}
                    or email{" "}
                    <a href={`mailto:${shop.email}`} className="underline underline-offset-2">
                      {shop.email}
                    </a>
                    .
                  </>
                ) : null}
              </p>
            ) : null}

            <p className="mt-6 border-l border-primary/50 pl-4 text-sm leading-relaxed text-foreground/90">
              {QUOTE_REPLY_PROMISE}
            </p>
            <PrimaryButton type="submit" className="mt-4 w-full" disabled={submitting || photoBusy}>
              {submitting ? "Sending..." : "Send Request"}
              {submitting ? null : <ArrowRight className="ml-2 h-4 w-4" />}
            </PrimaryButton>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              No spam. We only use this to quote your job.
            </p>
          </form>
        )}

        <aside className="min-w-0 space-y-4">
          <div className="rounded-sm border border-border bg-card p-6">
            <p className="label-mono">Prefer to talk?</p>
            <a
              href={shop.phoneHref}
              className="mt-3 flex items-center gap-3 font-heading text-3xl uppercase leading-none tracking-tight transition-colors hover:text-primary"
            >
              <Phone className="h-5 w-5 text-primary" />
              {shop.phone}
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Call us.</p>
          </div>
          <div className="rounded-sm border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <p className="label-mono">Shop hours</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {shop.hours.map((entry) => (
                <li key={entry.day} className="flex items-baseline justify-between gap-3">
                  <span className="text-muted-foreground">{entry.day}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/80">
                    {entry.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-sm border border-primary/25 bg-primary/5 p-6">
            <p className="label-mono">What happens next</p>
            <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-primary">01</span>
                We read the request and check fitment for your vehicle.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-primary">02</span>
                You get a written quote covering parts and labor.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-primary">03</span>
                We book the bay and order the gear.
              </li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={controlClass}
      />
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  groups,
  placeholder,
  disabled = false,
  includePlaceholder = true,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  groups?: readonly { label: string; options: readonly string[] }[];
  placeholder: string;
  disabled?: boolean;
  includePlaceholder?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className={`${selectClass} disabled:cursor-not-allowed disabled:opacity-60`}
        style={{ backgroundImage: selectChevron }}
      >
        {includePlaceholder ? <option value="">{placeholder}</option> : null}
        {groups
          ? groups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </optgroup>
            ))
          : options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
      </select>
    </div>
  );
}

function PillGroup({
  legend,
  name,
  value,
  options,
  onChange,
  optional = false,
}: {
  legend: string;
  name: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  optional?: boolean;
}) {
  return (
    <fieldset>
      <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {legend}
        {optional ? "" : " *"}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={legend}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <label
              key={option}
              className={`inline-flex cursor-pointer items-center rounded-sm border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                selected
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              {option}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </dt>
      <dd className="text-foreground/90 sm:text-right">{value}</dd>
    </div>
  );
}
