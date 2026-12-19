const DESIGN_WIDTH = 1200;
const DOCK_HEIGHT = 420;
const FRAME_MARGIN = 16;
const PANEL_SHEET_HEIGHT = 400;
const SHEET_FITS = new Set(['peek', 'panel', 'workspace']);

function normalizePositionOffset(offset = {}) {
    const rawX = Number.parseInt(offset?.x ?? offset?.positionOffsetX, 10);
    const rawY = Number.parseInt(offset?.y ?? offset?.positionOffsetY, 10);
    return {
        x: Number.isFinite(rawX) ? rawX : 0,
        y: Number.isFinite(rawY) ? rawY : 0
    };
}

function computeLauncherFrame(workArea, screenBounds = null, positionOffset = null) {
    const areaWidth = Math.max(0, Number(workArea?.width) || 0);
    const areaHeight = Math.max(0, Number(workArea?.height) || 0);
    const areaX = Number(workArea?.x) || 0;
    const areaY = Number(workArea?.y) || 0;
    const screenY = Number(screenBounds?.y ?? areaY) || 0;
    const screenHeight = Math.max(0, Number(screenBounds?.height ?? areaHeight) || 0);
    const screenWidth = Math.max(0, Number(screenBounds?.width ?? areaWidth) || 0);
    const availableWidth = Math.max(0, areaWidth - (FRAME_MARGIN * 2));
    const width = Math.round(Math.min(DESIGN_WIDTH, availableWidth || areaWidth));
    const scale = width > 0 ? Math.min(1, width / DESIGN_WIDTH) : 1;
    const dockLimit = Math.max(0, areaHeight - FRAME_MARGIN);
    const dockHeight = Math.min(DOCK_HEIGHT, dockLimit || DOCK_HEIGHT);
    const workBottom = areaY + areaHeight;
    const liftedBottom = screenY + Math.round((screenHeight - dockHeight) * 0.8) + dockHeight;
    const autoDockBottom = Math.min(workBottom, Math.max(areaY + dockHeight, liftedBottom));
    const offset = normalizePositionOffset(positionOffset);
    const autoX = areaX + Math.round((areaWidth - width) / 2);
    const autoY = autoDockBottom - dockHeight;
    const minX = areaX;
    const maxX = Math.max(minX, areaX + areaWidth - width);
    const minY = areaY;
    const maxY = Math.max(minY, workBottom - dockHeight);
    const x = Math.min(maxX, Math.max(minX, autoX + offset.x));
    const y = Math.min(maxY, Math.max(minY, autoY + offset.y));
    const dockBottom = y + dockHeight;
    const availableAbove = Math.max(0, y - areaY - FRAME_MARGIN);

    return {
        x,
        y,
        width,
        dockHeight,
        availableAbove,
        scale,
        dockBottom,
        autoX,
        autoY,
        positionOffsetX: offset.x,
        positionOffsetY: offset.y,
        workAreaX: areaX,
        workAreaY: areaY,
        workAreaWidth: areaWidth,
        workAreaHeight: areaHeight,
        displayWidth: screenWidth || areaWidth,
        displayHeight: screenHeight || areaHeight
    };
}

function sheetHeightForFit(fit, availableAbove) {
    const available = Math.max(0, Math.round(Number(availableAbove) || 0));
    if (!SHEET_FITS.has(fit)) {
        return 0;
    }

    if (fit === 'peek') {
        return Math.min(112, available);
    }

    if (fit === 'workspace') {
        return available;
    }

    return Math.min(available, PANEL_SHEET_HEIGHT);
}

function visibleSheetExtra(frame, sheetHeight) {
    return Math.max(0, Math.min(Math.round(Number(sheetHeight) || 0), frame.availableAbove));
}

function boundsForSheet(frame, sheetHeight = 0, fitToVisible = false) {
    // Windows acrylic and macOS vibrancy paint the whole window rectangle.
    // A tall reserved window would blur the desktop above the dock and sheet.
    const extra = fitToVisible === true
        ? visibleSheetExtra(frame, sheetHeight)
        : frame.availableAbove;
    const height = frame.dockHeight + extra;

    return {
        x: frame.x,
        y: frame.dockBottom - height,
        width: frame.width,
        height
    };
}

function shapeForSheet(frame, sheetHeight, windowHeight = null) {
    const extra = visibleSheetExtra(frame, sheetHeight);
    const height = frame.dockHeight + extra;
    const parsedWindowHeight = Number(windowHeight);
    const resolvedWindowHeight = windowHeight != null && Number.isFinite(parsedWindowHeight)
        ? Math.max(height, Math.round(parsedWindowHeight))
        : frame.dockHeight + frame.availableAbove;

    return {
        x: 0,
        y: Math.max(0, resolvedWindowHeight - height),
        width: frame.width,
        height
    };
}

const SHELL_RADIUS = 18;

function roundedRectsForShape(rect, radius = SHELL_RADIUS) {
    const x = Math.round(Number(rect?.x) || 0);
    const y = Math.round(Number(rect?.y) || 0);
    const width = Math.max(1, Math.round(Number(rect?.width) || 1));
    const height = Math.max(1, Math.round(Number(rect?.height) || 1));
    const corner = Math.max(0, Math.min(Math.round(Number(radius) || 0), Math.floor(width / 2), Math.floor(height / 2)));

    if (corner <= 0) {
        return [{ x, y, width, height }];
    }

    const rects = [{
        x,
        y: y + corner,
        width,
        height: Math.max(1, height - (corner * 2))
    }];

    for (let i = 0; i < corner; i += 1) {
        const dy = corner - i - 0.5;
        const inset = Math.round(corner - Math.sqrt(Math.max(0, (corner * corner) - (dy * dy))));
        const rowWidth = Math.max(1, width - (inset * 2));
        rects.push({ x: x + inset, y: y + i, width: rowWidth, height: 1 });
        rects.push({ x: x + inset, y: y + height - 1 - i, width: rowWidth, height: 1 });
    }

    return rects;
}

function shapesForSheet(frame, sheetHeight, windowHeight = null) {
    return roundedRectsForShape(shapeForSheet(frame, sheetHeight, windowHeight));
}

function normalizeSheetFit(fit) {
    return SHEET_FITS.has(fit) ? fit : 'closed';
}

module.exports = {
    DESIGN_WIDTH,
    DOCK_HEIGHT,
    FRAME_MARGIN,
    PANEL_SHEET_HEIGHT,
    normalizePositionOffset,
    computeLauncherFrame,
    sheetHeightForFit,
    boundsForSheet,
    shapeForSheet,
    roundedRectsForShape,
    shapesForSheet,
    normalizeSheetFit
};
