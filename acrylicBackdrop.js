(() => {
    const applyBackdrop = (payload) => {
        const dataUrl = typeof payload?.dataUrl === 'string' ? payload.dataUrl : '';
        if (!dataUrl.startsWith('data:image/')) {
            return;
        }

        document.documentElement.style.setProperty('--acrylic-backdrop', `url("${dataUrl}")`);
        document.documentElement.dataset.acrylicBackdrop = 'ready';
    };

    window.zenLauncher?.onAcrylicBackdrop?.(applyBackdrop);
})();
