(function() {
    // Live durations for ongoing roles: <h6 data-start="YYYY-MM">
    var now = new Date();
    document.querySelectorAll('[data-start]').forEach(function(el) {
        var parts = el.getAttribute('data-start').split('-');
        var months = (now.getFullYear() - Number(parts[0])) * 12 + (now.getMonth() + 1 - Number(parts[1])) + 1;
        var yrs = Math.floor(months / 12);
        var mos = months % 12;
        var out = [];
        if (yrs) out.push(yrs + (yrs === 1 ? ' yr' : ' yrs'));
        if (mos) out.push(mos + (mos === 1 ? ' mo' : ' mos'));
        el.textContent = el.textContent + ', ' + out.join(' ');
    });

    // View-specific texts. The view class is set early by the inline script in <head>.
    var view = document.documentElement.getAttribute('data-view') || 'fullstack';
    if (view === 'fullstack') return;

    var meta = {
        frontend: {
            title: 'Johan Méndez | Senior Frontend Engineer',
            description: 'Johan Méndez is a senior frontend engineer based in Colombia'
        },
        product: {
            title: 'Johan Méndez | Senior Product Engineer',
            description: 'Johan Méndez is a senior product engineer based in Colombia, connecting products to systems, workflows, and AI'
        },
        lead: {
            title: 'Johan Méndez | Lead Frontend Engineer',
            description: 'Johan Méndez is a lead frontend engineer based in Colombia, leading teams and shipping full stack, AI-enabled products'
        },
        fsproduct: {
            title: 'Johan Méndez | Senior Full Stack Engineer',
            description: 'Johan Méndez is a senior full stack product engineer based in Colombia, shipping AI-enabled products end to end'
        }
    }[view];
    document.title = meta.title;
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', meta.description);
    }
    document.querySelectorAll('[data-text-' + view + ']').forEach(function(el) {
        el.textContent = el.getAttribute('data-text-' + view);
    });
})();
