const TaniAiMatcher = (() => {
    function tokenize(text) {
        return text.toLowerCase().replace(/[^\w\s]/gi, '').split(/\s+/).filter(Boolean);
    }

    function matchUserQuery(query) {
        const queryTokens = tokenize(query);
        const results = [];

        for (const item of DummyKnowledge) {
            let score = 0;
            for (const keyword of item.keywords) {
                if (queryTokens.includes(keyword)) {
                    score += 1;
                } else {
                    // Check partial match
                    const partialMatch = queryTokens.some(token => token.includes(keyword) || keyword.includes(token));
                    if (partialMatch) score += 0.5;
                }
            }
            
            if (score > 0) {
                results.push({ item, score });
            }
        }

        // Sort by score descending
        results.sort((a, b) => b.score - a.score);
        
        // Return top 3 matches
        return results.slice(0, 3).map(r => r.item);
    }

    return { matchUserQuery };
})();
