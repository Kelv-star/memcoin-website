document.addEventListener('DOMContentLoaded', () => {
    // Contract Copy Functionality
    const copyBtn = document.getElementById('copyBtn');
    const contractAddress = document.getElementById('contractAddress');

    if (copyBtn && contractAddress) {
        copyBtn.addEventListener('click', async () => {
            const textToCopy = contractAddress.innerText;
            
            try {
                await navigator.clipboard.writeText(textToCopy);
                
                // Visual feedback
                const originalText = copyBtn.innerText;
                copyBtn.innerText = 'COPIED! 🐸';
                copyBtn.style.backgroundColor = 'var(--accent)';
                copyBtn.style.color = '#000';
                
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.style.backgroundColor = 'var(--green-main)';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
                copyBtn.innerText = 'FAILED';
                setTimeout(() => {
                    copyBtn.innerText = 'COPY';
                }, 2000);
            }
        });
    }

    // Optional: Add simple scroll observer for fade-in elements if needed later
    // Currently, the chaotic meme aesthetic relies more on static boldness and the marquee.
});
