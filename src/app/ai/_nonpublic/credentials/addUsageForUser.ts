import { supabase }   from "../../supabase/lib/createClient";
import { UserDetail } from "../../supabase/type";

/**Increament the usage and then return the data */
export default async function addUsageForUser(userid :string) :Promise<UserDetail | 'error'> {
    try {
        const e = await supabase.rpc('increment', { x: 1, userid } );
        if( !e.error) 
            return e.data;
        return 'error';
    }

    catch(err) {
        console.error('Error fetching templates:', err);
        return 'error';
    }
}
