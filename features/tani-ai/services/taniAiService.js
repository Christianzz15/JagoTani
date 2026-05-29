const TaniAiService = (() => {
    function generateDummyResponse(query, matches) {
        const lowerQuery = query.toLowerCase();
        
        if (matches.length > 0) {
            return "Saya menemukan beberapa materi dari penyuluh yang sangat relevan dengan pertanyaan Anda. Berikut ini adalah rekomendasi yang bisa Anda pelajari:";
        }

        // Default fallback
        return "Maaf, saya belum menemukan materi yang spesifik mengenai hal tersebut di sistem. Anda bisa mencoba menggunakan kata kunci lain seperti 'pupuk', 'hama wereng', atau 'hidroponik'. Anda juga bisa mengajukan pertanyaan ini di menu Pengaduan agar dijawab langsung oleh Penyuluh.";
    }

    function getAiResponse(query) {
        return new Promise((resolve) => {
            // Simulate AI processing delay (1-2.5 seconds)
            const delay = Math.floor(Math.random() * 1500) + 1000;
            
            setTimeout(() => {
                const matches = TaniAiMatcher.matchUserQuery(query);
                const responseText = generateDummyResponse(query, matches);
                
                resolve({
                    text: responseText,
                    suggestions: matches
                });
            }, delay);
        });
    }

    return { getAiResponse };
})();
