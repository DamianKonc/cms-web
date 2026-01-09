const API_URL = process.env.API_URL!;

export async function api<T>(path: string): Promise<T> {
    const res = await fetch(`${API_URL}${path}`, {
        next: {revalidate: 60}
    });
    
    if(!res.ok) throw new Error("API error");

    return res.json();
}