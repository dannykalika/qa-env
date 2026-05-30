/**
 * Polls an endpoint until it returns a 200 OK status.
 */
export async function waitForService(
    url: string,
    retries: number = 10,
    delay: number = 2000
): Promise<boolean> {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                return true;
            }
        } catch (error) {}
        await new Promise((resolve) => setTimeout(resolve, delay));
    }
    throw new Error(`Service at ${url} failed to respond within time boundaries.`);
}
