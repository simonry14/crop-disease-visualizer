// This file is no longer used as the application has been refactored to be fully client-side.
// API calls are now made directly from the browser using user-provided API keys.

export default async function api(request: Request): Promise<Response> {
    return new Response("This API endpoint is not in use.", {
        status: 404,
        headers: { 'Content-Type': 'text/plain' },
    });
}