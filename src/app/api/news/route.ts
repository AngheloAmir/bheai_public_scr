import GetNews from "../../ai/_nonpublic/getnews";

export const runtime = "edge";

export async function GET(request: Request) {
    const datanews = await GetNews();
    const news     = await datanews.json();
    if( !news.statusText) {
        return new Response( JSON.stringify(news), { headers: { 'Content-Type': 'application/json' } });
    }
        
    return new Response('Error', { statusText: 'eeee', status: 500});
}
 