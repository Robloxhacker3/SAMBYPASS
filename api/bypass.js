// File: api/bypass.js

export default async function handler(req, res) {
    if (req.method !== "GET") {
        res.status(405).json({ error: "Method not allowed, use GET" });
        return;
    }

    const url = req.query.url;
    if (!url) {
        res.status(400).json({ error: "Missing url parameter" });
        return;
    }

    // External bypass APIs
    const apiEndpoints = [
        `https://api.bypass.vip/bypass?url=${encodeURIComponent(url)}`,
        `https://dlr.kys.gay/api/free/bypass?url=${encodeURIComponent(url)}`
    ];

    for (const endpoint of apiEndpoints) {
        try {
            const response = await fetch(endpoint);
            if (!response.ok) continue;

            const data = await response.json();
            if (!data) continue;

            // Attempt to extract "result" or similar field
            const bypassed =
                data?.result ||
                data?.destination ||
                data?.response ||
                data?.url ||
                null;

            if (bypassed) {
                res.status(200).json({
                    success: true,
                    bypassed: bypassed,
                    source: endpoint
                });
                return;
            }
        } catch {}
    }

    res.status(500).json({ success: false, error: "All bypass APIs failed" });
}
