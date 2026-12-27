/**
 * slateboxjs/operations as a page loads it: the canvas operation contract, free of the DOM. The words for its keys
 * (words.ts) and the keys of a design (src/design) are not here: index.ts, which a server gets, adds both.
 * The app server, the browser's live applier (core/SlateOperations) and the
 * published agent package all use it, so a plan means the same thing on each.
 */
export {
  SLATE_OPERATION_KINDS,
  OPERATION_FIELDS,
  LIMITS,
  LAYOUTS,
  PRESETS,
  DEFAULT_FONTS,
  OperationPlanError,
  contractLists,
  contractLimits,
} from "./contract";
export type {
  ContractOptions,
  Limits,
  OperationReport,
  SlateOperation,
  CustomShapeValue,
  SlateOperationKind,
  SlateOperationPlan,
  SlateOperationReport,
  SlateOperationValidation,
} from "./contract";
export { validatePlan } from "./validate";
export type { ValidateOptions } from "./validate";
export { applyPlanToJSON } from "./apply-json";
export type { ApplyOptions, ApplyResult } from "./apply-json";
export { summarizeSlate } from "./summarize";
export { readSlate, readNote, readConnector, toSlateDocument, NOTE_READ_KEYS, READ_LIMITS, DOCUMENT_OPTION_KEYS } from "./read";
export type { ReadSelection, SlateRead } from "./read";
export type { SlateSummary } from "./summarize";
export { toStoredSlate } from "./stored";
export type { StoredNode, StoredSlate } from "./stored";
export {
  describeOperations,
  slateOperationPlanSchema,
  SLATE_OPERATION_TOOL,
  operationPlanRetryPrompt,
  operationFieldsByKind,
  operationsDescription,
} from "./describe";
export { naturalOperationFallback } from "./fallback";
export { NODE_KEYS, NODE_INTENT_KEYS, NODE_STYLE_KEYS, BORDER_STYLES, EFFECTS } from "./keys/node";
export { alignPositions, distributePositions, rotatedBounds, tidyPositions, treePositions } from "./layout";
export type { AlignMode, DistributeAxis, LayoutBox, Position } from "./layout";
export { CONNECTOR_KEYS, CONNECTOR_STYLE_KEYS, CONNECTOR_UNSET_KEYS } from "./keys/connector";
export { SLATE_KEYS, backgroundOf } from "./keys/slate";
export { solidDiff } from "./keys/solid";
export type { Background } from "./keys/slate";
export type { NodeSelector } from "./keys/selector";
export {
  MEDIA_PROVIDERS,
  MEDIA_HOST_NAMES,
  MEDIA_FRAME_ORIGINS,
  MEDIA_NOTE_SIZE,
  PAGE_NOTE_SIZE,
  VIDEO_PROVIDERS,
  isVideoProvider,
  mediaNoteSize,
  MEDIA_LIMITS,
  parseMediaUrl,
  isMediaUrl,
  parseStart,
  mediaEmbedUrl,
  readMediaValue,
  readMedia,
  mediaLabel,
  mediaClip,
  MEDIA_PRECONNECT,
} from "./media";
export type { MediaValue, MediaProvider } from "./media";
export { PHOTO_LIMITS, PHOTO_NOTE_LONG_SIDE, readPhotoValue, photoNoteSize, storePhoto, readPhoto } from "./photo";
export type { PhotoValue } from "./photo";
export { INK_TOOLS, INK_LIMITS, INK_DEFAULTS, readInkValue, inkOutline, inkNote, storeInk, isInkNote, readInk, recognizeInk, tidyInkOptions } from "./ink";
export type { InkTool, InkPoint, InkValue, StoredInk, InkShape } from "./ink";
export { normalizePlan } from "./normalize";
// Where a note sits, x/y before the v1 xPos/yPos, as the canvas draws it (the app's readers use it too).
export { notePos } from "../core/notePos";
export type { NormalizedPlan } from "./normalize";
export { groupPlanErrors, planErrorHints, planErrorsOf, operationRanges } from "./errors";
export type { PlanErrorGroup } from "./errors";

// Infographic primitives (docs/infographics-engine-contract.md).
export {
  NOTE_GRADIENT_TYPES, GRADIENT_LIMITS, ELEVATIONS, ELEVATION_LAYERS, BACKGROUND_GLOWS_MAX,
  FONT_WEIGHTS, FONT_STYLES, TEXT_TRANSFORMS, NUMERIC_STYLES, TYPE_LIMITS,
  ARTWORK_FITS, ARTWORK_ALIGNS, ARTWORK_LIMITS, ARTWORK_ELEMENTS, NOTE_ROLES, EXPORT_MODES, DESIGN_TOOLS_MAX_BYTES,
} from "./infographic";
export type {
  NoteGradientType, GradientStop, NoteGradient, Elevation, NoteGlow, BackgroundGrain, BackgroundGlow,
  FontWeight, FontStyle, TextTransform, NumericStyle, ArtworkFit, ArtworkAlign, ArtworkValue, StoredArtwork,
  NoteRole, NotePart, ExportMode, EmbeddedFont, UsedFont, ExportA11y, ExportReport,
} from "./infographic";

// E3 to E5 (builder Y): the artwork sanitizer, and the key checks the app's compiler reuses.
export { sanitizeArtwork, parseArtwork } from "./artwork-sanitize";
export { drawnParts } from "./svg-parts";
export type { SanitizeResult, ArtworkViewBox } from "./artwork-sanitize";
export { readFontWeight } from "./keys/type";
export { checkArtwork, checkPart } from "./keys/artwork";
export { olderFill } from "./older-fill";
