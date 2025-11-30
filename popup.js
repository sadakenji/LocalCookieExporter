document.getElementById("export").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // URL から Cookie をすべて取得（最も確実な方法）
    const cookies = await chrome.cookies.getAll({ url: tab.url });

    // Netscape 形式に整形
    let output = "# Netscape HTTP Cookie File\n";
    output += "# This file was generated locally.\n\n";

    cookies.forEach(c => {
        output += [
            c.domain,
            c.hostOnly ? "FALSE" : "TRUE",
            c.path,
            c.secure ? "TRUE" : "FALSE",
            c.expirationDate ? Math.floor(c.expirationDate) : 0,
            c.name,
            c.value
        ].join("\t") + "\n";
    });

    const blob = new Blob([output], { type: "text/plain" });

    chrome.downloads.download({
        url: URL.createObjectURL(blob),
        filename: "cookie.txt"
    });
});
