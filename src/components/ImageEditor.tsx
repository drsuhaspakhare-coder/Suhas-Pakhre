import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  Check,
  Crop,
  Download,
  FlipHorizontal2,
  Image as ImageIcon,
  RotateCcw,
  RotateCw,
  Sliders,
  Sparkles,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { AWARDS, type GalleryPhoto } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { readFileAsDataUrl } from '../utils/photoStore';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

interface CollectionItem {
  slotKey: string;
  title: string;
  category: string;
  defaultSrc?: string | null;
  galleryCategory?: GalleryPhoto['category'];
}

interface CropRect {
  x: number; // 0..100 (%)
  y: number; // 0..100 (%)
  w: number; // 10..100 (%)
  h: number; // 10..100 (%)
}

type AspectPreset = 'free' | '1:1' | '4:3' | '4:5' | '16:9';

export default function ImageEditor() {
  const {
    isImageEditorOpen,
    editorInitialSlot,
    closeImageEditor,
    allGalleryPhotos,
    photosMap,
    getResolvedSrc,
    saveDataUrlToSlot,
  } = usePortfolio();

  const collectionItems: CollectionItem[] = useMemo(() => {
    const base: CollectionItem[] = [
      ...allGalleryPhotos.map((p) => ({
        slotKey: p.slotKey,
        title: p.title,
        category: p.category,
        defaultSrc: p.src,
        galleryCategory: p.category,
      })),
    ];

    // Ensure awards are present if not already covered
    for (const award of AWARDS) {
      if (award.imageSlot && !base.some((b) => b.slotKey === award.imageSlot)) {
        base.push({
          slotKey: award.imageSlot,
          title: award.title,
          category: 'Awards & Certificates',
          defaultSrc: award.imageSrc,
          galleryCategory: 'Awards & Certificates',
        });
      }
    }
    return base;
  }, [allGalleryPhotos]);

  const [selectedSlot, setSelectedSlot] = useState<string>(editorInitialSlot || 'director-hero');
  const [localSourceUrl, setLocalSourceUrl] = useState<string | null>(null);
  const [sourceError, setSourceError] = useState(false);

  // Adjustment states
  const [rotationDeg, setRotationDeg] = useState<number>(0); // 0, 90, 180, 270
  const [fineAngle, setFineAngle] = useState<number>(0); // -45..45
  const [flipX, setFlipX] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [saturate, setSaturate] = useState<number>(100);
  const [aspectPreset, setAspectPreset] = useState<AspectPreset>('free');
  const [crop, setCrop] = useState<CropRect>({ x: 0, y: 0, w: 100, h: 100 });
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({ w: 800, h: 600 });

  const uploadInputRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    mode: 'move' | 'resize' | null;
    startX: number;
    startY: number;
    startCrop: CropRect;
  }>({ mode: null, startX: 0, startY: 0, startCrop: { x: 0, y: 0, w: 100, h: 100 } });

  useEffect(() => {
    if (isImageEditorOpen) {
      setSelectedSlot(editorInitialSlot || 'director-hero');
      setLocalSourceUrl(null);
      setSavedNotice(false);
    }
  }, [isImageEditorOpen, editorInitialSlot]);

  const currentItem = useMemo(
    () => collectionItems.find((i) => i.slotKey === selectedSlot) || collectionItems[0],
    [collectionItems, selectedSlot]
  );

  const activeImageUrl = useMemo(() => {
    if (localSourceUrl) return localSourceUrl;
    if (!currentItem) return null;
    return getResolvedSrc(currentItem.slotKey, currentItem.defaultSrc);
  }, [localSourceUrl, currentItem, getResolvedSrc]);

  useEffect(() => {
    setSourceError(false);
    setUploadError(null);
    setSavedNotice(false);
    resetAdjustments();
  }, [selectedSlot]);

  useModalFocusTrap(isImageEditorOpen, modalRef, closeImageEditor);

  function resetAdjustments() {
    setRotationDeg(0);
    setFineAngle(0);
    setFlipX(false);
    setBrightness(100);
    setContrast(100);
    setSaturate(100);
    setAspectPreset('free');
    setCrop({ x: 0, y: 0, w: 100, h: 100 });
  }

  const applyAspectPreset = (preset: AspectPreset) => {
    setAspectPreset(preset);
    if (preset === 'free') {
      setCrop({ x: 0, y: 0, w: 100, h: 100 });
      return;
    }
    const ratioMap: Record<Exclude<AspectPreset, 'free'>, number> = {
      '1:1': 1,
      '4:3': 4 / 3,
      '4:5': 4 / 5,
      '16:9': 16 / 9,
    };
    const targetRatio = ratioMap[preset];
    const imgRatio = naturalSize.w / Math.max(1, naturalSize.h);

    let w = 84;
    let h = (w * imgRatio) / targetRatio;
    if (h > 88) {
      h = 88;
      w = (h * targetRatio) / imgRatio;
    }
    w = Math.min(100, Math.max(20, Math.round(w)));
    h = Math.min(100, Math.max(20, Math.round(h)));
    setCrop({
      x: Math.round((100 - w) / 2),
      y: Math.round((100 - h) / 2),
      w,
      h,
    });
  };

  const handleUploadLocal = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setLocalSourceUrl(dataUrl);
      setSourceError(false);
      resetAdjustments();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to load image file.');
    }
    e.target.value = '';
  };

  // Interactive pointer dragging for crop box
  const onCropPointerDown = (
    e: ReactPointerEvent<HTMLDivElement | HTMLButtonElement>,
    mode: 'move' | 'resize'
  ) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startCrop: { ...crop },
    };
  };

  const onStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.mode || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dxPct = ((e.clientX - state.startX) / rect.width) * 100;
    const dyPct = ((e.clientY - state.startY) / rect.height) * 100;

    if (state.mode === 'move') {
      const nextX = Math.max(0, Math.min(100 - state.startCrop.w, state.startCrop.x + dxPct));
      const nextY = Math.max(0, Math.min(100 - state.startCrop.h, state.startCrop.y + dyPct));
      setCrop({ ...state.startCrop, x: Math.round(nextX), y: Math.round(nextY) });
    } else if (state.mode === 'resize') {
      const nextW = Math.max(15, Math.min(100 - state.startCrop.x, state.startCrop.w + dxPct));
      const nextH = Math.max(15, Math.min(100 - state.startCrop.y, state.startCrop.h + dyPct));
      setCrop({ ...state.startCrop, w: Math.round(nextW), h: Math.round(nextH) });
    }
  };

  const onStagePointerUp = () => {
    dragStateRef.current.mode = null;
  };

  const renderEditedCanvasDataUrl = async (): Promise<string | null> => {
    if (!activeImageUrl || sourceError) return null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = activeImageUrl;
    });

    const totalAngleRad = ((rotationDeg + fineAngle) * Math.PI) / 180;
    const absCos = Math.abs(Math.cos(totalAngleRad));
    const absSin = Math.abs(Math.sin(totalAngleRad));

    const rotWidth = Math.max(1, Math.round(img.naturalWidth * absCos + img.naturalHeight * absSin));
    const rotHeight = Math.max(1, Math.round(img.naturalWidth * absSin + img.naturalHeight * absCos));

    // Step 1: Draw rotated, flipped & filtered image on intermediate canvas
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = rotWidth;
    tempCanvas.height = rotHeight;
    const tCtx = tempCanvas.getContext('2d');
    if (!tCtx) return null;

    tCtx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%)`;
    tCtx.translate(rotWidth / 2, rotHeight / 2);
    tCtx.rotate(totalAngleRad);
    if (flipX) {
      tCtx.scale(-1, 1);
    }
    tCtx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

    // Step 2: Crop percentage rectangle from rotated canvas
    const sx = Math.round((crop.x / 100) * rotWidth);
    const sy = Math.round((crop.y / 100) * rotHeight);
    const sw = Math.max(1, Math.round((crop.w / 100) * rotWidth));
    const sh = Math.max(1, Math.round((crop.h / 100) * rotHeight));

    const outCanvas = document.createElement('canvas');
    outCanvas.width = sw;
    outCanvas.height = sh;
    const oCtx = outCanvas.getContext('2d');
    if (!oCtx) return null;

    oCtx.drawImage(tempCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
    return outCanvas.toDataURL('image/jpeg', 0.92);
  };

  const handleSaveToSlot = async () => {
    const edited = await renderEditedCanvasDataUrl();
    if (!edited || !currentItem) return;
    await saveDataUrlToSlot(currentItem.slotKey, edited, {
      title: currentItem.title,
      category: currentItem.galleryCategory,
    });
    setLocalSourceUrl(null);
    setSavedNotice(true);
    resetAdjustments();
  };

  const handleDownload = async () => {
    const edited = await renderEditedCanvasDataUrl();
    if (!edited || !currentItem) return;
    const a = document.createElement('a');
    a.href = edited;
    a.download = `${currentItem.slotKey}-edited.jpg`;
    a.click();
  };

  if (!isImageEditorOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image Editor Studio"
      onClick={closeImageEditor}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[92vh] rounded-xl bg-navy-850 border border-gold-500/45 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden focus:outline-none"
      >
        {/* Top Studio Bar */}
        <div className="px-4 sm:px-5 py-3.5 bg-navy-950 border-b border-gold-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="p-2 rounded-lg bg-gold-500/15 text-gold-300 shrink-0">
              <Sliders className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-base sm:text-xl font-bold text-white truncate">
                Portfolio <span className="gold-text-gradient">Image Editor</span>
              </h2>
              <p className="text-xs text-ink-100/65 truncate">
                Select any collection image to crop, rotate, adjust brightness, and save live
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeImageEditor}
            aria-label="Close Image Editor"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-lg border border-gold-500/45 text-gold-300 hover:bg-gold-500 hover:text-navy-900 transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Studio Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT SIDEBAR: Collection Image Picker */}
          <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-gold-500/20 bg-navy-950 p-4 flex flex-col gap-3 max-h-[260px] lg:max-h-none overflow-y-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                Image Collection ({collectionItems.length})
              </span>
              <input
                ref={uploadInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleUploadLocal}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => uploadInputRef.current?.click()}
                className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-500/45 text-[11px] font-semibold text-gold-300 hover:bg-gold-500 hover:text-navy-900 transition cursor-pointer"
              >
                <Upload className="w-3 h-3" />
                <span>Load File</span>
              </button>
            </div>

            <div className="space-y-1.5">
              {collectionItems.map((item) => {
                const thumbSrc = getResolvedSrc(item.slotKey, item.defaultSrc);
                const isSelected = item.slotKey === selectedSlot;
                const isUploaded = Boolean(photosMap[item.slotKey]?.dataUrl);
                return (
                  <button
                    key={item.slotKey}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(item.slotKey);
                      setLocalSourceUrl(null);
                    }}
                    className={`w-full text-left p-2 rounded-xl border flex items-center gap-2.5 transition cursor-pointer ${
                      isSelected
                        ? 'bg-navy-800 border-gold-300 shadow-md'
                        : 'bg-navy-900/65 border-gold-500/15 hover:border-gold-500/45'
                    }`}
                  >
                    <div className="w-11 h-9 rounded-md overflow-hidden border border-gold-500/30 bg-navy-850 shrink-0 flex items-center justify-center">
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt={item.title}
                          width={44}
                          height={36}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-gold-500/60" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white truncate">{item.title}</p>
                      <p className="text-[10px] text-ink-100/60 truncate">
                        {item.category}
                        {isUploaded ? ' · Custom' : ''}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* CENTER: Interactive Preview Stage with Drag-Crop */}
          <div className="lg:col-span-6 p-5 bg-navy-950/60 flex flex-col items-center justify-center gap-4 min-h-[340px]">
            {uploadError && (
              <div
                role="alert"
                className="w-full max-w-md rounded-lg bg-red-950/80 border border-red-400/50 px-3.5 py-2 text-xs text-red-100"
              >
                {uploadError}
              </div>
            )}
            {activeImageUrl && !sourceError ? (
              <div
                ref={stageRef}
                onPointerMove={onStagePointerMove}
                onPointerUp={onStagePointerUp}
                onPointerCancel={onStagePointerUp}
                className="relative inline-block max-w-full max-h-[52vh] rounded-xl overflow-hidden border border-gold-500/40 bg-navy-900 select-none touch-none"
              >
                <img
                  src={activeImageUrl}
                  alt={currentItem?.title || 'Selected image'}
                  onLoad={(e) =>
                    setNaturalSize({
                      w: e.currentTarget.naturalWidth,
                      h: e.currentTarget.naturalHeight,
                    })
                  }
                  onError={() => setSourceError(true)}
                  style={{
                    transform: `rotate(${rotationDeg + fineAngle}deg) scaleX(${flipX ? -1 : 1})`,
                    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%)`,
                  }}
                  className="max-h-[50vh] w-auto object-contain transition-transform duration-150 pointer-events-none"
                />

                {/* Interactive Crop Overlay */}
                <div
                  style={{
                    left: `${crop.x}%`,
                    top: `${crop.y}%`,
                    width: `${crop.w}%`,
                    height: `${crop.h}%`,
                  }}
                  onPointerDown={(e) => onCropPointerDown(e, 'move')}
                  className="absolute border-2 border-gold-300 shadow-[0_0_0_9999px_rgba(0,0,0,0.62)] cursor-move"
                >
                  <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
                    <div className="border-r border-b border-white/20" />
                    <div className="border-r border-b border-white/20" />
                    <div className="border-b border-white/20" />
                    <div className="border-r border-b border-white/20" />
                    <div className="border-r border-b border-white/20" />
                    <div className="border-b border-white/20" />
                    <div className="border-r border-white/20" />
                    <div className="border-r border-white/20" />
                    <div />
                  </div>

                  <button
                    type="button"
                    aria-label="Resize crop area"
                    onPointerDown={(e) => onCropPointerDown(e, 'resize')}
                    className="absolute -bottom-2 -right-2 w-5 h-5 rounded-full bg-gold-300 border-2 border-navy-900 shadow cursor-nwse-resize"
                  />
                </div>
              </div>
            ) : (
              <div className="w-full max-w-md rounded-2xl border border-dashed border-gold-500/50 bg-navy-900/80 p-8 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-gold-500/15 flex items-center justify-center text-gold-300">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-base font-bold text-white">
                  No Image Loaded for “{currentItem?.title}”
                </h3>
                <p className="text-xs text-ink-100/70">
                  Upload a photograph from your device to edit, crop, rotate, and assign it to
                  this slot.
                </p>
                <button
                  type="button"
                  onClick={() => uploadInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500 text-navy-900 text-xs font-bold hover:brightness-105 transition cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose Photo to Edit</span>
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-ink-100/70 tabular-nums">
              <span>
                Crop: {crop.w}% × {crop.h}%
              </span>
              <span aria-hidden="true">·</span>
              <span>Rotation: {rotationDeg + fineAngle}°</span>
              <span aria-hidden="true">·</span>
              <span>Brightness: {brightness}%</span>
            </div>
          </div>

          {/* RIGHT SIDEBAR: Adjustment Controls */}
          <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-gold-500/20 bg-navy-900 p-5 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Crop className="w-3.5 h-3.5" />
                  <span>Crop Aspect</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {(['free', '1:1', '4:3', '4:5', '16:9'] as AspectPreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => applyAspectPreset(preset)}
                      className={`py-1.5 rounded-md text-[11px] font-semibold border transition cursor-pointer ${
                        aspectPreset === preset
                          ? 'bg-gold-500 text-navy-900 border-gold-300'
                          : 'bg-navy-850 text-ink-100/80 border-gold-500/25 hover:border-gold-300'
                      }`}
                    >
                      {preset === 'free' ? 'Free' : preset}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-ink-100/60">
                  Drag the accent frame to reposition or use the corner handle to resize.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Rotation & Flip</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setRotationDeg((r) => (r - 90 + 360) % 360)}
                    className="py-2 px-2 rounded-lg bg-navy-850 border border-gold-500/30 text-xs text-white hover:border-gold-300 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-gold-300" />
                    <span>-90°</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRotationDeg((r) => (r + 90) % 360)}
                    className="py-2 px-2 rounded-lg bg-navy-850 border border-gold-500/30 text-xs text-white hover:border-gold-300 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-gold-300" />
                    <span>+90°</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipX((f) => !f)}
                    className={`py-2 px-2 rounded-lg border text-xs flex items-center justify-center gap-1 cursor-pointer ${
                      flipX
                        ? 'bg-gold-500 text-navy-900 border-gold-300 font-semibold'
                        : 'bg-navy-850 text-white border-gold-500/30 hover:border-gold-300'
                    }`}
                  >
                    <FlipHorizontal2 className="w-3.5 h-3.5" />
                    <span>Flip</span>
                  </button>
                </div>

                <label className="block pt-1">
                  <div className="flex justify-between text-[11px] text-ink-100/80 mb-1 tabular-nums">
                    <span>Fine Tilt</span>
                    <span>{fineAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min={-45}
                    max={45}
                    value={fineAngle}
                    onChange={(e) => setFineAngle(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </label>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light & Tone</span>
                </div>

                <label className="block">
                  <div className="flex justify-between text-[11px] text-ink-100/80 mb-1 tabular-nums">
                    <span>Brightness</span>
                    <span>{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-[11px] text-ink-100/80 mb-1 tabular-nums">
                    <span>Contrast</span>
                    <span>{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-[11px] text-ink-100/80 mb-1 tabular-nums">
                    <span>Saturation</span>
                    <span>{saturate}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={saturate}
                    onChange={(e) => setSaturate(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-gold-500/20">
              <button
                type="button"
                disabled={!activeImageUrl || sourceError}
                onClick={() => void handleSaveToSlot()}
                className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-300 text-navy-900 text-xs font-bold flex items-center justify-center gap-2 hover:brightness-105 disabled:opacity-40 transition cursor-pointer"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved to Portfolio!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Apply & Save to Slot</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={!activeImageUrl || sourceError}
                  onClick={() => void handleDownload()}
                  className="py-2 px-3 rounded-full border border-gold-500/45 text-xs font-semibold text-gold-300 hover:bg-navy-800 disabled:opacity-40 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={resetAdjustments}
                  className="py-2 px-3 rounded-full border border-gold-500/30 text-xs font-medium text-ink-100/85 hover:border-gold-300 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
