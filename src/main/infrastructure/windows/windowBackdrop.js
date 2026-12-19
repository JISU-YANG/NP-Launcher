function resolveWindowBackdrop({
    platform = process.platform,
    glassmorphismEnabled = false
} = {}) {
    const glass = glassmorphismEnabled === true;

    return {
        // Windows acrylic and the shaped region above the dock both need a transparent window.
        // An opaque fill paints the unused tall area as a solid rectangle, and acrylic does not apply.
        // Acrylic itself fills the window rectangle, so glass mode also shrinks the window to the visible dock and sheet.
        transparent: true,
        backgroundColor: '#00000000',
        backgroundMaterial: platform === 'win32' ? (glass ? 'acrylic' : 'none') : undefined,
        vibrancy: platform === 'darwin' && glass ? 'under-window' : null,
        visualEffectState: platform === 'darwin' && glass ? 'active' : undefined,
        nudgeAcrylic: glass && platform === 'win32'
    };
}

module.exports = {
    resolveWindowBackdrop
};
