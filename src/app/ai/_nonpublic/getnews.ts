import { supabase } from "../supabase/lib/createClient";

export default async function GetNews() {
    try {
        const { data, error } = await supabase
            .from('englishhelpers_news')
            .select('text, image, created')
            .eq('id', 1)
        if (error) {
            console.error('Error fetching news:', error);
            return new Response('Error', { statusText: JSON.stringify(error), status: 500});
        }

        if(data) {
            return new Response(
                JSON.stringify({ 
                    text :   data[0].text,
                    image:   data[0].image,
                    created: data[0].created
                }),
                { headers: { 'Content-Type': 'application/json' } });
        }

        return new Response('Error', { statusText: JSON.stringify(error), status: 500});
    }

    catch(err) {
        console.error('Error fetching News:', err);
        return new Response('Error', { statusText: JSON.stringify(err), status: 500});
    }
}
